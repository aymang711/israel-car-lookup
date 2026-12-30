import { DATASTORE_SEARCH_URL, NHTSA_VIN_API_BASE, RESOURCES } from './resources';
import type { ResourceKey } from './resources';
import type {
  ActivePrivateRecord,
  DisabledPermitRecord,
  EmissionFilterRecord,
  EnrichedRecall,
  FleetStats,
  HistoryMileageRecord,
  MehirYevuanRecord,
  ModelCountsRecord,
  OpenRecallRecord,
  OwnershipRecord,
  RecallCatalogRecord,
  RegistrySource,
  SafetyRetrofitRecord,
  SourceStatus,
  TireAndTowRecord,
  VehicleReport,
  WltpRecord,
} from './types';
import { formatPlate, sanitizePlate } from '../utils/plate';
import { calculateLicenseFee2026 } from '../utils/licenseFee';
import { cleanNhtsaData, decodeVinLocal, normalizeVin } from '../utils/vinDecoder';
import {
  analyzeMileage,
  analyzeOwnership,
  buildInsuranceProfile,
  evaluateTestStatus,
} from '../utils/insuranceProfile';

interface CkanResponse<T> {
  success: boolean;
  result?: {
    records: T[];
    total?: number;
  };
}

const REQUEST_TIMEOUT_MS = 10000;
const RETRY_DELAY_MS = 400;

function createLinkedSignal(outerSignal?: AbortSignal, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(new DOMException('Timeout', 'TimeoutError')), timeoutMs);

  const onOuterAbort = () => controller.abort(outerSignal?.reason);
  if (outerSignal) {
    if (outerSignal.aborted) {
      controller.abort(outerSignal.reason);
    } else {
      outerSignal.addEventListener('abort', onOuterAbort, { once: true });
    }
  }

  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timeoutId);
      if (outerSignal) outerSignal.removeEventListener('abort', onOuterAbort);
    },
  };
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJsonWithRetry<T>(
  url: string,
  outerSignal?: AbortSignal,
  attempt = 0
): Promise<T> {
  const { signal, cleanup } = createLinkedSignal(outerSignal);
  try {
    const res = await fetch(url, { signal });
    const contentType = res.headers.get('content-type') || '';

    if ((res.status === 429 || res.status >= 500 || !contentType.includes('json')) && attempt < 1 && !outerSignal?.aborted) {
      cleanup();
      await sleep(RETRY_DELAY_MS);
      return fetchJsonWithRetry<T>(url, outerSignal, attempt + 1);
    }

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    return (await res.json()) as T;
  } catch (err) {
    if (outerSignal?.aborted) throw err;
    if (attempt < 1 && !(err instanceof DOMException && err.name === 'AbortError')) {
      cleanup();
      await sleep(RETRY_DELAY_MS);
      return fetchJsonWithRetry<T>(url, outerSignal, attempt + 1);
    }
    throw err;
  } finally {
    cleanup();
  }
}

async function queryDatastore<T>(
  key: ResourceKey,
  filters: Record<string, string | number>,
  limit = 5,
  signal?: AbortSignal
): Promise<{ records: T[]; status: SourceStatus }> {
  const params = new URLSearchParams({
    resource_id: RESOURCES[key],
    filters: JSON.stringify(filters),
    limit: String(limit),
  });
  const url = `${DATASTORE_SEARCH_URL}?${params.toString()}`;

  try {
    const data = await fetchJsonWithRetry<CkanResponse<T>>(url, signal);
    if (!data.success || !data.result) {
      return { records: [], status: { key, status: 'error', error: 'CKAN error' } };
    }
    const records = data.result.records ?? [];
    return {
      records,
      status: {
        key,
        status: records.length > 0 ? 'ok' : 'empty',
        recordCount: records.length,
      },
    };
  } catch (err) {
    if (signal?.aborted) throw err;
    return {
      records: [],
      status: {
        key,
        status: 'error',
        error: err instanceof Error ? err.message : 'Network error',
      },
    };
  }
}

function pickBestWltp(rows: WltpRecord[], trim?: string | null): WltpRecord | null {
  if (rows.length === 0) return null;
  if (trim) {
    const normTrim = trim.trim().toLowerCase();
    const match = rows.find((r) => (r.ramat_gimur ?? '').trim().toLowerCase() === normTrim);
    if (match) return match;
  }
  return rows[0];
}

function pickBestPrice(rows: MehirYevuanRecord[]): MehirYevuanRecord | null {
  if (rows.length === 0) return null;
  const withPrice = rows.find((r) => typeof r.mehir === 'number' && r.mehir > 0);
  return withPrice ?? rows[0];
}

async function queryNhtsaVin(vin: string, signal?: AbortSignal) {
  if (vin.length !== 17) {
    return { data: null, status: { key: 'nhtsaVin' as const, status: 'skipped' as const } };
  }
  try {
    const url = `${NHTSA_VIN_API_BASE}/${encodeURIComponent(vin)}?format=json`;
    const json = await fetchJsonWithRetry<{ Results?: Record<string, string | undefined>[] }>(url, signal);
    const cleaned = cleanNhtsaData(json.Results?.[0]);
    return {
      data: cleaned,
      status: {
        key: 'nhtsaVin' as const,
        status: cleaned ? ('ok' as const) : ('empty' as const),
        recordCount: cleaned ? Object.keys(cleaned).length : 0,
      },
    };
  } catch (err) {
    if (signal?.aborted) throw err;
    return {
      data: null,
      status: {
        key: 'nhtsaVin' as const,
        status: 'error' as const,
        error: err instanceof Error ? err.message : 'NHTSA error',
      },
    };
  }
}

const REPORT_CACHE_TTL_MS = 5 * 60 * 1000;
const reportCache = new Map<string, { report: VehicleReport; expiresAt: number }>();

export async function lookupVehicleByPlate(
  rawPlate: string,
  signal?: AbortSignal
): Promise<VehicleReport | null> {
  const plateDigits = sanitizePlate(rawPlate);
  if (plateDigits.length < 5 || plateDigits.length > 8) {
    throw new Error('INVALID_PLATE');
  }

  const cached = reportCache.get(plateDigits);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.report;
  }

  const plateNum = Number(plateDigits);
  const sources: SourceStatus[] = [];

  // Phase 1: Active private + all plate-keyed enrichments in parallel
  const [
    activeRes,
    tireRes,
    recallRes,
    disabledRes,
    mileageRes,
    ownershipRes,
    retrofitRes,
    emissionRes,
  ] = await Promise.all([
    queryDatastore<ActivePrivateRecord>('activePrivate', { mispar_rechev: plateNum }, 1, signal),
    queryDatastore<TireAndTowRecord>('activePrivateTireAndTow', { mispar_rechev: plateNum }, 1, signal),
    // Critical: uppercase MISPAR_RECHEV for hagbalatRecall
    queryDatastore<OpenRecallRecord>('hagbalatRecall', { MISPAR_RECHEV: plateNum }, 25, signal),
    // Critical: uppercase with space "MISPAR RECHEV" for disabledParkingPermit
    queryDatastore<DisabledPermitRecord>('disabledParkingPermit', { 'MISPAR RECHEV': plateNum }, 1, signal),
    queryDatastore<HistoryMileageRecord>('privateHistoryMileage', { mispar_rechev: plateNum }, 1, signal),
    queryDatastore<OwnershipRecord>('privateOwnership', { mispar_rechev: plateNum }, 100, signal),
    queryDatastore<SafetyRetrofitRecord>('zakautHatkana', { mispar_rechev: plateNum }, 1, signal),
    queryDatastore<EmissionFilterRecord>('emissionFilter', { mispar_rechev: plateNum }, 1, signal),
  ]);

  sources.push(
    activeRes.status,
    tireRes.status,
    recallRes.status,
    disabledRes.status,
    mileageRes.status,
    ownershipRes.status,
    retrofitRes.status,
    emissionRes.status
  );

  let vehicle: ActivePrivateRecord | null = activeRes.records[0] ?? null;
  let registrySource: RegistrySource = 'activePrivate';

  // Phase 2: Fallback across remaining 7 vehicle registries in parallel if not in activePrivate
  if (!vehicle) {
    const fallbackOrder: RegistrySource[] = [
      'heavyTruck',
      'publicVehicles',
      'twoWheelers',
      'personalImport',
      'inactiveWithModel',
      'inactiveWithoutModel',
      'finalCancel',
    ];

    const fallbackResults = await Promise.all(
      fallbackOrder.map((key) =>
        queryDatastore<ActivePrivateRecord>(key, { mispar_rechev: plateNum }, 1, signal)
      )
    );

    fallbackResults.forEach((res) => sources.push(res.status));

    for (let i = 0; i < fallbackOrder.length; i++) {
      if (fallbackResults[i].records[0]) {
        vehicle = fallbackResults[i].records[0];
        registrySource = fallbackOrder[i];
        break;
      }
    }
  }

  if (!vehicle) {
    const registryKeys = new Set<string>([
      'activePrivate',
      'heavyTruck',
      'publicVehicles',
      'twoWheelers',
      'personalImport',
      'inactiveWithModel',
      'inactiveWithoutModel',
      'finalCancel',
    ]);
    const registryStatuses = sources.filter((s) => registryKeys.has(s.key));
    const allErrored = registryStatuses.length > 0 && registryStatuses.every((s) => s.status === 'error');
    if (allErrored) {
      const sampleErr = registryStatuses[0]?.error || 'Network error';
      throw new Error(`GOV_API_UNAVAILABLE: ${sampleErr}`);
    }
    return null;
  }

  const rawVin = vehicle.misgeret || vehicle.shilda || vehicle.mispar_shilda || null;
  const vin = normalizeVin(rawVin);

  // Phase 3: Model-code enrichments, recall catalog details, and NHTSA VIN decoding
  const hasModelCodes = typeof vehicle.tozeret_cd === 'number' && typeof vehicle.degem_cd === 'number';
  const modelFilterBase = hasModelCodes
    ? { tozeret_cd: vehicle.tozeret_cd as number, degem_cd: vehicle.degem_cd as number }
    : null;
  const modelFilterWithYear =
    modelFilterBase && typeof vehicle.shnat_yitzur === 'number'
      ? { ...modelFilterBase, shnat_yitzur: vehicle.shnat_yitzur }
      : null;

  const uniqueRecallIds = Array.from(new Set(recallRes.records.map((r) => r.RECALL_ID).filter(Boolean)));

  const [wltpRes, priceRes, countsRes, nhtsaRes, catalogResponses] = await Promise.all([
    modelFilterWithYear
      ? queryDatastore<WltpRecord>('wltp', modelFilterWithYear, 5, signal).then(async (r) =>
          r.records.length > 0 || !modelFilterBase
            ? r
            : queryDatastore<WltpRecord>('wltp', modelFilterBase, 5, signal)
        )
      : modelFilterBase
        ? queryDatastore<WltpRecord>('wltp', modelFilterBase, 5, signal)
        : Promise.resolve({ records: [] as WltpRecord[], status: { key: 'wltp' as const, status: 'skipped' as const } }),
    modelFilterWithYear
      ? queryDatastore<MehirYevuanRecord>('mehirYevuan', modelFilterWithYear, 5, signal).then(async (r) =>
          r.records.length > 0 || !modelFilterBase
            ? r
            : queryDatastore<MehirYevuanRecord>('mehirYevuan', modelFilterBase, 5, signal)
        )
      : modelFilterBase
        ? queryDatastore<MehirYevuanRecord>('mehirYevuan', modelFilterBase, 5, signal)
        : Promise.resolve({ records: [] as MehirYevuanRecord[], status: { key: 'mehirYevuan' as const, status: 'skipped' as const } }),
    modelFilterBase
      ? queryDatastore<ModelCountsRecord>('modelCounts', modelFilterBase, 50, signal)
      : Promise.resolve({ records: [] as ModelCountsRecord[], status: { key: 'modelCounts' as const, status: 'skipped' as const } }),
    vin
      ? queryNhtsaVin(vin, signal)
      : Promise.resolve({ data: null, status: { key: 'nhtsaVin' as const, status: 'skipped' as const } }),
    Promise.all(
      uniqueRecallIds.map((recallId) =>
        queryDatastore<RecallCatalogRecord>('recallCatalog', { RECALL_ID: recallId }, 1, signal)
      )
    ),
  ]);

  sources.push(wltpRes.status, priceRes.status, countsRes.status, nhtsaRes.status);
  if (catalogResponses.length > 0) {
    const anyOk = catalogResponses.some((r) => r.status.status === 'ok');
    const anyError = catalogResponses.some((r) => r.status.status === 'error');
    sources.push({
      key: 'recallCatalog',
      status: anyOk ? 'ok' : anyError ? 'error' : 'empty',
      recordCount: catalogResponses.reduce((acc, r) => acc + r.records.length, 0),
    });
  }

  const wltp = pickBestWltp(wltpRes.records, vehicle.ramat_gimur);
  const importerPrice = pickBestPrice(priceRes.records);

  let fleetStats: FleetStats | null = null;
  if (countsRes.records.length > 0) {
    const yearRow = vehicle.shnat_yitzur
      ? countsRes.records.find((r) => r.shnat_yitzur === vehicle.shnat_yitzur)
      : undefined;
    fleetStats = {
      yearActive: yearRow?.mispar_rechavim_pailim ?? null,
      yearInactive: yearRow?.mispar_rechavim_le_pailim ?? null,
      allYearsActive: countsRes.records.reduce((s, r) => s + (r.mispar_rechavim_pailim ?? 0), 0),
      allYearsInactive: countsRes.records.reduce((s, r) => s + (r.mispar_rechavim_le_pailim ?? 0), 0),
    };
  }

  const catalogMap = new Map<number, RecallCatalogRecord>();
  catalogResponses.forEach((res) => {
    const item = res.records[0];
    if (item) catalogMap.set(item.RECALL_ID, item);
  });

  const recalls: EnrichedRecall[] = recallRes.records.map((rec) => {
    const cat = catalogMap.get(rec.RECALL_ID);
    return {
      recallId: rec.RECALL_ID,
      openDate: rec.TAARICH_PTICHA ?? null,
      type: rec.SUG_RECALL ?? cat?.SUG_RECALL ?? null,
      category: rec.SUG_TAKALA ?? cat?.SUG_TAKALA ?? null,
      description: rec.TEUR_TAKALA ?? cat?.TEUR_TAKALA ?? null,
      repairMethod: cat?.OFEN_TIKUN ?? null,
      importerName: cat?.YEVUAN_TEUR ?? null,
      importerPhone: cat?.TELEPHONE ?? null,
      importerWebsite: cat?.WEBSITE ?? null,
    };
  });

  const tireAndTow = tireRes.records[0] ?? null;
  const historyMileage = mileageRes.records[0] ?? null;
  const disabledPermit = disabledRes.records[0] ?? null;
  const safetyRetrofit = retrofitRes.records[0] ?? null;
  const emissionFilter = emissionRes.records[0] ?? null;

  const ownership = analyzeOwnership(ownershipRes.records, vehicle.baalut);
  const mileageAnalysis = analyzeMileage(historyMileage, vehicle.shnat_yitzur, vehicle.moed_aliya_lakvish);
  const testStatus = evaluateTestStatus(vehicle);
  const decodedVin = vin ? decodeVinLocal(vin, vehicle.shnat_yitzur, nhtsaRes.data) : null;

  const licenseFee = calculateLicenseFee2026({
    registrySource,
    modelYear: vehicle.shnat_yitzur,
    wltpPriceGroup: wltp?.kvuzat_agra_cd ?? null,
    importerMsrp: importerPrice?.mehir ?? null,
    fuelType: vehicle.sug_delek_nm ?? wltp?.delek_nm ?? null,
    engineCc: vehicle.nefach_manoa ?? wltp?.nefah_manoa ?? null,
    hasDisabledPermit: Boolean(disabledPermit),
    hadLeasingOrRental: ownership.hadLeasing || ownership.hadRental,
  });

  const insuranceProfile = buildInsuranceProfile({
    registrySource,
    vehicle,
    wltp,
    ownership,
    mileage: mileageAnalysis,
    recalls,
    safetyRetrofit,
    licenseFee,
    importerMsrp: importerPrice?.mehir ?? null,
    testStatus,
  });

  const isScrapped = registrySource === 'finalCancel';
  const isActive =
    registrySource !== 'inactiveWithModel' &&
    registrySource !== 'inactiveWithoutModel' &&
    registrySource !== 'finalCancel';

  const report: VehicleReport = {
    plateDigits,
    plateFormatted: formatPlate(plateDigits),
    registrySource,
    isActive,
    isScrapped,
    fetchedAt: new Date().toISOString(),
    vehicle,
    vin,
    decodedVin,
    tireAndTow,
    wltp,
    importerPrice,
    fleetStats,
    historyMileage,
    mileageAnalysis,
    ownership,
    disabledPermit,
    recalls,
    safetyRetrofit,
    emissionFilter,
    testStatus,
    licenseFee,
    insuranceProfile,
    sources,
  };

  reportCache.set(plateDigits, { report, expiresAt: Date.now() + REPORT_CACHE_TTL_MS });
  return report;
}

import type { ResourceKey } from './resources';

export type RegistrySource =
  | 'activePrivate'
  | 'heavyTruck'
  | 'publicVehicles'
  | 'twoWheelers'
  | 'personalImport'
  | 'inactiveWithModel'
  | 'inactiveWithoutModel'
  | 'finalCancel';

export interface ActivePrivateRecord {
  mispar_rechev: number;
  tozeret_cd?: number | null;
  sug_degem?: string | null;
  tozeret_nm?: string | null;
  degem_cd?: number | null;
  degem_nm?: string | null;
  ramat_gimur?: string | null;
  ramat_eivzur_betihuty?: number | null;
  kvutzat_zihum?: number | null;
  shnat_yitzur?: number | null;
  degem_manoa?: string | null;
  mivchan_acharon_dt?: string | null;
  tokef_dt?: string | null;
  baalut?: string | null;
  misgeret?: string | null;
  tzeva_cd?: number | null;
  tzeva_rechev?: string | null;
  zmig_kidmi?: string | null;
  zmig_ahori?: string | null;
  sug_delek_nm?: string | null;
  horaat_rishum?: number | null;
  moed_aliya_lakvish?: string | null;
  kinuy_mishari?: string | null;
  // Additional fields present in other registries
  shilda?: string | null;
  mispar_shilda?: string | null;
  tozeret_eretz_nm?: string | null;
  sug_rechev_nm?: string | null;
  mishkal_kolel?: number | null;
  mishkal_azmi?: number | null;
  nefach_manoa?: number | null;
  hespek?: number | null;
  mida_zmig_kidmi?: string | null;
  mida_zmig_ahori?: string | null;
  kod_omes_zmig_kidmi?: number | null;
  kod_omes_zmig_ahori?: number | null;
  kod_mehirut_zmig_kidmi?: string | null;
  kod_mehirut_zmig_ahori?: string | null;
  hanaa_nm?: string | null;
  grira_nm?: string | null;
  bitul_dt?: string | null;
  bitul_nm?: string | null;
  sug_yevu?: string | null;
  mispar_mekomot?: number | null;
  mispar_manoa?: string | null;
  mkoriut_nm?: string | null;
  tkina_EU?: string | null;
}

export interface TireAndTowRecord {
  mispar_rechev: number;
  kod_omes_tzmig_kidmi?: number | null;
  kod_omes_tzmig_ahori?: number | null;
  kod_mehirut_tzmig_kidmi?: string | null;
  kod_mehirut_tzmig_ahori?: string | null;
  grira_nm?: string | null;
}

export interface WltpRecord {
  sug_degem?: string | null;
  tozeret_cd?: number | null;
  tozeret_nm?: string | null;
  tozeret_eretz_nm?: string | null;
  tozar?: string | null;
  degem_cd?: number | null;
  degem_nm?: string | null;
  shnat_yitzur?: number | null;
  kvuzat_agra_cd?: number | null;
  nefah_manoa?: number | null;
  mishkal_kolel?: number | null;
  gova?: number | null;
  hanaa_nm?: string | null;
  mazgan_ind?: number | null;
  abs_ind?: number | null;
  mispar_kariot_avir?: number | null;
  hege_koah_ind?: number | null;
  automatic_ind?: number | null;
  mispar_halonot_hashmal?: number | null;
  halon_bagg_ind?: number | null;
  galgaley_sagsoget_kala_ind?: number | null;
  merkav?: string | null;
  ramat_gimur?: string | null;
  delek_nm?: string | null;
  mispar_dlatot?: number | null;
  koah_sus?: number | null;
  mispar_moshavim?: number | null;
  bakarat_yatzivut_ind?: number | null;
  kosher_grira_im_blamim?: number | null;
  kosher_grira_bli_blamim?: number | null;
  sug_tkina_nm?: string | null;
  sug_mamir_nm?: string | null;
  technologiat_hanaa_nm?: string | null;
  madad_yarok?: number | null;
  kvutzat_zihum?: number | null;
  bakarat_stiya_menativ_ind?: number | null;
  bakarat_stiya_activ_s?: number | null;
  nitur_merhak_milfanim_ind?: number | null;
  zihuy_beshetah_nistar_ind?: number | null;
  hitnagshut_cad_shetah_met?: number | null;
  bakarat_shyut_adaptivit_ind?: number | null;
  zihuy_holchey_regel_ind?: number | null;
  zihuy_rechev_do_galgali?: number | null;
  blimat_hirum_lifnei_holhei_regel_ofanaim?: number | null;
  maarechet_ezer_labalam_ind?: number | null;
  matzlemat_reverse_ind?: number | null;
  blima_otomatit_nesia_leahor?: number | null;
  hayshaney_lahatz_avir_batzmigim_ind?: number | null;
  hayshaney_hagorot_ind?: number | null;
  nikud_betihut?: number | null;
  ramat_eivzur_betihuty?: number | null;
  teura_automatit_benesiya_kadima_ind?: number | null;
  shlita_automatit_beorot_gvohim_ind?: number | null;
  zihuy_matzav_hitkarvut_mesukenet_ind?: number | null;
  zihuy_tamrurey_tnua_ind?: number | null;
  bakarat_mehirut_isa?: number | null;
  CO2_WLTP?: number | null;
  NOX_WLTP?: number | null;
  PM_WLTP?: number | null;
  kinuy_mishari?: string | null;
}

export interface ModelCountsRecord {
  tozeret_cd?: number | null;
  degem_cd?: number | null;
  shnat_yitzur?: number | null;
  mispar_rechavim_pailim?: number | null;
  mispar_rechavim_le_pailim?: number | null;
  tozar?: string | null;
  tozeret_eretz_nm?: string | null;
  kinuy_mishari?: string | null;
}

export interface MehirYevuanRecord {
  semel_yevuan?: number | null;
  shem_yevuan?: string | null;
  tozeret_cd?: number | null;
  degem_cd?: number | null;
  shnat_yitzur?: number | null;
  mehir?: number | null;
  kinuy_mishari?: string | null;
}

export interface HistoryMileageRecord {
  mispar_rechev: number;
  mispar_manoa?: string | null;
  kilometer_test_aharon?: number | null;
  shinui_mivne_ind?: number | null;
  gapam_ind?: number | null;
  shnui_zeva_ind?: number | null;
  shinui_zmig_ind?: number | null;
  rishum_rishon_dt?: string | null;
  mkoriut_nm?: string | null;
}

export interface OwnershipRecord {
  mispar_rechev: number;
  baalut_dt: number;
  baalut: string;
}

export interface DisabledPermitRecord {
  'MISPAR RECHEV': number;
  'TAARICH HAFAKAT TAG'?: number | null;
  'SUG TAV'?: number | null;
}

export interface OpenRecallRecord {
  MISPAR_RECHEV: number;
  RECALL_ID: number;
  SUG_RECALL?: string | null;
  SUG_TAKALA?: string | null;
  TEUR_TAKALA?: string | null;
  TAARICH_PTICHA?: string | null;
}

export interface RecallCatalogRecord {
  RECALL_ID: number;
  TOZAR_TEUR?: string | null;
  DEGEM?: string | null;
  SHNAT_RECALL?: number | null;
  SUG_RECALL?: string | null;
  SUG_TAKALA?: string | null;
  TEUR_TAKALA?: string | null;
  OFEN_TIKUN?: string | null;
  YEVUAN_TEUR?: string | null;
  TELEPHONE?: string | null;
  WEBSITE?: string | null;
}

export interface EnrichedRecall {
  recallId: number;
  openDate: string | null;
  type: string | null;
  category: string | null;
  description: string | null;
  repairMethod: string | null;
  importerName: string | null;
  importerPhone: string | null;
  importerWebsite: string | null;
}

export interface SafetyRetrofitRecord {
  mispar_rechev: number;
  updated_dt?: string | null;
}

export interface EmissionFilterRecord {
  mispar_rechev: number;
  sug_rechev_EU_cd?: string | null;
  taarich_hatkana?: string | null;
}

export interface NhtsaVinData {
  Make?: string;
  Model?: string;
  ModelYear?: string;
  PlantCountry?: string;
  PlantCity?: string;
  BodyClass?: string;
  DriveType?: string;
  EngineCylinders?: string;
  DisplacementL?: string;
  FuelTypePrimary?: string;
  Manufacturer?: string;
  VehicleType?: string;
  AirBagLocFront?: string;
  AirBagLocSide?: string;
  ABS?: string;
  ESC?: string;
}

export interface DecodedVin {
  vin: string;
  wmi: string;
  vds: string;
  vis: string;
  regionHe: string;
  regionEn: string;
  countryHe: string | null;
  countryEn: string | null;
  manufacturerHe: string | null;
  manufacturerEn: string | null;
  modelYear: number | null;
  checkDigitValid: boolean | null;
  nhtsa: Partial<NhtsaVinData> | null;
}

export type QueryState = 'ok' | 'empty' | 'error' | 'skipped';

export interface SourceStatus {
  key: ResourceKey | 'nhtsaVin';
  status: QueryState;
  recordCount?: number;
  error?: string;
}

export interface FleetStats {
  yearActive: number | null;
  yearInactive: number | null;
  allYearsActive: number | null;
  allYearsInactive: number | null;
}

export interface LicenseFeeEstimate {
  vehicleKind: 'private' | 'motorcycle' | 'heavy' | 'unknown';
  priceGroup: number | null;
  priceGroupSource: 'wltp' | 'msrp_estimated' | 'none';
  ageBand: '0-3' | '4-6' | '7-10' | '11+' | null;
  baseFee: number | null;
  broadcastingFee: number;
  totalAnnualFee: number | null;
  testStationFee: number | null;
  isElectric: boolean;
  isExemptFromPhysicalTest: boolean;
  requiresBrakeCert: boolean;
  requiresSemiAnnualTest: boolean;
  hasDisabledPermitDiscount: boolean;
  disabledPermitFee: number;
}

export type RiskSeverity = 'positive' | 'info' | 'warning' | 'danger';

export interface InsuranceFactor {
  id: string;
  severity: RiskSeverity;
  titleHe: string;
  titleEn: string;
  detailHe: string;
  detailEn: string;
}

export interface InsuranceProfile {
  safetyDiscountTier: 'high' | 'medium' | 'basic' | 'unknown';
  valueTier: 'economy' | 'midrange' | 'premium' | 'luxury' | 'unknown';
  coverageHintHe: string;
  coverageHintEn: string;
  factors: InsuranceFactor[];
}

export interface OwnershipSummary {
  records: OwnershipRecord[];
  privateHands: number;
  dealerTransfers: number;
  hadLeasing: boolean;
  hadRental: boolean;
  hadCompany: boolean;
  currentlyDealer: boolean;
  firstOwnerType: string | null;
}

export interface MileageAnalysis {
  lastKm: number | null;
  avgKmPerYear: number | null;
  classification: 'low' | 'normal' | 'high' | 'unknown';
  hasStructuralChange: boolean;
  hasLpgConversion: boolean;
  hasColorChange: boolean;
  hasTireSizeChange: boolean;
  firstRegistrationDate: string | null;
  originality: string | null;
  engineNumber: string | null;
}

export interface TestStatus {
  lastTestDate: string | null;
  validUntilDate: string | null;
  daysRemaining: number | null;
  state: 'valid' | 'expiring_soon' | 'expired' | 'unknown';
}

export interface VehicleReport {
  plateDigits: string;
  plateFormatted: string;
  registrySource: RegistrySource;
  isActive: boolean;
  isScrapped: boolean;
  fetchedAt: string;
  vehicle: ActivePrivateRecord;
  vin: string | null;
  decodedVin: DecodedVin | null;
  tireAndTow: TireAndTowRecord | null;
  wltp: WltpRecord | null;
  importerPrice: MehirYevuanRecord | null;
  fleetStats: FleetStats | null;
  historyMileage: HistoryMileageRecord | null;
  mileageAnalysis: MileageAnalysis;
  ownership: OwnershipSummary;
  disabledPermit: DisabledPermitRecord | null;
  recalls: EnrichedRecall[];
  safetyRetrofit: SafetyRetrofitRecord | null;
  emissionFilter: EmissionFilterRecord | null;
  testStatus: TestStatus;
  licenseFee: LicenseFeeEstimate;
  insuranceProfile: InsuranceProfile;
  sources: SourceStatus[];
}

const useLocalProxy =
  typeof window !== 'undefined' && import.meta.env?.DEV === true;

export const DATASTORE_SEARCH_URL = useLocalProxy
  ? '/api/gov'
  : 'https://data.gov.il/api/3/action/datastore_search';

export const NHTSA_VIN_API_BASE = useLocalProxy
  ? '/api/vin'
  : 'https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValuesExtended';

export const RESOURCES = {
  activePrivate: '053cea08-09bc-40ec-8f7a-156f0677aff3',
  activePrivateTireAndTow: '0866573c-40cd-4ca8-91d2-9dd2d7a492e5',
  wltp: '142afde2-6228-49f9-8a29-9b6c3a0cbe40',
  modelCounts: '5e87a7a1-2f6f-41c1-8aec-7216d52a6cf6',
  mehirYevuan: '39f455bf-6db0-4926-859d-017f34eacbcb',
  privateHistoryMileage: '56063a99-8a3e-4ff4-912e-5966c0279bad',
  privateOwnership: 'bb2355dc-9ec7-4f06-9c3f-3344672171da',
  publicVehicles: 'cf29862d-ca25-4691-84f6-1be60dcb4a1e',
  personalImport: '03adc637-b6fe-402b-9937-7c3d3afc9140',
  twoWheelers: 'bf9df4e2-d90d-4c0a-a400-19e15af8e95f',
  heavyTruck: 'cd3acc5c-03c3-4c89-9c54-d40f93c0d790',
  inactiveWithModel: 'f6efe89a-fb3d-43a4-bb61-9bf12a9b9099',
  inactiveWithoutModel: '6f6acd03-f351-4a8f-8ecf-df792f4f573a',
  finalCancel: '851ecab1-0622-4dbe-a6c7-f950cf82abf9',
  disabledParkingPermit: 'c8b9f9c8-4612-4068-934f-d4acd2e3c06e',
  hagbalatRecall: '36bf1404-0be4-49d2-82dc-2f1ead4a8b93',
  recallCatalog: '2c33523f-87aa-44ec-a736-edbb0a82975e',
  zakautHatkana: '83bfb278-7be1-4dab-ae2d-40125a923da1',
  emissionFilter: '7cb2bd95-bf2e-49b6-aea1-fcb5ff6f0473',
} as const;

export type ResourceKey = keyof typeof RESOURCES;

export interface ResourceMeta {
  key: ResourceKey | 'nhtsaVin';
  datasetUrl: string;
  labelHe: string;
  labelEn: string;
}

export const RESOURCE_META: Record<ResourceKey | 'nhtsaVin', ResourceMeta> = {
  activePrivate: {
    key: 'activePrivate',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/private-and-commercial-vehicles',
    labelHe: 'מאגר כלי רכב פרטיים ומסחריים פעילים',
    labelEn: 'Active Private & Commercial Vehicles',
  },
  activePrivateTireAndTow: {
    key: 'activePrivateTireAndTow',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/private-and-commercial-vehicles',
    labelHe: 'נתוני עומס/מהירות צמיגים ווו גרירה',
    labelEn: 'Tire Load/Speed & Tow Hitch Supplement',
  },
  wltp: {
    key: 'wltp',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/degem-rechev-wltp',
    labelHe: 'מפרט טכני, בטיחות וזיהום (WLTP)',
    labelEn: 'Technical, Safety & Emissions Specs (WLTP)',
  },
  modelCounts: {
    key: 'modelCounts',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/degem-rechev-wltp',
    labelHe: 'כמות רכבים פעילים ולא פעילים מדגם זה',
    labelEn: 'Model Fleet Popularity Counts',
  },
  mehirYevuan: {
    key: 'mehirYevuan',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/mehir_yevuan',
    labelHe: 'יבואנים ומחירון רכב חדש',
    labelEn: 'Official Importers & New Vehicle MSRP',
  },
  privateHistoryMileage: {
    key: 'privateHistoryMileage',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/shinui_mivne',
    labelHe: 'היסטוריית קילומטראז׳ ושינויי מבנה',
    labelEn: 'Odometer & Structural Modifications History',
  },
  privateOwnership: {
    key: 'privateOwnership',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/shinui_mivne',
    labelHe: 'היסטוריית בעלויות (ידיים)',
    labelEn: 'Ownership Transfers History',
  },
  publicVehicles: {
    key: 'publicVehicles',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/kli_rechev_ciburiim',
    labelHe: 'כלי רכב ציבוריים פעילים',
    labelEn: 'Active Public Transport Vehicles',
  },
  personalImport: {
    key: 'personalImport',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/personal_import_vehicles',
    labelHe: 'כלי רכב ביבוא אישי',
    labelEn: 'Personal Import Vehicles',
  },
  twoWheelers: {
    key: 'twoWheelers',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/motorcycle',
    labelHe: 'כלי רכב דו-גלגליים פעילים',
    labelEn: 'Active Motorcycles & Two-Wheelers',
  },
  heavyTruck: {
    key: 'heavyTruck',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/heavy-truck',
    labelHe: 'רכב כבד מעל 3.5 טון',
    labelEn: 'Heavy Trucks & Uncoded Vehicles',
  },
  inactiveWithModel: {
    key: 'inactiveWithModel',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/rechev_le_pail_with_degem',
    labelHe: 'רכבים לא פעילים (עם קוד דגם)',
    labelEn: 'Inactive Vehicles (With Model Code)',
  },
  inactiveWithoutModel: {
    key: 'inactiveWithoutModel',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/rechev_le_pail_without-degem',
    labelHe: 'רכבים לא פעילים (ללא קוד דגם)',
    labelEn: 'Inactive Vehicles (Without Model Code)',
  },
  finalCancel: {
    key: 'finalCancel',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/reshev_bitul_sofi',
    labelHe: 'רכבים שירדו מהכביש (ביטול סופי)',
    labelEn: 'Final Cancellation / Scrapped Vehicles',
  },
  disabledParkingPermit: {
    key: 'disabledParkingPermit',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/rechev-tag-nachim',
    labelHe: 'תג חניה לנכה',
    labelEn: 'Disabled Parking Permits',
  },
  hagbalatRecall: {
    key: 'hagbalatRecall',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/hagbalat_recall',
    labelHe: 'קריאות שירות (ריקול) פתוחות לרכב',
    labelEn: 'Open Vehicle Safety Recalls',
  },
  recallCatalog: {
    key: 'recallCatalog',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/recall',
    labelHe: 'קטלוג הודעות ריקול מיצרנים',
    labelEn: 'Manufacturer Recall Catalog',
  },
  zakautHatkana: {
    key: 'zakautHatkana',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/zakaut-hatkana',
    labelHe: 'מערכת בטיחות שהותקנה בדיעבד',
    labelEn: 'Aftermarket Safety System Retrofit',
  },
  emissionFilter: {
    key: 'emissionFilter',
    datasetUrl: 'https://data.gov.il/he/datasets/ministry_of_transport/vehicles_filters_reduce_emissions',
    labelHe: 'מסנני חלקיקים לצמצום זיהום',
    labelEn: 'Emission Particulate Filter Registry',
  },
  nhtsaVin: {
    key: 'nhtsaVin',
    datasetUrl: 'https://vpic.nhtsa.dot.gov/api/',
    labelHe: 'פענוח VIN בינלאומי (NHTSA vPIC)',
    labelEn: 'International VIN Decoder (NHTSA vPIC)',
  },
};

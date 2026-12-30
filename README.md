# Luchit (לוחית) — Israeli Vehicle Lookup & Intelligence

A bilingual **Hebrew (RTL) / English (LTR)** React + Vite + TypeScript web application for looking up any Israeli vehicle by license plate number, powered directly by **19 official `data.gov.il` Ministry of Transport datasets** and **ISO 3779/3780 + NHTSA vPIC VIN decoding**.

![Stack](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6) ![Vite](https://img.shields.io/badge/Vite-8-646cff) ![Data](https://img.shields.io/badge/data.gov.il-19_datasets-15803d)

## Features

- **All 8 Israeli Vehicle Registries** — Searches active private & commercial cars (plus tow-hitch and tire load/speed supplement), heavy trucks (`>3.5t`), public transport (buses/taxis), motorcycles/scooters, personal imports, inactive fleets (with/without model code), and scrapped (`ביטול סופי`) vehicles.
- **Full Technical, Tire & Emissions Specs (WLTP)** — Displacement, horsepower, transmission, drivetrain, body type, doors/seats, towing capacities, tire load/speed index decoding, CO₂ emissions, green index, 1–15 pollution bar, and live Israeli fleet popularity counts.
- **Safety & ADAS Checklist** — Israeli safety equipment tier (`0–8`), airbag count, aftermarket safety retrofit (`zakaut-hatkana`), and expandable 24-item ADAS feature checklist.
- **Odometer, Modifications & Ownership Timeline** — Last reported test mileage compared against the ~16,000 km/yr Israeli benchmark, structural change flags (LPG, color, tire size), and chronological ownership transfers (`privateOwnership`) automatically excluding dealer (`סוחר`) transfers from counted owner hands (`יד`).
- **Open Safety Recalls** — Live check against `hagbalat_recall` joined with `recall` catalog defect descriptions, repair methods, and importer contact phone/website.
- **2026 Annual License Fee (`אגרת רישוי`) Calculator** — Official April 2026 – March 2027 MoT matrix (7 price groups × 4 age tiers + ₪135 broadcasting levy + separate test station fees for ICE vs EV + motorcycle tiers + disabled permit & 15+/20+ year rules) plus original importer MSRP & importer name.
- **Insurance Risk & Discount Profile + Official Verification Hub** — Translates safety tier, ownership history, mileage, recalls, and modifications into actionable underwriting factors and Israeli coverage guidance (`חובה` / `מקיף` / `צד ג'`). Includes transparent privacy notes and 1-click **Copy Plate & Open** cards for:
  - [CMA Mandatory Insurance Calculator (`car.cma.gov.il`)](https://car.cma.gov.il/)
  - [Har HaBituach (`harb.cma.gov.il`)](https://harb.cma.gov.il/)
  - [INFOCAR Claims History (`infocar.co.il`)](https://infocar.co.il/)
  - [Israel Police Stolen Vehicle Check](https://www.gov.il/he/service/licence_plate_stolen_vehicle_identification)
  - [Liens & Pledges Registry (`gov.il/he/service/pawn_perusal`)](https://www.gov.il/he/service/pawn_perusal)
- **VIN / Chassis Decoder** — Normalizes VIN across registries (`misgeret` / `shilda` / `mispar_shilda`), decodes WMI manufacturer/country, model year, and North American check digit locally via ISO 3779/3780, and merges extended fields from NHTSA vPIC when available.
- **Side-by-Side Comparison** — Pin up to 2 vehicles and compare specs, MSRP, license fee, safety tier, hands, mileage, test expiry, and recalls inside a native `<dialog>` modal.
- **Accessible & Modern UX** — Bilingual Hebrew (RTL) / English (LTR) using CSS logical properties, Light/Dark mode, shareable `?plate=` URLs, print stylesheet, recent search history in `localStorage`, and verified quick-try sample plates.

## Verified Sample Plates

| Plate | Description |
| --- | --- |
| `361-81-801` | 2017 Škoda Octavia RS (full WLTP, MSRP ₪219,990, mileage, 10 ownership rows, color change) |
| `519-32-703` | 2024 BMW iX3 Electric (EV) |
| `555-27-103` | 2023 Yamaha Motorcycle (689cc) |
| `10-011-60` | 2006 Toyota Corolla RunX (open Airbag safety recall) |

## APIs & Datasets Used

All Israeli vehicle data is fetched directly from the official open-data CKAN endpoint (`https://data.gov.il/api/3/action/datastore_search`), which supports browser CORS:

- `private-and-commercial-vehicles` (`053cea08-09bc-40ec-8f7a-156f0677aff3`, `0866573c-40cd-4ca8-91d2-9dd2d7a492e5`)
- `degem-rechev-wltp` (`142afde2-6228-49f9-8a29-9b6c3a0cbe40`, `5e87a7a1-2f6f-41c1-8aec-7216d52a6cf6`)
- `mehir_yevuan` (`39f455bf-6db0-4926-859d-017f34eacbcb`)
- `shinui_mivne` (`56063a99-8a3e-4ff4-912e-5966c0279bad`, `bb2355dc-9ec7-4f06-9c3f-3344672171da`)
- `kli_rechev_ciburiim` (`cf29862d-ca25-4691-84f6-1be60dcb4a1e`)
- `personal_import_vehicles` (`03adc637-b6fe-402b-9937-7c3d3afc9140`)
- `motorcycle` (`bf9df4e2-d90d-4c0a-a400-19e15af8e95f`)
- `heavy-truck` (`cd3acc5c-03c3-4c89-9c54-d40f93c0d790`)
- `rechev_le_pail_with_degem` (`f6efe89a-fb3d-43a4-bb61-9bf12a9b9099`)
- `rechev_le_pail_without-degem` (`6f6acd03-f351-4a8f-8ecf-df792f4f573a`)
- `reshev_bitul_sofi` (`851ecab1-0622-4dbe-a6c7-f950cf82abf9`)
- `rechev-tag-nachim` (`c8b9f9c8-4612-4068-934f-d4acd2e3c06e`)
- `hagbalat_recall` (`36bf1404-0be4-49d2-82dc-2f1ead4a8b93`) & `recall` (`2c33523f-87aa-44ec-a736-edbb0a82975e`)
- `zakaut-hatkana` (`83bfb278-7be1-4dab-ae2d-40125a923da1`)
- `vehicles_filters_reduce_emissions` (`7cb2bd95-bf2e-49b6-aea1-fcb5ff6f0473`)
- [NHTSA vPIC VIN Decoder API](https://vpic.nhtsa.dot.gov/api/)

> **Privacy & Disclaimer:** Personal insurance policies, claims history, police stolen status, and liens are not exposed via public plate-only APIs in Israel. This tool is informational only and does not replace official licensing documents, lien checks, or mechanical inspection.

## Local Development

```bash
npm install
npm run dev        # Start Vite dev server
npm test -- --run  # Run Vitest unit tests
npm run build      # Typecheck + production build
```

## Deploy to Vercel

Includes `vercel.json` SPA rewrites for zero-config deployment. Import `aymang711/israel-car-lookup` in Vercel and deploy directly.

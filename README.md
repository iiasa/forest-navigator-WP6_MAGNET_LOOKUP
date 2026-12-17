# ForestNavigator WP6 · MAGNET Emulator Data Catalogue

> **Interactive Data Catalogue:** Browse, filter, inspect scenarios, preview rows, and download the dataset at [https://iiasa.github.io/forest-navigator-WP6_MAGNET_EMULATOR/](https://iiasa.github.io/forest-navigator-WP6_MAGNET_EMULATOR/).
> **IIASA Accelerator Folder:** [WP6/MAGNET_EMULATOR on Accelerator](https://accelerator.iiasa.ac.at/projects/forest-navigator/file-explorer?folder=WP6/MAGNET_EMULATOR).
> **Direct CSV:** [`magnet_lookup.csv`](https://recon.iiasa.ac.at/forest-navigator/WP6/MAGNET_EMULATOR/magnet_lookup.csv).

Data catalogue for the ForestNavigator Work Package 6 (WP6) MAGNET emulator lookup outputs (Horizon Europe, Grant Agreement No. 101056875).

[MAGNET](https://www.magnet-model.eu/model/) (Modular Applied GeNeral Equilibrium Tool) represents connections across the economy, including production, consumption, and trade. In ForestNavigator, employment, value added, and related socio-economic indicators are computed using emulators fitted to MAGNET simulations of forest-sector scenario outputs.

The dataset files are hosted in the IIASA Accelerator (`WP6/MAGNET_EMULATOR`) and fetched directly by the web catalogue rather than committed to this repository. `magnet_lookup.csv` is currently the sole file in `WP6/MAGNET_EMULATOR`.

## Contents

| File | Rows | Columns | Size | Scope | Direct link |
|---|---|---|---|---|---|
| `magnet_lookup.csv` | 20,368 | 16 | 4,331,452 bytes (4.13 MiB) | EU27 · Forest sector total · 536 scenarios × 38 variables | [Download CSV](https://recon.iiasa.ac.at/forest-navigator/WP6/MAGNET_EMULATOR/magnet_lookup.csv) |

## Schema

`magnet_lookup.csv` contains 16 columns and 20,368 data rows (20,369 lines including header), with zero missing numeric values:

| Column | Type | Description |
|---|---|---|
| `Scenario` | string | Unique scenario identifier (`536` values, e.g. `BASE`, `CNS-25_GHG100_BIO50`) |
| `Region` | string | Geographic coverage (`EU27`) |
| `Item` | string | Sector aggregate (`Forest sector total`) |
| `Variable` | string | Forest-sector indicator name (`38` variables) |
| `Unit` | string | Reported unit (`11` distinct unit strings) |
| `CNS`, `TEX`, `TRD`, `GHG`, `BIO` | string | Scenario dimension tags decomposing `Scenario` |
| `2020`, `2030`, `2040`, `2050`, `2070`, `2100` | float | Projected values at each milestone year |

## Scenario Dimensions

Across the 536 scenarios, 16 `(CNS, TEX)` pairs span all 20 `(GHG × BIO)` combinations (`320` scenarios) and 27 `(CNS, TEX)` pairs cover 8 combinations (`BASE` plus single-factor `GHG` or `BIO` variations; `216` scenarios). `TRD` is `BASE` in every row.

| Dimension | Levels | Values |
|---|---|---|
| `CNS` | 13 | `BASE`, `CNS-999`, `CNS-99`, `CNS-95`, `CNS-75`, `CNS-50`, `CNS-25`, `CNS0`, `CNS100`, `CNS200`, `CNS300`, `CNS400`, `CNS500` |
| `TEX` | 11 | `BASE`, `TEX-95`, `TEX-75`, `TEX-50`, `TEX-25`, `TEX0`, `TEX100`, `TEX200`, `TEX300`, `TEX400`, `TEX500` |
| `TRD` | 1 | `BASE` |
| `GHG` | 4 | `BASE`, `GHG50`, `GHG100`, `GHG200` |
| `BIO` | 5 | `BASE`, `BIO-25`, `BIO0`, `BIO50`, `BIO100` |

## Variables (38)

> **Unit note:** Indicators labelled `(%)` or `ratio (%)` (`Capital share (%)`, `Labour share (%)`, `Employment % of total (%)`, `Value added contribution to GDP (%)`, and `Self-sufficiency ratio (%)`) are stored in `magnet_lookup.csv` as decimal proportions or ratios (for example, `0.154` for 2020 capital share and `1.12` for 2020 self-sufficiency ratio).

| Theme | Variable | Unit |
|---|---|---|
| Output, land & emissions | `Production (mn USD)` | `mn USD` |
| Output, land & emissions | `Production quantity (1000 t)` | `1000 t` |
| Output, land & emissions | `Harvested area (1000 ha)` | `1000 ha` |
| Output, land & emissions | `Total yield (USD/ha)` | `USD/ha` |
| Output, land & emissions | `Total factor productivity (index (2017=1))` | `index (2017=1)` |
| Output, land & emissions | `Emissions total (MtCO2e)` | `MtCO2e` |
| Value added & labour | `Gross value added (bn USD 2017 MER)` | `bn USD 2017 MER` |
| Value added & labour | `Value added (bn USD 2017 MER)` | `bn USD 2017 MER` |
| Value added & labour | `Value added contribution to GDP (%)` | `%` |
| Value added & labour | `Total employment (million)` | `million` |
| Value added & labour | `Employment % of total (%)` | `%` |
| Value added & labour | `Wages total (USD/worker)` | `USD/worker` |
| Trade | `Export (mn USD)` | `mn USD` |
| Trade | `Export quantity (1000 t)` | `1000 t` |
| Trade | `Import (mn USD)` | `mn USD` |
| Trade | `Import quantity (1000 t)` | `1000 t` |
| Trade | `Net trade (mn USD)` | `mn USD` |
| Trade | `Net trade (1000 t)` | `1000 t` |
| Trade | `Self-sufficiency ratio (%)` | `%` |
| Consumption & demand | `Domestic use (mn USD)` | `mn USD` |
| Consumption & demand | `Private consumption (mn USD)` | `mn USD` |
| Consumption & demand | `Government consumption (mn USD)` | `mn USD` |
| Consumption & demand | `Investment consumption (mn USD)` | `mn USD` |
| Consumption & demand | `Firms consumption (mn USD)` | `mn USD` |
| Consumption & demand | `Firms intermediates demand (mn USD)` | `mn USD` |
| Consumption & demand | `Firms intermediates demand forest sector (mn USD)` | `mn USD` |
| Consumption & demand | `Firms capital demand (mn USD)` | `mn USD` |
| Consumption & demand | `Firms labour demand (mn USD)` | `mn USD` |
| Consumption & demand | `Firms land demand (mn USD)` | `mn USD` |
| Prices & factor shares | `Consumer prices (index)` | `index` |
| Prices & factor shares | `Producer prices (index)` | `index` |
| Prices & factor shares | `Intermediates demand price (index (2017=1))` | `index (2017=1)` |
| Prices & factor shares | `Energy input price (index (2017=1))` | `index (2017=1)` |
| Prices & factor shares | `Capital factor price (index (2017=1))` | `index (2017=1)` |
| Prices & factor shares | `Labour factor price (index (2017=1))` | `index (2017=1)` |
| Prices & factor shares | `Land factor price (index (2017=1))` | `index (2017=1)` |
| Prices & factor shares | `Capital share (%)` | `%` |
| Prices & factor shares | `Labour share (%)` | `%` |

## Citation

When using this dataset, please cite:

> ForestNavigator Consortium (2026). WP6 MAGNET Emulator Lookup Table (EU27 forest sector). Horizon Europe Grant Agreement No. 101056875. Available at: https://accelerator.iiasa.ac.at/projects/forest-navigator/file-explorer?folder=WP6/MAGNET_EMULATOR

## Acknowledgement

This work received funding from the European Union's Horizon Europe research and innovation programme under grant agreement No 101056875 (ForestNavigator, https://doi.org/10.3030/101056875).

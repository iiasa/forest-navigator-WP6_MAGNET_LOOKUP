// ForestNavigator WP6 · MAGNET Emulator data catalogue.
//
// Sources of truth:
// - Live CSV hosted on IIASA Accelerator:
//   https://recon.iiasa.ac.at/forest-navigator/WP6/MAGNET_EMULATOR/magnet_lookup.csv
// - MAGNET model description: forest-navigator-iiasa/constants/modelGuide.ts
//   ("MAGNET represents connections across the economy, including production,
//   consumption and trade...")
// - Dimensions, byte count (4,331,452 bytes), row count (20,368 data rows),
//   column headers (16), scenario dimension levels (536 combinations), and
//   38 EU27 forest-sector variables verified against magnet_lookup.csv.

const ACCELERATOR_BASE =
  "https://recon.iiasa.ac.at/forest-navigator/WP6/MAGNET_EMULATOR/";
const ACCELERATOR_EXPLORER_BASE =
  "https://accelerator.iiasa.ac.at/projects/forest-navigator/file-explorer?folder=WP6/MAGNET_EMULATOR";
const LOOKUP_FILE = "magnet_lookup.csv";
const YEARS = ["2020", "2030", "2040", "2050", "2070", "2100"];
const PAGE_SIZE = 200;

const CITATION =
  "ForestNavigator Consortium (2026). WP6 MAGNET Emulator Lookup Table (EU27 forest sector). Horizon Europe Grant Agreement No. 101056875. Available at: https://accelerator.iiasa.ac.at/projects/forest-navigator/file-explorer?folder=WP6/MAGNET_EMULATOR";

const MAGNET_NOTE =
  "MAGNET (Modular Applied GeNeral Equilibrium Tool) represents connections across the economy, including production, consumption and trade. In ForestNavigator, employment, value added and related macroeconomic indicators are computed using emulators fitted to MAGNET simulations of forest-sector scenario outputs.";
const GRID_NOTE =
  "The lookup table covers 536 scenario combinations across five scenario dimension columns (CNS, TEX, TRD, GHG, BIO) and 38 EU27 forest-sector variables (536 × 38 = 20,368 rows). Specifically, 16 (CNS, TEX) pairs span all 20 (GHG × BIO) combinations (320 scenarios), and 27 (CNS, TEX) pairs cover 8 combinations (BASE plus single-factor GHG or BIO variations; 216 scenarios). TRD is BASE across all rows.";
const SHARE_SCALE_NOTE =
  "Indicators labelled (%) or ratio (%) — Capital share (%), Labour share (%), Employment % of total (%), Value added contribution to GDP (%), and Self-sufficiency ratio (%) — are stored in the CSV as decimal proportions or ratios (for example, 0.154 for 2020 capital share and 1.12 for 2020 self-sufficiency ratio).";

function fileUrl(path) {
  return `${ACCELERATOR_BASE}${path}`;
}

function acceleratorFolderUrl(path) {
  const dir = path.includes("/") ? `/${path.slice(0, path.lastIndexOf("/"))}` : "";
  return `${ACCELERATOR_EXPLORER_BASE}${dir}`;
}

// ---------------------------------------------------------------------------
// Dataset files registry (append future WP6/MAGNET_EMULATOR files here)
// ---------------------------------------------------------------------------

const FILE_CATEGORIES = [
  { id: "lookup", label: "Lookup tables", icon: "▤" },
];

const FILES = [
  {
    id: LOOKUP_FILE,
    file: LOOKUP_FILE,
    path: LOOKUP_FILE,
    category: "lookup",
    title: "MAGNET emulator lookup table",
    summary:
      "EU27 forest-sector emulator lookup across 536 scenario combinations and 38 indicators (2020–2100).",
    description:
      "Lookup matrix of MAGNET computable general equilibrium emulator outputs for the EU27 forest sector total across 536 scenario combinations (CNS, TEX, TRD, GHG, BIO) and six decadal/milestone time steps from 2020 to 2100.",
    rows: 20368,
    cols: 16,
    bytes: 4331452,
    coverage: "EU27 · Forest sector total",
    timeSteps: YEARS.join(", "),
    scenariosCount: 536,
    variablesCount: 38,
    columns: [
      "Scenario",
      "Region",
      "Item",
      "Variable",
      "Unit",
      "CNS",
      "TEX",
      "TRD",
      "GHG",
      "BIO",
      "2020",
      "2030",
      "2040",
      "2050",
      "2070",
      "2100",
    ],
    dimensions: [
      {
        code: "CNS",
        levels: [
          "BASE",
          "CNS-999",
          "CNS-99",
          "CNS-95",
          "CNS-75",
          "CNS-50",
          "CNS-25",
          "CNS0",
          "CNS100",
          "CNS200",
          "CNS300",
          "CNS400",
          "CNS500",
        ],
      },
      {
        code: "TEX",
        levels: [
          "BASE",
          "TEX-95",
          "TEX-75",
          "TEX-50",
          "TEX-25",
          "TEX0",
          "TEX100",
          "TEX200",
          "TEX300",
          "TEX400",
          "TEX500",
        ],
      },
      {
        code: "TRD",
        levels: ["BASE"],
      },
      {
        code: "GHG",
        levels: ["BASE", "GHG50", "GHG100", "GHG200"],
      },
      {
        code: "BIO",
        levels: ["BASE", "BIO-25", "BIO0", "BIO50", "BIO100"],
      },
    ],
    notes: [
      MAGNET_NOTE,
      GRID_NOTE,
      SHARE_SCALE_NOTE,
      "This is currently the sole file published in the WP6/MAGNET_EMULATOR Accelerator folder.",
    ],
  },
];

// ---------------------------------------------------------------------------
// Lookup variables: 38 EU27 forest-sector indicators across 5 themes
// ---------------------------------------------------------------------------

const VARIABLE_THEMES = [
  { id: "output", label: "Output, land & emissions", icon: "♧" },
  { id: "value_labour", label: "Value added & labour", icon: "◎" },
  { id: "trade", label: "Trade", icon: "⇄" },
  { id: "demand", label: "Consumption & demand", icon: "▤" },
  { id: "prices", label: "Prices & factor shares", icon: "◇" },
];

const VARIABLES = [
  // Output, land & emissions (6)
  {
    name: "Production (mn USD)",
    unit: "mn USD",
    theme: "output",
    title: "Production (value)",
    summary: "Total forest-sector production value in million USD.",
  },
  {
    name: "Production quantity (1000 t)",
    unit: "1000 t",
    theme: "output",
    title: "Production quantity",
    summary: "Physical forest-sector production quantity in thousand tonnes.",
  },
  {
    name: "Harvested area (1000 ha)",
    unit: "1000 ha",
    theme: "output",
    title: "Harvested area",
    summary: "Forest harvested area in thousand hectares.",
  },
  {
    name: "Total yield (USD/ha)",
    unit: "USD/ha",
    theme: "output",
    title: "Total yield",
    summary: "Forest-sector output value per hectare in USD/ha.",
  },
  {
    name: "Total factor productivity (index (2017=1))",
    unit: "index (2017=1)",
    theme: "output",
    title: "Total factor productivity",
    summary: "Total factor productivity index relative to 2017 = 1.",
  },
  {
    name: "Emissions total (MtCO2e)",
    unit: "MtCO2e",
    theme: "output",
    title: "Emissions total",
    summary: "Total forest-sector greenhouse gas emissions in MtCO2e.",
  },

  // Value added & labour (6)
  {
    name: "Gross value added (bn USD 2017 MER)",
    unit: "bn USD 2017 MER",
    theme: "value_labour",
    title: "Gross value added",
    summary: "Gross value added in billion USD (2017 market exchange rates).",
  },
  {
    name: "Value added (bn USD 2017 MER)",
    unit: "bn USD 2017 MER",
    theme: "value_labour",
    title: "Value added",
    summary: "Net economic value added in billion USD (2017 market exchange rates).",
  },
  {
    name: "Value added contribution to GDP (%)",
    unit: "%",
    theme: "value_labour",
    title: "Value added contribution to GDP",
    summary: "Forest-sector value added share of total EU27 GDP.",
    note: SHARE_SCALE_NOTE,
  },
  {
    name: "Total employment (million)",
    unit: "million",
    theme: "value_labour",
    title: "Total employment",
    summary: "People employed in the EU27 forest sector in millions.",
  },
  {
    name: "Employment % of total (%)",
    unit: "%",
    theme: "value_labour",
    title: "Employment share of total",
    summary: "Forest-sector employment as a share of total EU27 employment.",
    note: SHARE_SCALE_NOTE,
  },
  {
    name: "Wages total (USD/worker)",
    unit: "USD/worker",
    theme: "value_labour",
    title: "Wages total",
    summary: "Average forest-sector wage per worker in USD.",
  },

  // Trade (7)
  {
    name: "Export (mn USD)",
    unit: "mn USD",
    theme: "trade",
    title: "Export (value)",
    summary: "Value of forest-sector exports in million USD.",
  },
  {
    name: "Export quantity (1000 t)",
    unit: "1000 t",
    theme: "trade",
    title: "Export quantity",
    summary: "Physical volume of forest-sector exports in thousand tonnes.",
  },
  {
    name: "Import (mn USD)",
    unit: "mn USD",
    theme: "trade",
    title: "Import (value)",
    summary: "Value of forest-sector imports in million USD.",
  },
  {
    name: "Import quantity (1000 t)",
    unit: "1000 t",
    theme: "trade",
    title: "Import quantity",
    summary: "Physical volume of forest-sector imports in thousand tonnes.",
  },
  {
    name: "Net trade (mn USD)",
    unit: "mn USD",
    theme: "trade",
    title: "Net trade (value)",
    summary: "Monetary net trade balance (exports minus imports) in million USD.",
  },
  {
    name: "Net trade (1000 t)",
    unit: "1000 t",
    theme: "trade",
    title: "Net trade (quantity)",
    summary: "Physical net trade balance (exports minus imports) in thousand tonnes.",
  },
  {
    name: "Self-sufficiency ratio (%)",
    unit: "%",
    theme: "trade",
    title: "Self-sufficiency ratio",
    summary: "Ratio of domestic production to domestic use.",
    note: SHARE_SCALE_NOTE,
  },

  // Consumption & demand (10)
  {
    name: "Domestic use (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Domestic use",
    summary: "Total EU27 domestic use of forest-sector products in million USD.",
  },
  {
    name: "Private consumption (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Private consumption",
    summary: "Household private consumption expenditure in million USD.",
  },
  {
    name: "Government consumption (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Government consumption",
    summary: "Government consumption expenditure in million USD.",
  },
  {
    name: "Investment consumption (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Investment consumption",
    summary: "Gross capital formation / investment demand in million USD.",
  },
  {
    name: "Firms consumption (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Firms consumption",
    summary: "Total intermediate consumption by firms in million USD.",
  },
  {
    name: "Firms intermediates demand (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Firms intermediates demand",
    summary: "Firms demand for intermediate inputs in million USD.",
  },
  {
    name: "Firms intermediates demand forest sector (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Firms intermediates demand (forest sector)",
    summary: "Intra-sector intermediate demand within the forest sector in million USD.",
  },
  {
    name: "Firms capital demand (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Firms capital demand",
    summary: "Firms demand for capital inputs in million USD.",
  },
  {
    name: "Firms labour demand (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Firms labour demand",
    summary: "Firms demand for labour inputs in million USD.",
  },
  {
    name: "Firms land demand (mn USD)",
    unit: "mn USD",
    theme: "demand",
    title: "Firms land demand",
    summary: "Firms demand for land inputs in million USD.",
  },

  // Prices & factor shares (9)
  {
    name: "Consumer prices (index)",
    unit: "index",
    theme: "prices",
    title: "Consumer prices",
    summary: "Forest-sector consumer price index.",
  },
  {
    name: "Producer prices (index)",
    unit: "index",
    theme: "prices",
    title: "Producer prices",
    summary: "Forest-sector producer price index.",
  },
  {
    name: "Intermediates demand price (index (2017=1))",
    unit: "index (2017=1)",
    theme: "prices",
    title: "Intermediates demand price",
    summary: "Price index for intermediate inputs relative to 2017 = 1.",
  },
  {
    name: "Energy input price (index (2017=1))",
    unit: "index (2017=1)",
    theme: "prices",
    title: "Energy input price",
    summary: "Price index for energy inputs relative to 2017 = 1.",
  },
  {
    name: "Capital factor price (index (2017=1))",
    unit: "index (2017=1)",
    theme: "prices",
    title: "Capital factor price",
    summary: "Capital factor price index relative to 2017 = 1.",
  },
  {
    name: "Labour factor price (index (2017=1))",
    unit: "index (2017=1)",
    theme: "prices",
    title: "Labour factor price",
    summary: "Labour factor price index relative to 2017 = 1.",
  },
  {
    name: "Land factor price (index (2017=1))",
    unit: "index (2017=1)",
    theme: "prices",
    title: "Land factor price",
    summary: "Land factor price index relative to 2017 = 1.",
  },
  {
    name: "Capital share (%)",
    unit: "%",
    theme: "prices",
    title: "Capital share",
    summary: "Capital share in forest-sector value added.",
    note: SHARE_SCALE_NOTE,
  },
  {
    name: "Labour share (%)",
    unit: "%",
    theme: "prices",
    title: "Labour share",
    summary: "Labour share in forest-sector value added.",
    note: SHARE_SCALE_NOTE,
  },
].map((variable) => ({
  ...variable,
  id: variable.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
}));

// ---------------------------------------------------------------------------
// Helpers & CSV parsing
// ---------------------------------------------------------------------------

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

// RFC 4180 state machine: quoted fields may contain commas, line breaks and
// doubled quotes; records end with \n or \r\n; a trailing newline adds no record.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char !== '"') field += char;
      else if (text[i + 1] === '"') {
        field += '"';
        i++;
      } else inQuotes = false;
    } else if (char === '"' && field === "") inQuotes = true;
    else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  if (inQuotes) throw new Error("unterminated quoted field");
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const csvCache = new Map();
function loadCsv(path) {
  if (!csvCache.has(path)) {
    const url = fileUrl(path);
    const request = fetch(url).then(async (res) => {
      if (!res.ok) throw new Error(`${url} returned HTTP ${res.status}`);
      return parseCsv(await res.text());
    });
    request.catch(() => csvCache.delete(path));
    csvCache.set(path, request);
  }
  return csvCache.get(path);
}

function sortFactorValues(values) {
  return [...values].sort((a, b) => {
    if (a === "BASE") return -1;
    if (b === "BASE") return 1;
    const numA = Number(a.replace(/^[A-Z]+/, ""));
    const numB = Number(b.replace(/^[A-Z]+/, ""));
    return numA - numB || a.localeCompare(b);
  });
}

let lookupIndexPromise = null;
function loadLookupIndex() {
  if (!lookupIndexPromise) {
    lookupIndexPromise = loadCsv(LOOKUP_FILE)
      .then((rows) => {
        const [header, ...body] = rows;
        const colIdx = {
          scenario: header.indexOf("Scenario"),
          variable: header.indexOf("Variable"),
          cns: header.indexOf("CNS"),
          tex: header.indexOf("TEX"),
          trd: header.indexOf("TRD"),
          ghg: header.indexOf("GHG"),
          bio: header.indexOf("BIO"),
          years: YEARS.map((year) => header.indexOf(year)),
        };

        const scenarioByCode = new Map();
        const seriesByVar = new Map();
        const boundsByVar = new Map();

        for (const row of body) {
          const scenario = row[colIdx.scenario];
          const variable = row[colIdx.variable];
          if (!scenarioByCode.has(scenario)) {
            scenarioByCode.set(scenario, {
              scenario,
              cns: row[colIdx.cns],
              tex: row[colIdx.tex],
              trd: row[colIdx.trd],
              ghg: row[colIdx.ghg],
              bio: row[colIdx.bio],
            });
          }

          const values = colIdx.years.map((i) => Number(row[i]));
          let varMap = seriesByVar.get(variable);
          if (!varMap) {
            varMap = new Map();
            seriesByVar.set(variable, varMap);
          }
          varMap.set(scenario, values);

          let bounds = boundsByVar.get(variable);
          if (!bounds) {
            bounds = { min: Infinity, max: -Infinity };
            boundsByVar.set(variable, bounds);
          }
          for (const val of values) {
            if (val < bounds.min) bounds.min = val;
            if (val > bounds.max) bounds.max = val;
          }
        }

        return {
          scenarios: [...scenarioByCode.values()],
          scenarioByCode,
          seriesByVar,
          boundsByVar,
        };
      })
      .catch((error) => {
        lookupIndexPromise = null;
        throw error;
      });
  }
  return lookupIndexPromise;
}

function resolveScenarioSelection(index, desired) {
  const cnsOptions = sortFactorValues(new Set(index.scenarios.map((s) => s.cns)));
  const cns = cnsOptions.includes(desired.cns) ? desired.cns : "BASE";

  const texMatches = index.scenarios.filter((s) => s.cns === cns);
  const texOptions = sortFactorValues(new Set(texMatches.map((s) => s.tex)));
  const tex = texOptions.includes(desired.tex)
    ? desired.tex
    : texOptions.includes("BASE")
      ? "BASE"
      : texOptions[0];

  const ghgMatches = texMatches.filter((s) => s.tex === tex);
  const ghgOptions = sortFactorValues(new Set(ghgMatches.map((s) => s.ghg)));
  const ghg = ghgOptions.includes(desired.ghg) ? desired.ghg : "BASE";

  const bioMatches = ghgMatches.filter((s) => s.ghg === ghg);
  const bioOptions = sortFactorValues(new Set(bioMatches.map((s) => s.bio)));
  const bio = bioOptions.includes(desired.bio) ? desired.bio : "BASE";

  const scenario = bioMatches.find((s) => s.bio === bio);

  return {
    cns,
    tex,
    ghg,
    bio,
    cnsOptions,
    texOptions,
    ghgOptions,
    bioOptions,
    scenario,
  };
}

const LEADING_NUMBER = /^\s*([+-]?\d+(?:\.\d+)?)/;
const PLAIN_NUMBER = /^[+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i;

function leadingNumber(value) {
  const match = LEADING_NUMBER.exec(value);
  return match ? Number(match[1]) : null;
}

function isNumericColumn(body, index) {
  const sample = body.slice(0, PAGE_SIZE);
  const cells = sample.map((row) => row[index]).filter((cell) => cell !== "");
  return (
    cells.length > 0 &&
    cells.filter((cell) => PLAIN_NUMBER.test(cell)).length / cells.length >= 0.6
  );
}

function compareCells(a, b) {
  const numberA = leadingNumber(a);
  const numberB = leadingNumber(b);
  if (numberA !== null && numberB !== null) {
    return numberA - numberB || a.localeCompare(b, undefined, { numeric: true });
  }
  if (numberA !== null) return -1;
  if (numberB !== null) return 1;
  return a.localeCompare(b, undefined, { numeric: true });
}

function compactNumber(value) {
  const num = Number(value);
  if (num === 0) return "0";
  const abs = Math.abs(num);
  if (abs >= 1000) {
    return num.toLocaleString("en-US", { maximumFractionDigits: 1 });
  }
  return String(Number(num.toPrecision(4)));
}

function formatInt(value) {
  return value.toLocaleString("en-US");
}

function formatBytes(bytes) {
  const mib = bytes / (1024 * 1024);
  return mib >= 1 ? `${mib.toFixed(2)} MiB` : `${(bytes / 1024).toFixed(1)} KiB`;
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function errorNotice(error) {
  return `<p class="notice notice--error" role="alert">Could not load the CSV file. ${escapeHtml(error.message)}</p>`;
}

function fileCategoryLabel(id) {
  return FILE_CATEGORIES.find((cat) => cat.id === id).label;
}

function themeLabel(id) {
  return VARIABLE_THEMES.find((theme) => theme.id === id).label;
}

// ---------------------------------------------------------------------------
// State and DOM
// ---------------------------------------------------------------------------

const list = document.querySelector("#file-list");
const panel = document.querySelector("#detail-panel");
const search = document.querySelector("#search");
const themeNav = document.querySelector("#theme-nav");
const collectionSwitch = document.querySelector("#collection-switch");
const sortGroup = document.querySelector("#sort-group");
const resultCount = document.querySelector("#result-count");

const SORTS = {
  files: [
    { value: "name", label: "Name A–Z" },
    { value: "rows", label: "Rows" },
  ],
  variables: [
    { value: "name", label: "Name A–Z" },
    { value: "theme", label: "Theme" },
    { value: "unit", label: "Unit" },
  ],
};

const state = {
  collection: "files",
  fileCategory: "all",
  theme: "all",
  query: "",
  scenario: { cns: "BASE", tex: "BASE", ghg: "BASE", bio: "BASE" },
  activeScenarioCode: "BASE",
  pendingScenario: null,
  sorts: { files: "name", variables: "name" },
  selected: { files: FILES[0].id, variables: VARIABLES[0].id },
};

let detailRequestId = 0;
let renderedDetailKey = null;
let renderedSortCollection = null;
let renderedNavCollection = null;

function matchesQuery(haystack) {
  const text = haystack.join(" ").toLowerCase();
  return state.query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => text.includes(token));
}

function visibleFiles() {
  const sort = state.sorts.files;
  return FILES.filter(
    (file) =>
      (state.fileCategory === "all" || file.category === state.fileCategory) &&
      matchesQuery([
        file.title,
        file.file,
        file.summary,
        file.description,
        file.coverage,
        ...file.columns,
        ...file.dimensions.flatMap((d) => [d.code, ...d.levels]),
        ...VARIABLES.map((v) => v.name),
      ]),
  ).sort((a, b) =>
    sort === "rows" ? b.rows - a.rows : a.title.localeCompare(b.title),
  );
}

function visibleVariables() {
  const sort = state.sorts.variables;
  const themeIndex = (variable) =>
    VARIABLE_THEMES.findIndex((theme) => theme.id === variable.theme);
  return VARIABLES.filter(
    (variable) =>
      (state.theme === "all" || variable.theme === state.theme) &&
      matchesQuery([
        variable.title,
        variable.name,
        variable.unit,
        variable.summary,
        themeLabel(variable.theme),
      ]),
  ).sort((a, b) => {
    if (sort === "theme") {
      return themeIndex(a) - themeIndex(b) || a.title.localeCompare(b.title);
    }
    if (sort === "unit") {
      return a.unit.localeCompare(b.unit) || a.title.localeCompare(b.title);
    }
    return a.title.localeCompare(b.title);
  });
}

function selectedVariable() {
  return VARIABLES.find((v) => v.id === state.selected.variables);
}

function detailKey() {
  return state.collection === "files"
    ? `files:${state.selected.files}`
    : `variables:${state.selected.variables}:${state.scenario.cns}:${state.scenario.tex}:${state.scenario.ghg}:${state.scenario.bio}`;
}

// ---------------------------------------------------------------------------
// Chrome: sidebar nav, sort pills
// ---------------------------------------------------------------------------

function navModel() {
  if (state.collection === "files") {
    return {
      eyebrow: "Dataset files",
      active: state.fileCategory,
      items: [
        { value: "all", label: "All files", icon: "▦", count: FILES.length },
        ...FILE_CATEGORIES.map((cat) => ({
          value: cat.id,
          label: cat.label,
          icon: cat.icon,
          count: FILES.filter((file) => file.category === cat.id).length,
        })),
      ],
    };
  }
  return {
    eyebrow: "Variable themes",
    active: state.theme,
    items: [
      { value: "all", label: "All variables", icon: "▦", count: VARIABLES.length },
      ...VARIABLE_THEMES.map((theme) => ({
        value: theme.id,
        label: theme.label,
        icon: theme.icon,
        count: VARIABLES.filter((variable) => variable.theme === theme.id).length,
      })),
    ],
  };
}

function renderChrome() {
  const nav = navModel();
  if (renderedNavCollection !== state.collection) {
    themeNav.innerHTML =
      `<p class="eyebrow">${escapeHtml(nav.eyebrow)}</p>` +
      nav.items
        .map(
          (item) =>
            `<button type="button" class="category" data-filter="${escapeHtml(item.value)}"><span><span class="nav-icon">${item.icon}</span>${escapeHtml(item.label)}</span><span>${pad2(item.count)}</span></button>`,
        )
        .join("");
    renderedNavCollection = state.collection;
  }
  for (const button of themeNav.querySelectorAll(".category")) {
    const active = button.dataset.filter === nav.active;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  }

  collectionSwitch.querySelector(`input[value="${state.collection}"]`).checked = true;
  search.placeholder =
    state.collection === "files"
      ? "Search files, columns or variables…"
      : "Search variables, units or themes…";

  if (renderedSortCollection !== state.collection) {
    sortGroup.innerHTML = `<legend>Sort</legend>${SORTS[state.collection]
      .map(
        ({ value, label }) =>
          `<label class="pill"><input type="radio" name="sort" value="${escapeHtml(value)}" /><span>${escapeHtml(label)}</span></label>`,
      )
      .join("")}`;
    renderedSortCollection = state.collection;
  }
  sortGroup.querySelector(`input[value="${state.sorts[state.collection]}"]`).checked = true;
}

// ---------------------------------------------------------------------------
// List
// ---------------------------------------------------------------------------

function fileCard(file, selected) {
  return `
    <div class="dataset ${selected ? "selected" : ""}">
      <button class="dataset-select" data-key="${escapeHtml(file.id)}" aria-pressed="${selected}" aria-controls="detail-panel">
        <span class="file-icon" aria-hidden="true">.csv</span>
        <span class="file-copy">
          <span class="file-title">${escapeHtml(file.title)}</span>
          <span class="file-description">${escapeHtml(file.summary)}</span>
          <span class="file-tags"><span>${escapeHtml(fileCategoryLabel(file.category))}</span><span>${formatInt(file.rows)} rows</span><span>${file.cols} cols</span><span>${formatBytes(file.bytes)}</span></span>
        </span>
      </button>
      <a class="row-download" href="${escapeHtml(fileUrl(file.path))}" aria-label="Download ${escapeHtml(file.file)}" title="Download CSV">↓</a>
    </div>`;
}

function variableCard(variable, selected) {
  return `
    <div class="dataset ${selected ? "selected" : ""}">
      <button class="dataset-select" data-key="${escapeHtml(variable.id)}" aria-pressed="${selected}" aria-controls="detail-panel">
        <span class="file-icon" aria-hidden="true">var</span>
        <span class="file-copy">
          <span class="file-title">${escapeHtml(variable.title)}</span>
          <span class="file-description">${escapeHtml(variable.summary)}</span>
          <span class="file-tags"><span>${escapeHtml(themeLabel(variable.theme))}</span><span>${escapeHtml(variable.unit)}</span><span>536 scenarios</span></span>
        </span>
      </button>
      <a class="row-download" href="${escapeHtml(fileUrl(LOOKUP_FILE))}" aria-label="Download ${escapeHtml(LOOKUP_FILE)}" title="Download ${escapeHtml(LOOKUP_FILE)}">↓</a>
    </div>`;
}

function emptyState() {
  return '<div class="empty"><h2>No items found</h2><p>Try another search or category.</p><button type="button" id="reset">Clear filters</button></div>';
}

function render() {
  renderChrome();
  const isVars = state.collection === "variables";
  const items = isVars ? visibleVariables() : visibleFiles();
  const total = isVars ? VARIABLES.length : FILES.length;
  resultCount.textContent = `${items.length} of ${total} ${isVars ? "variables" : "files"}`;

  if (!items.length) {
    list.innerHTML = emptyState();
    panel.hidden = true;
    renderedDetailKey = null;
    detailRequestId++;
    return;
  }

  panel.hidden = false;
  if (!items.some((item) => item.id === state.selected[state.collection])) {
    state.selected[state.collection] = items[0].id;
  }
  const selectedId = state.selected[state.collection];
  const card = isVars ? variableCard : fileCard;
  list.innerHTML = items.map((item) => card(item, item.id === selectedId)).join("");

  if (detailKey() !== renderedDetailKey) {
    renderedDetailKey = detailKey();
    renderDetail();
  }
  syncHash();
}

// ---------------------------------------------------------------------------
// Detail panel
// ---------------------------------------------------------------------------

function previewButton(label, path, title, initialVariable = "") {
  return `<button type="button" class="link-btn" data-modal-path="${escapeHtml(path)}" data-modal-title="${escapeHtml(title)}" data-modal-var="${escapeHtml(initialVariable)}">${escapeHtml(label)} <span aria-hidden="true">⤢</span></button>`;
}

function acceleratorFolderLink(path, label = "View in Accelerator") {
  return `<a href="${escapeHtml(acceleratorFolderUrl(path))}" target="_blank" rel="noopener">${escapeHtml(label)} ↗</a>`;
}

function linkRow(...links) {
  return `<div class="detail-link-row">${links.join('<span aria-hidden="true">·</span>')}</div>`;
}

function detailsBlock(summary, content, attributes = "") {
  return `<details class="detail-extra" ${attributes}><summary>${escapeHtml(summary)}</summary>${content}</details>`;
}

function citationBlock() {
  return detailsBlock(
    "Citation",
    `<p>${escapeHtml(CITATION)}</p><button type="button" class="link-btn" data-copy-citation>Copy citation</button>`,
  );
}

function metadataList(items) {
  return `<dl class="metadata">${items.map(([term, value]) => `<div><dt>${escapeHtml(term)}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
}

function renderDetail() {
  if (state.collection === "files") {
    renderFileDetail(FILES.find((file) => file.id === state.selected.files));
  } else {
    renderVariableDetail(selectedVariable());
  }
}

function renderFileDetail(file) {
  detailRequestId++;
  const dimensionsHtml = `<div class="dim-grid">${file.dimensions
    .map(
      (dim) => `
      <div class="dim-item">
        <div class="dim-head"><strong>${escapeHtml(dim.code)}</strong><span>${dim.levels.length} level${dim.levels.length === 1 ? "" : "s"}</span></div>
        <div class="dim-levels">${escapeHtml(dim.levels.join(", "))}</div>
      </div>`,
    )
    .join("")}</div>`;

  panel.innerHTML = `
    <div class="detail-top">
      <div class="detail-label"><span>${escapeHtml(fileCategoryLabel(file.category))} · EU27</span><span class="format">CSV</span></div>
      <h3>${escapeHtml(file.title)}</h3>
      <code class="filename">${escapeHtml(file.path)}</code>
      <p class="detail-description">${escapeHtml(file.description)}</p>
    </div>
    <div class="detail-body">
      ${metadataList([
        ["Dimensions", `${formatInt(file.rows)} rows × ${file.cols} cols`],
        ["File size", `${formatInt(file.bytes)} bytes (${formatBytes(file.bytes)})`],
        ["Coverage", escapeHtml(file.coverage)],
        ["Time steps", escapeHtml(file.timeSteps)],
        ["Scenarios", `${formatInt(file.scenariosCount)} combinations`],
        ["Variables", `${file.variablesCount} indicators`],
      ])}
      ${detailsBlock(`Columns (${file.cols})`, `<p><code>${escapeHtml(file.columns.join(", "))}</code></p>`)}
      ${detailsBlock(`Scenario dimensions (${file.dimensions.length})`, dimensionsHtml)}
      ${detailsBlock("Definitions & notes", file.notes.map((note) => `<p>${escapeHtml(note)}</p>`).join(""))}
      ${citationBlock()}
      <div class="detail-actions">
        <a class="download-button" href="${escapeHtml(fileUrl(file.path))}" aria-label="Download ${escapeHtml(file.file)}">Download CSV <span aria-hidden="true">↓</span></a>
      </div>
      ${linkRow(
        previewButton("Preview table", file.path, file.title),
        `<button type="button" class="link-btn" data-browse-vars>Browse ${file.variablesCount} variables <span aria-hidden="true">↘</span></button>`,
        acceleratorFolderLink(file.path, "View in Accelerator"),
      )}
    </div>`;
}

function optionsHtml(options, selectedValue) {
  return options
    .map(
      (value) =>
        `<option value="${escapeHtml(value)}" ${value === selectedValue ? "selected" : ""}>${escapeHtml(value)}</option>`,
    )
    .join("");
}

function renderVariableDetail(variable) {
  const requestId = ++detailRequestId;
  panel.innerHTML = `
    <div class="detail-top">
      <div class="detail-label"><span>Variable · ${escapeHtml(themeLabel(variable.theme))}</span><span class="format">${escapeHtml(variable.unit)}</span></div>
      <h3>${escapeHtml(variable.title)}</h3>
      <code class="filename">${escapeHtml(variable.name)}</code>
      <p class="detail-description">${escapeHtml(variable.summary)}</p>
    </div>
    <div class="detail-body">
      ${metadataList([
        ["Unit", escapeHtml(variable.unit)],
        ["Theme", escapeHtml(themeLabel(variable.theme))],
        ["Coverage", "EU27 · Forest sector total"],
        ["Range (2020–2100)", '<span id="var-range">Loading…</span>'],
      ])}
      <section class="scenario-section" aria-label="Scenario lookup">
        <div class="scenario-header">
          <code class="scenario-code" id="scenario-code">${escapeHtml(state.activeScenarioCode)}</code>
          <button type="button" class="link-btn" id="reset-scenario" hidden>Reset to BASE</button>
        </div>
        <div class="set-picker" id="scenario-pickers">
          <label>CNS<select id="pick-cns">${optionsHtml(["BASE"], "BASE")}</select></label>
          <label>TEX<select id="pick-tex">${optionsHtml(["BASE"], "BASE")}</select></label>
          <label>GHG<select id="pick-ghg">${optionsHtml(["BASE"], "BASE")}</select></label>
          <label>BIO<select id="pick-bio">${optionsHtml(["BASE"], "BASE")}</select></label>
        </div>
        <p class="scenario-note">TRD = BASE across all 536 scenarios.</p>
        <div id="series-preview"><p class="notice">Loading magnet_lookup.csv…</p></div>
      </section>
      ${variable.note ? detailsBlock("Unit note", `<p>${escapeHtml(variable.note)}</p>`) : ""}
      ${citationBlock()}
      <div class="detail-actions">
        <a class="download-button" href="${escapeHtml(fileUrl(LOOKUP_FILE))}" aria-label="Download ${escapeHtml(LOOKUP_FILE)}">Download ${escapeHtml(LOOKUP_FILE)} <span aria-hidden="true">↓</span></a>
      </div>
      ${linkRow(
        previewButton("Preview all 536 scenarios", LOOKUP_FILE, `${variable.title} · all 536 scenarios`, variable.name),
        acceleratorFolderLink(LOOKUP_FILE, "View in Accelerator"),
      )}
    </div>`;

  populateVariableLookup(variable, requestId);
}

function formatDeltaCell(value, base) {
  if (base === 0) return '<td class="num">—</td>';
  const pct = ((value - base) / Math.abs(base)) * 100;
  const cls = pct > 0.05 ? "delta-pos" : pct < -0.05 ? "delta-neg" : "";
  const sign = pct > 0 ? "+" : "";
  return `<td class="num ${cls}">${sign}${pct.toFixed(1)}%</td>`;
}

function renderSeriesTable(series, baseSeries, scenarioCode) {
  const valueRow = (label, values) =>
    `<tr><th>${escapeHtml(label)}</th>${values
      .map((v) => `<td class="num" title="${escapeHtml(String(v))}">${escapeHtml(compactNumber(v))}</td>`)
      .join("")}</tr>`;

  const rows = [valueRow(scenarioCode, series)];
  if (scenarioCode !== "BASE") {
    rows.push(valueRow("BASE", baseSeries));
    rows.push(
      `<tr><th>Δ vs BASE</th>${series.map((v, i) => formatDeltaCell(v, baseSeries[i])).join("")}</tr>`,
    );
  }

  return `<div class="preview-table-wrap" tabindex="0"><table class="preview-table">
    <thead><tr><th scope="col">Series</th>${YEARS.map((y) => `<th scope="col" class="num">${y}</th>`).join("")}</tr></thead>
    <tbody>${rows.join("")}</tbody>
  </table></div>`;
}

async function populateVariableLookup(variable, requestId) {
  let index;
  try {
    index = await loadLookupIndex();
  } catch (error) {
    if (requestId !== detailRequestId) return;
    panel.querySelector("#var-range").textContent = "Unavailable";
    panel.querySelector("#series-preview").innerHTML = errorNotice(error);
    return;
  }
  if (requestId !== detailRequestId) return;

  if (state.pendingScenario) {
    const matched = index.scenarioByCode.get(state.pendingScenario);
    if (matched) {
      state.scenario = {
        cns: matched.cns,
        tex: matched.tex,
        ghg: matched.ghg,
        bio: matched.bio,
      };
    }
    state.pendingScenario = null;
  }

  const resolved = resolveScenarioSelection(index, state.scenario);
  state.scenario = {
    cns: resolved.cns,
    tex: resolved.tex,
    ghg: resolved.ghg,
    bio: resolved.bio,
  };
  state.activeScenarioCode = resolved.scenario.scenario;
  renderedDetailKey = detailKey();

  const bounds = index.boundsByVar.get(variable.name);
  panel.querySelector("#var-range").textContent =
    `${compactNumber(bounds.min)} to ${compactNumber(bounds.max)}`;

  panel.querySelector("#pick-cns").innerHTML = optionsHtml(resolved.cnsOptions, resolved.cns);
  panel.querySelector("#pick-tex").innerHTML = optionsHtml(resolved.texOptions, resolved.tex);
  panel.querySelector("#pick-ghg").innerHTML = optionsHtml(resolved.ghgOptions, resolved.ghg);
  panel.querySelector("#pick-bio").innerHTML = optionsHtml(resolved.bioOptions, resolved.bio);
  panel.querySelector("#scenario-code").textContent = resolved.scenario.scenario;
  panel.querySelector("#reset-scenario").hidden = resolved.scenario.scenario === "BASE";

  const varSeries = index.seriesByVar.get(variable.name);
  const selectedSeries = varSeries.get(resolved.scenario.scenario);
  const baseSeries = varSeries.get("BASE");
  panel.querySelector("#series-preview").innerHTML = renderSeriesTable(
    selectedSeries,
    baseSeries,
    resolved.scenario.scenario,
  );
  syncHash();
}

// ---------------------------------------------------------------------------
// Modal: paginated, filterable CSV preview
// ---------------------------------------------------------------------------

const modal = document.querySelector("#table-modal");
const modalSearch = document.querySelector("#modal-search");
const modalVarFilter = document.querySelector("#modal-var-filter");
const modalWrap = document.querySelector("#modal-table-wrap");
const modalCount = document.querySelector("#modal-count");
const modalFooter = document.querySelector("#modal-footer");
const modalPageInfo = document.querySelector("#modal-page-info");
const modalPrev = document.querySelector("#modal-prev");
const modalNext = document.querySelector("#modal-next");

const modalState = {
  header: [],
  body: [],
  numeric: [],
  varCol: -1,
  varFilter: "",
  sortCol: -1,
  sortDir: 1,
  query: "",
  page: 1,
  filteredRows: [],
};
let modalRequestId = 0;

async function openModal(path, title, initialVariable = "") {
  const requestId = ++modalRequestId;
  modalSearch.value = "";
  modalVarFilter.hidden = true;
  modalVarFilter.innerHTML = "";
  modalFooter.hidden = true;
  document.querySelector("#modal-title").textContent = title;
  document.querySelector("#modal-path").textContent = path;
  document.querySelector("#modal-dims").textContent = "Loading…";
  document.querySelector("#modal-download").setAttribute("href", fileUrl(path));
  modalCount.textContent = "";
  modalWrap.innerHTML = '<p class="notice">Loading CSV…</p>';
  if (!modal.open) modal.showModal();
  modalWrap.scrollTop = 0;

  let rows;
  try {
    rows = await loadCsv(path);
  } catch (error) {
    if (requestId !== modalRequestId) return;
    document.querySelector("#modal-dims").textContent = "";
    modalWrap.innerHTML = errorNotice(error);
    return;
  }
  if (requestId !== modalRequestId) return;

  const [header, ...body] = rows;
  const varCol = header.indexOf("Variable");
  if (varCol !== -1) {
    const vars = [...new Set(body.map((row) => row[varCol]))].sort((a, b) => a.localeCompare(b));
    modalVarFilter.innerHTML =
      `<option value="">All variables (${vars.length})</option>` +
      vars.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
    modalVarFilter.value = vars.includes(initialVariable) ? initialVariable : "";
    modalVarFilter.hidden = false;
  }

  Object.assign(modalState, {
    header,
    body,
    numeric: header.map((_, index) => isNumericColumn(body, index)),
    varCol,
    varFilter: varCol !== -1 ? modalVarFilter.value : "",
    sortCol: -1,
    sortDir: 1,
    query: "",
    page: 1,
  });
  document.querySelector("#modal-dims").textContent = `${formatInt(body.length)} rows × ${header.length} cols`;
  recomputeModalRows();
  renderModalTable();
}

function recomputeModalRows() {
  const { body, varCol, varFilter, query, sortCol, sortDir } = modalState;
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let rows = body;
  if (varCol !== -1 && varFilter) {
    rows = rows.filter((row) => row[varCol] === varFilter);
  }
  if (tokens.length) {
    rows = rows.filter((row) => {
      const joined = row.join(" ").toLowerCase();
      return tokens.every((token) => joined.includes(token));
    });
  }
  if (sortCol !== -1) {
    rows = [...rows].sort((a, b) => {
      if (a[sortCol] === "" || b[sortCol] === "") return (a[sortCol] === "") - (b[sortCol] === "");
      return sortDir * compareCells(a[sortCol], b[sortCol]);
    });
  }
  modalState.filteredRows = rows;
  modalState.page = 1;
}

function renderModalTable() {
  const { header, body, numeric, sortCol, sortDir, filteredRows, page } = modalState;
  const total = filteredRows.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  modalState.page = safePage;

  const start = (safePage - 1) * PAGE_SIZE;
  const pageRows = filteredRows.slice(start, start + PAGE_SIZE);

  modalCount.textContent = `${formatInt(total)} of ${formatInt(body.length)} rows`;

  if (total === 0) {
    modalFooter.hidden = true;
    modalWrap.innerHTML = '<p class="notice">No rows match the active filters.</p>';
    return;
  }

  modalFooter.hidden = false;
  modalPageInfo.textContent = `Showing ${formatInt(start + 1)}–${formatInt(start + pageRows.length)} of ${formatInt(total)} rows · Page ${formatInt(safePage)} / ${formatInt(totalPages)}`;
  modalPrev.disabled = safePage <= 1;
  modalNext.disabled = safePage >= totalPages;

  modalWrap.innerHTML = `<table class="data-table">
    <thead><tr>${header
      .map((name, index) => {
        const sorted = index === sortCol;
        const ariaSort = sorted ? (sortDir === 1 ? "ascending" : "descending") : "none";
        return `<th scope="col" class="${numeric[index] ? "num" : ""}" aria-sort="${ariaSort}"><button type="button" class="th-sort" data-col="${index}">${escapeHtml(name)}<span class="sort-ind" aria-hidden="true">${sorted ? (sortDir === 1 ? "▲" : "▼") : "↕"}</span></button></th>`;
      })
      .join("")}</tr></thead>
    <tbody>${pageRows
      .map(
        (row) =>
          `<tr>${row.map((cell, index) => `<td class="${numeric[index] ? "num" : ""}">${escapeHtml(cell)}</td>`).join("")}</tr>`,
      )
      .join("")}</tbody></table>`;
}

let modalSearchTimer = null;
modalSearch.addEventListener("input", () => {
  clearTimeout(modalSearchTimer);
  modalSearchTimer = setTimeout(() => {
    modalState.query = modalSearch.value;
    recomputeModalRows();
    renderModalTable();
    modalWrap.scrollTop = 0;
  }, 120);
});

modalVarFilter.addEventListener("change", () => {
  modalState.varFilter = modalVarFilter.value;
  recomputeModalRows();
  renderModalTable();
  modalWrap.scrollTop = 0;
});

modalPrev.addEventListener("click", () => {
  if (modalState.page > 1) {
    modalState.page--;
    renderModalTable();
    modalWrap.scrollTop = 0;
  }
});

modalNext.addEventListener("click", () => {
  const totalPages = Math.ceil(modalState.filteredRows.length / PAGE_SIZE);
  if (modalState.page < totalPages) {
    modalState.page++;
    renderModalTable();
    modalWrap.scrollTop = 0;
  }
});

modalWrap.addEventListener("click", (event) => {
  const button = event.target.closest("[data-col]");
  if (!button) return;
  const column = Number(button.dataset.col);
  modalState.sortDir = modalState.sortCol === column ? -modalState.sortDir : 1;
  modalState.sortCol = column;
  recomputeModalRows();
  renderModalTable();
  modalWrap.querySelector(`[data-col="${column}"]`).focus();
});

document.querySelector("#modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

// ---------------------------------------------------------------------------
// Hash deep links: #file=<file> and #var=<variable-id>[&scenario=<Scenario>]
// ---------------------------------------------------------------------------

function resetFilters() {
  Object.assign(state, { fileCategory: "all", theme: "all", query: "" });
  search.value = "";
}

function applyHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  const file = params.get("file");
  const varId = params.get("var");
  const scenario = params.get("scenario");

  if (FILES.some((item) => item.id === file)) {
    resetFilters();
    state.collection = "files";
    state.selected.files = file;
  } else if (VARIABLES.some((item) => item.id === varId)) {
    resetFilters();
    state.collection = "variables";
    state.selected.variables = varId;
    if (scenario && scenario !== "BASE") {
      state.pendingScenario = scenario;
    } else if (scenario === "BASE") {
      state.scenario = { cns: "BASE", tex: "BASE", ghg: "BASE", bio: "BASE" };
      state.activeScenarioCode = "BASE";
    }
  }
}

function syncHash() {
  let hash;
  if (state.collection === "files") {
    hash = `#file=${state.selected.files}`;
  } else {
    hash = `#var=${state.selected.variables}`;
    const scen = state.pendingScenario || state.activeScenarioCode;
    if (scen && scen !== "BASE") {
      hash += `&scenario=${encodeURIComponent(scen)}`;
    }
  }
  if (location.hash !== hash) history.replaceState(null, "", hash);
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

async function copyCitation(button) {
  try {
    await navigator.clipboard.writeText(CITATION);
    button.textContent = "Copied ✓";
  } catch {
    button.textContent = "Copy failed";
  }
  setTimeout(() => {
    button.textContent = "Copy citation";
  }, 1800);
}

panel.addEventListener("click", (event) => {
  const preview = event.target.closest("[data-modal-path]");
  if (preview) {
    openModal(
      preview.dataset.modalPath,
      preview.dataset.modalTitle,
      preview.dataset.modalVar,
    );
    return;
  }
  if (event.target.closest("[data-browse-vars]")) {
    resetFilters();
    state.collection = "variables";
    render();
    return;
  }
  if (event.target.closest("#reset-scenario")) {
    state.scenario = { cns: "BASE", tex: "BASE", ghg: "BASE", bio: "BASE" };
    state.activeScenarioCode = "BASE";
    renderedDetailKey = detailKey();
    populateVariableLookup(selectedVariable(), ++detailRequestId);
    return;
  }
  const copy = event.target.closest("[data-copy-citation]");
  if (copy) copyCitation(copy);
});

panel.addEventListener("change", (event) => {
  if (!event.target.matches("#scenario-pickers select")) return;
  state.scenario = {
    cns: panel.querySelector("#pick-cns").value,
    tex: panel.querySelector("#pick-tex").value,
    ghg: panel.querySelector("#pick-ghg").value,
    bio: panel.querySelector("#pick-bio").value,
  };
  renderedDetailKey = detailKey();
  populateVariableLookup(selectedVariable(), ++detailRequestId);
});

themeNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state[state.collection === "files" ? "fileCategory" : "theme"] = button.dataset.filter;
  render();
});

collectionSwitch.addEventListener("change", (event) => {
  state.collection = event.target.value;
  render();
});

sortGroup.addEventListener("change", (event) => {
  state.sorts[state.collection] = event.target.value;
  render();
});

search.addEventListener("input", () => {
  state.query = search.value;
  render();
});

list.addEventListener("click", (event) => {
  if (event.target.closest("#reset")) {
    resetFilters();
    render();
    search.focus();
    return;
  }
  const button = event.target.closest("[data-key]");
  if (!button) return;
  state.selected[state.collection] = button.dataset.key;
  for (const item of list.querySelectorAll(".dataset-select")) {
    const selected = item.dataset.key === button.dataset.key;
    item.setAttribute("aria-pressed", selected);
    item.closest(".dataset").classList.toggle("selected", selected);
  }
  renderedDetailKey = detailKey();
  renderDetail();
  syncHash();
  if (window.matchMedia("(max-width: 900px)").matches) {
    panel.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }
});

window.addEventListener("hashchange", () => {
  applyHash();
  render();
});

// ---------------------------------------------------------------------------
// Startup
// ---------------------------------------------------------------------------

applyHash();
render();

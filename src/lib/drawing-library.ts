export const drawingCategories = [
  { id: "all", label: "All" },
  { id: "full", label: "Full set" },
  { id: "architectural", label: "Architectural" },
  { id: "structural", label: "Structural" },
  { id: "services", label: "Mechanical & electrical" },
  { id: "civil", label: "Civil & drainage" },
  { id: "briefs", label: "Brief templates" },
] as const;

export type DrawingCategory = Exclude<(typeof drawingCategories)[number]["id"], "all">;

export type DrawingItem = {
  slug: string;
  category: DrawingCategory;
  title: string;
  meta: string;
  summary: string;
  description: string;
  includes: string[];
  /** Sheet previews. Empty for brief templates. */
  sheets: { label: string; src: string }[];
  /** Questions on a fill-in brief. */
  fields?: string[];
  file: string;
  format: "PDF" | "HTML";
};

const dir = "/templates/drawings";

function planItem(
  slug: string,
  category: DrawingCategory,
  item: Pick<DrawingItem, "title" | "meta" | "summary" | "description" | "includes">,
  labels: string[] = [item.title],
): DrawingItem {
  return {
    slug,
    category,
    ...item,
    sheets: labels.map((label, i) => ({
      label,
      src: `${dir}/${labels.length > 1 ? `${slug}-${i + 1}` : slug}.svg`,
    })),
    file: `${dir}/${slug}.pdf`,
    format: "PDF",
  };
}

function briefItem(
  slug: string,
  item: Pick<DrawingItem, "title" | "summary" | "description" | "fields">,
): DrawingItem {
  return {
    slug,
    category: "briefs",
    meta: "Fill-in form",
    includes: [],
    sheets: [],
    ...item,
    file: `${dir}/${slug}.html`,
    format: "HTML",
  };
}

export const drawingLibrary: DrawingItem[] = [
  planItem(
    "full-plan",
    "full",
    {
      title: "Full house plan set",
      meta: "115 m² bungalow",
      summary: "Floor plan, elevation, section, site plan and foundation layout for one bungalow.",
      description:
        "A complete starter set for a three-bedroom bungalow. Each sheet shows the same house from a different side, so you can see how the rooms, the outside look, the plot and the foundation fit together.",
      includes: [
        "Ground floor plan with room sizes and furniture",
        "Front elevation and a section through the roof and walls",
        "Site plan on a 15 × 30 m plot with parking and septic tank",
        "Foundation layout on the same grid",
      ],
    },
    ["Floor plan", "Elevation & section", "Site plan", "Foundation"],
  ),
  planItem("foundation-plan", "structural", {
    title: "Structural foundation plan",
    meta: "Grid A–D · 1–4",
    summary: "Setting-out grid, pad footings, strip footings and ground slab panels.",
    description:
      "This is the sheet the site team uses to dig. Grid lines fix every position, pad footings sit under the columns, and strip footings run under the walls. A detail beside the plan shows how the column steel starts inside the pad.",
    includes: [
      "Setting-out grid with dimensions",
      "F1 pad footings and SF1 strip footings",
      "Numbered ground slab panels",
      "Pad footing detail and element schedule",
    ],
  }),
  planItem("bungalow-plan", "architectural", {
    title: "Three-bedroom bungalow",
    meta: "115 m² · 1 floor",
    summary: "A family layout with a master en-suite and an open lounge and dining area.",
    description:
      "The bedrooms sit along one corridor, away from the lounge. The two bathrooms share a wall, which keeps the plumbing short, and the kitchen has its own back door to the yard.",
    includes: ["Master bedroom with en-suite", "Shared family bathroom", "Open lounge and dining", "Kitchen with back door"],
  }),
  planItem("frame-plan", "structural", {
    title: "Beam, column and slab layout",
    meta: "Maisonette · 1st floor",
    summary: "The concrete frame that holds up the first floor of a maisonette.",
    description:
      "Columns carry the weight down to the foundation, beams hold the slab edges, and the arrows show which way each slab panel spans. The stair opening is marked so it is formed before the concrete is poured.",
    includes: ["Column positions on the grid", "Edge, inner and cross beams", "Slab panels with span direction", "Stair opening and member schedule"],
  }),
  planItem("maisonette-plan", "architectural", {
    title: "Four-bedroom maisonette",
    meta: "180 m² · 2 floors",
    summary: "Both floors and the front view of a two-storey home on a 90 m² footprint.",
    description:
      "Living, dining and cooking stay downstairs, with a guest WC off the hall. All four bedrooms are upstairs around a central landing, which suits a narrower plot.",
    includes: ["Ground floor plan", "First floor plan", "Front elevation", "Central staircase"],
  }),
  planItem("rebar-details", "structural", {
    title: "Reinforcement details",
    meta: "Footing · column · beam",
    summary: "Close-up views of how steel bars and links sit inside concrete.",
    description:
      "Detail sheets tell the steel fixer how bars are arranged before the pour. This sample covers a pad footing with starter bars, a column cross-section and a beam with closer links near its supports.",
    includes: ["Pad footing with starter bars", "Column cross-section", "Beam reinforcement elevation", "Labelled bars, links and blinding"],
  }),
  planItem("rental-plan", "architectural", {
    title: "Bedsitter rental block",
    meta: "3 units · 32 m² each",
    summary: "Repeatable rental units, each with its own entrance, bath and kitchenette.",
    description:
      "A simple module for landlords. Each bedsitter opens onto a shared covered walkway, and you can repeat the unit along the plot to match the land you have.",
    includes: ["Three identical units", "Private bath and kitchenette", "Shared covered walkway", "Unit area schedule"],
  }),
  planItem("commercial-plan", "architectural", {
    title: "Shops and office block",
    meta: "112 m² · 3 units",
    summary: "Two roadside shops and an office behind a covered veranda.",
    description:
      "A single-storey commercial block with glazed fronts facing the road. Every unit has storage and a WC at the back, so each can be let on its own.",
    includes: ["Two shops with stores", "One office with records room", "WC in every unit", "Covered front veranda"],
  }),
  planItem("plumbing-plan", "services", {
    title: "Plumbing and drainage layout",
    meta: "Bungalow · water & waste",
    summary: "Cold and hot water routes, waste drains and inspection chambers.",
    description:
      "Drawn over the bungalow floor plan, this sheet traces water from the storage tank to every tap and follows waste out to the septic tank or sewer. Inspection chambers sit at each turn so blockages can be cleared.",
    includes: ["Cold and hot water supply", "Storage tank and water heater", "Waste and soil drains", "Inspection chambers"],
  }),
  planItem("electrical-plan", "services", {
    title: "Lighting and power layout",
    meta: "Bungalow · electrical",
    summary: "Lights, switches, sockets and the distribution board in every room.",
    description:
      "Shows where each light, switch and socket goes before the walls are chased. Dashed lines link switches to their lights, and a separate circuit feeds the sockets from the distribution board.",
    includes: ["Ceiling lights and switches", "Twin socket positions", "Distribution board location", "Separate lighting and power circuits"],
  }),
  planItem("hvac-plan", "services", {
    title: "Ventilation layout",
    meta: "Commercial · mechanical",
    summary: "Ducted air supply and extract fans for a row of shops.",
    description:
      "A mechanical sheet for the commercial block. One air handling unit feeds a main duct with diffusers in each unit, and extract fans pull stale air out of the washrooms.",
    includes: ["Air handling unit position", "Main and branch ducts", "Supply diffusers", "Washroom extract fans"],
  }),
  planItem("site-drainage-plan", "civil", {
    title: "Site drainage plan",
    meta: "15 × 30 m plot",
    summary: "Septic tank, soak pit, stormwater channel and water supply across the compound.",
    description:
      "Maps where water goes once it leaves the house. Foul drains fall towards a septic tank and soak pit, while a separate channel takes rainwater to the road drain.",
    includes: ["Foul drain with falls and chambers", "Septic tank and soak pit", "Stormwater channel", "Septic tank section"],
  }),
  briefItem("architectural-brief", {
    title: "Architectural drawing brief",
    summary: "Rooms, plot notes, preferred finishes and the sheets you need.",
    description: "Fill in what you know about the building you want. Blank answers are fine.",
    fields: ["Project name", "Plot location and size", "Rooms you need", "Number of floors and preferred style", "Sheets required (plans, elevations, site plan)", "Budget and timeline"],
  }),
  briefItem("structural-brief", {
    title: "Structural drawing brief",
    summary: "Storeys, loads you already know, soil notes and foundation questions.",
    description: "Use this when you need foundation, slab, beam, column or roof framing drawings.",
    fields: ["Project name", "Number of storeys", "What you know about the soil or existing foundation", "Loads or uses (house, shop, water tank, roof type)", "Do you have architectural plans?"],
  }),
  briefItem("mep-brief", {
    title: "Mechanical and electrical brief",
    summary: "Water, drainage, power points, lighting and plant you want shown.",
    description: "List the services the building needs so we can draw them against the floor plan.",
    fields: ["Project name", "Water source and storage", "Sewer or septic tank", "Power supply, backup or solar", "Equipment (pumps, heaters, air conditioning)"],
  }),
  briefItem("as-built-checklist", {
    title: "As-built drawing checklist",
    summary: "What to photograph and measure before we update the issued drawings.",
    description: "Gather these before we update drawings for an existing building.",
    fields: ["Building name and location", "Changes made since the original drawings", "Photos taken of each side and room", "Measurements you already have", "Who needs the updated drawings"],
  }),
];

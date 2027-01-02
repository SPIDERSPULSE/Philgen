export const drawingTypes = [
  {
    title: "Architectural drawings",
    body: "Floor plans, elevations, sections and site layout so the rooms, openings and setbacks are clear before anyone prices the work.",
  },
  {
    title: "Structural drawings",
    body: "Foundation, slab, beam, column and roof framing details sized for the loads on your plot, ready for the engineer and the fundi.",
  },
  {
    title: "Mechanical drawings",
    body: "Water, drainage, ventilation and plant layouts that show where pipes, tanks and equipment sit, not just a list of fittings.",
  },
  {
    title: "Electrical drawings",
    body: "Power, lighting, distribution boards and cable routes marked against the architectural plan so the electrician is not guessing on site.",
  },
  {
    title: "Civil and drainage layouts",
    body: "Compound levels, stormwater paths, septic or sewer connections, and access so rain does not undo the build.",
  },
  {
    title: "As-built and revision packs",
    body: "Updated drawings after changes on site, so the owner, the county file and the next contractor are looking at the same building.",
  },
] as const;

export const drawingPacks = [
  {
    name: "Starter drawing pack",
    price: "From KSh 5,000",
    body: "A simple plan or a marked-up sketch set for a small room, boundary, or single-service layout. Useful when you need a clear drawing this week.",
  },
  {
    name: "Residential drawing set",
    price: "Quoted after we see the brief",
    body: "Architectural sheets plus the structural or services drawings the approval or the contractor asked for. We list every sheet before work starts.",
  },
  {
    name: "Coordinated project set",
    price: "Quoted by scope",
    body: "Architectural, structural, mechanical and electrical drawings checked against each other, with a named Philgen contact until the set is issued.",
  },
] as const;

export const drawingFaqs = [
  {
    q: "What is the lowest price for drawings?",
    a: "Starter drawing packs begin at KSh 5,000. The figure covers a simple, clearly scoped sheet set. Larger homes, commercial floors and coordinated structural or MEP sets are quoted after we read the brief.",
  },
  {
    q: "Do you only draw houses?",
    a: "No. We draw houses, extensions, shops, offices, compound works and service layouts. If a county office, bank or contractor has asked for a specific sheet, tell us and we will say whether it belongs in the pack.",
  },
  {
    q: "Can you work from a sketch or an old plan?",
    a: "Yes. A hand sketch, a phone photo of a marked-up plan, or an old PDF is enough to start. We will tell you what is missing before we price the full set.",
  },
  {
    q: "Are the templates free?",
    a: "Yes. Open any sample plan or brief to preview it, then use the download icon if you want a copy. Fill in what you know on a brief and send it with your enquiry. Blank fields are fine.",
  },
  {
    q: "Can I build straight from a sample plan?",
    a: "The samples show the kind of drawings we produce. Before you build, we adapt the layout to your plot and county rules, and an engineer designs the foundation and structure for your soil.",
  },
  {
    q: "Will these drawings get county approval on their own?",
    a: "Approval depends on the plot, the county file and the professionals who must sign. We prepare the drawings and tell you plainly what else the file still needs.",
  },
] as const;

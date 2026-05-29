export const frcpTopics = [
  {
    id: "IND 01",
    title: "Opencast Mine",
    description:
      "Surface mine induction covering site access, traffic management, blast exclusion zones, berm and bench safety, equipment interaction, dust and noise exposure, and the critical controls every worker must know before entering an opencast environment.",
    icon: "Mountain",
    image: "Opencast_Mine.jpg",
    cost: 146395,
    clients: ["Anglo", "S32 Wolwekraans & Klipspruit", "Assmang"],
  },
  {
    id: "IND 01B",
    title: "Underground Mine",
    description:
      "Underground mine induction covering shaft entry procedures, stope and development hazards, blast protocols, rock fall risks, irrespirable atmosphere awareness, emergency evacuation routes, and the critical controls required before entering any underground environment.",
    icon: "Pickaxe",
    image: "Underground_Mine.jpg",
    cost: 146395,
    clients: ["S32 Khutala", "Northam", "Implats", "Sibanye", "Lonmin"],
  },
  {
    id: "IND 02",
    title: "Processing Plant",
    description:
      "Induction for processing plant environments covering rotating equipment, chemical handling, permit-to-work systems, isolation and lockout, noise exposure, and safe movement through high-hazard operational areas.",
    icon: "Factory",
    image: "Processing_Plant.jpg",
    cost: 146395,
    clients: ["Impala", "Northam", "Kumba", "Exxaro", "Bokoni", "Anglo"],
  },
  {
    id: "IND 03",
    title: "Construction Site",
    description:
      "Site induction for construction environments covering working at heights, mobile plant interaction, excavation hazards, housekeeping standards, personal protective equipment requirements, and emergency procedures.",
    icon: "HardHat",
    image: "Construction_Site.jpg",
    cost: 146395,
    clients: ["SGS", "Mitsubishi", "Alstom", "Murray & Roberts"],
  },
  {
    id: "IND 04",
    title: "Warehouse",
    description:
      "Warehouse induction covering forklift and pedestrian segregation, racking safety, manual handling, fire exits, hazardous goods storage, and the operational rules that keep people safe in a fast-moving storage environment.",
    icon: "Container",
    image: "Warehouse.jpg",
    cost: 146395,
    clients: ["Vodacom", "Weir", "Minopex"],
  },
  {
    id: "IND 05",
    title: "Manufacturing Plant",
    description:
      "Manufacturing induction addressing machine guarding, lockout/tagout, chemical safety, noise and dust exposure, ergonomics, and the site-specific rules that protect workers on the production floor.",
    icon: "Wrench",
    image: "Manufacturing_Plant.jpg",
    cost: 146395,
    clients: ["BMW", "Weir", "Mondi", "Safripol"],
  },
  {
    id: "IND 06",
    title: "Workshop",
    description:
      "Workshop induction covering safe use of hand and power tools, grinding and welding hazards, fire prevention, housekeeping, personal protective equipment, and first-aid and emergency response procedures.",
    icon: "Wrench2",
    image: "Workshop.jpg",
    cost: 146395,
    clients: ["Sandvik", "Tronox", "RBCT"],
  },
  {
    id: "IND 07",
    title: "Laboratory",
    description:
      "Laboratory induction covering chemical hygiene, hazardous substance handling, spill response, biological safety, PPE requirements, equipment handling protocols, and emergency evacuation from the lab environment.",
    icon: "Flask",
    image: "Laboratory.jpg",
    cost: 146395,
    clients: ["SGS", "S32 Mozal"],
  },
  {
    id: "IND 08",
    title: "Logistics Yard",
    description:
      "Logistics yard induction covering vehicle and pedestrian separation, loading and offloading procedures, dangerous goods compliance, fatigue awareness, and the site access rules that apply to all drivers and yard personnel.",
    icon: "Truck",
    image: "Logistics_Yard.jpg",
    cost: 146395,
    clients: ["Enoc", "Vivo", "Total", "S32 Hillside"],
  },
  {
    id: "IND 09",
    title: "Offices",
    description:
      "Office induction covering emergency evacuation procedures, slip and trip hazards, electrical safety, ergonomics, access control, visitor management, and the minimum safety awareness expected of all office-based personnel.",
    icon: "Building",
    image: "Offices.jpg",
    cost: 146395,
    featured: true,
    clients: ["DRA", "Anglo American", "BMW", "Woodchem"],
  },
  {
    id: "IND 10",
    title: "Smelter / Furnace Area",
    description:
      "High-hazard induction for smelter and furnace environments covering molten metal risks, extreme heat exposure, PPE requirements, exclusion zones, gas monitoring, emergency response, and the strict behavioural controls required in this environment.",
    icon: "Thermometer",
    image: "Smelter___Furnace_Area.jpg",
    cost: 146395,
    clients: ["S32 Mozal", "S32 Mamatwan", "Impala", "BMR"],
  },
  {
    id: "IND 11",
    title: "Renewable Energy Site",
    description:
      "Induction for wind and solar farm environments covering working at heights on turbines and panel arrays, arc flash and electrical isolation risks, remote site access, environmental sensitivities, emergency procedures, and the unique hazards of renewable energy infrastructure.",
    icon: "Wind",
    image: "Renewable_Energy_Site.jpg",
    cost: 146395,
    clients: ["Wave Tech", "Total Energies", "Scatec"],
  },
];

export const timeline = [
  {
    phase: "Kick-off & Asset Hand-over",
    week: "Week 0",
    milestone: "Signed SOW + 50% deposit",
    color: "bg-red-600",
  },
  {
    phase: "Storyboard & Script",
    week: "Week 1",
    milestone: "Approved script & storyboard",
    color: "bg-red-500",
  },
  {
    phase: "On-Site Film Shoot (if selected)",
    week: "Week 2",
    milestone: "Raw footage delivered",
    color: "bg-red-500",
  },
  {
    phase: "Animation Production",
    week: "Weeks 2–4",
    milestone: "Alpha MP4 for review",
    color: "bg-red-500",
  },
  {
    phase: "SME Review & Revisions",
    week: "Week 5",
    milestone: "Feedback received & applied",
    color: "bg-red-500",
  },
  {
    phase: "Final Delivery & Handover",
    week: "Week 6",
    milestone: "Master MP4 + remaining 50% invoice",
    color: "bg-green-600",
  },
];

export const paymentMilestones = [
  {
    percentage: 50,
    label: "Mobilisation",
    detail: "On kick-off — covers scripting & asset preparation",
  },
  {
    percentage: 40,
    label: "Animation Lock-off",
    detail: "All MP4s reviewed and approved by client",
  },
  {
    percentage: 10,
    label: "Final Delivery",
    detail: "Master MP4 files released upon final payment",
  },
];

export const scopeDeliverables = [
  {
    ref: "A",
    title: "On-Site Film Shoot (1 Day) — Optional",
    activities: [
      "One day of on-site filming at your operations",
      "Filming site environments, access points, and safety-relevant workstations",
      "Capturing real work scenarios, hazard areas, and emergency infrastructure",
      "Filming faces and personnel to build workforce relatability",
      "Supporting visuals for site rules and safety messaging",
    ],
    output: "Raw unedited stills and video footage",
    cost: 30000,
    optional: true,
  },
  {
    ref: "B",
    title: "1 × Induction Training Video",
    activities: [
      "Creation of 3D site environments matched to your specific workplace",
      "Visualisation of site hazards, exclusion zones, and critical control points",
      "Animated walkthroughs of site access, emergency routes, and procedures",
      "Development of induction graphics, iconography, and key rule callouts",
      "Integration of animation with filmed footage (if film shoot selected)",
    ],
    output: "1 × MP4 (1080p) Animated Induction Video — 10 minutes",
    cost: 146395,
  },
];

export const assumptions = [
  "Client will provide all relevant safety documentation and procedures",
  "One consolidated feedback cycle per deliverable (two rounds total)",
  "Filming access will be arranged by the client",
  "English only — no translation or subtitling at this phase",
];

export const exampleScript = {
  title: "FRCP 13 – Gases, Fires and Explosions",
  subtitle: "4–5 Minute Safety Video Script",
  sections: [
    {
      heading: "1. Introduction of the Hazard",
      content:
        "Working underground or in processing environments means working around hazards that are often invisible. Gases, fires, and explosions are among the most dangerous risks in mining operations. These hazards can develop rapidly and without warning, creating situations where workers may be exposed to toxic gases, smoke, heat, or oxygen-deficient atmospheres. In underground environments especially, fires or explosions can quickly create irrespirable atmospheres, where the air can no longer sustain life.",
    },
    {
      heading: "2. Explanation of the FRCP Requirement",
      content:
        "The purpose of the FRCP is to ensure that systems, procedures, and people are in place to prevent fires, explosions, and hazardous gas exposure.",
      bullets: [
        "Poor or ineffective ventilation",
        "Accumulation of flammable gases",
        "Failure to test for gases",
        "Ventilation system failures",
        "Conducting blasting operations in a flammable gas atmosphere",
      ],
    },
    {
      heading: "3. Demonstration of Correct Procedures",
      content:
        "Before entering any underground workplace, employees must ensure that the area is safe. This includes testing the atmosphere for harmful gases and confirming that ventilation systems are operating correctly.",
      bullets: [
        "Static carbon monoxide and smoke sensors installed underground",
        "Gas detection systems linked to control rooms",
        "Portable gas detection instruments issued to employees",
      ],
    },
    {
      heading: "4. Key Controls and Responsibilities",
      bullets: [
        "Properly installed fire detection systems",
        "Regular inspection and maintenance of equipment",
        "Pre-use checks of gas detection instruments",
        "Monitoring of ventilation systems",
        "Adherence to safe work procedures",
      ],
    },
    {
      heading: "5. Summary of Critical Safety Rules",
      content:
        "Because when it comes to safety — prevention is always the most powerful control.",
      bullets: [
        "Test the atmosphere before entering a workplace",
        "Ensure gas detection equipment is inspected and functioning correctly",
        "Follow ventilation and fire prevention procedures at all times",
        "Respond immediately to alarms or abnormal conditions",
        "Follow the Trigger Action Response Plan whenever hazards are detected",
      ],
    },
  ],
};

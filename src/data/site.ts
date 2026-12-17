// Everything a visitor reads on the site lives here: the business, prices,
// services and checklists, service areas, the guarantee and the FAQ.
// Change it and rebuild; no component needs editing.

export const site = {
  name: "Pennyfield",
  fullName: "Pennyfield Home & Office Cleaning",
  tagline: "House and office cleaning in Chorlton and south Manchester",
  description:
    "Home and office cleaning in Chorlton and the neighbourhoods around it. See your price before you book, with a checklist for every room and a 24-hour re-clean guarantee.",
  phone: "0161 496 0148",
  email: "hello@pennyfieldclean.example",
  hours: [
    { days: "Monday to Friday", time: "7.30am to 6pm" },
    { days: "Saturday", time: "8am to 2pm" },
    { days: "Sunday", time: "Closed" },
  ],
  address: {
    street: "18 Beech Road",
    city: "Chorlton, Manchester",
    postal: "M21 9EL",
    country: "GB",
  },
  founded: 2014,
  facts: ["Fully insured", "DBS-checked cleaners", "Same team each visit"],
  nav: [
    { href: "/services/", label: "Services" },
    { href: "/areas/", label: "Areas we cover" },
    { href: "/guarantee/", label: "Guarantee and FAQ" },
  ],
};

export const hero = {
  title: "Cleaning for homes and offices in south Manchester, priced before you book",
  intro:
    "Pick your rooms and how often, and the price shows up here. The same two-person team comes each visit and works from a written checklist.",
};

// Prices in pounds, including VAT. The estimate is a range: the total times
// `range.low` and `range.high`, rounded to the nearest £5.
export type ServiceId = "standard" | "deep" | "move";
export type FrequencyId = "once" | "weekly" | "biweekly" | "monthly";

export const pricing = {
  home: {
    base: { standard: 65, deep: 120, move: 160 } as Record<ServiceId, number>,
    perBedroom: { standard: 15, deep: 26, move: 32 } as Record<ServiceId, number>,
    perBathroom: { standard: 18, deep: 30, move: 35 } as Record<ServiceId, number>,
    bedrooms: { min: 0, max: 6, default: 2 },
    bathrooms: { min: 1, max: 5, default: 2 },
  },
  office: {
    perSqft: { standard: 0.8, deep: 1.4, move: 1.6 } as Record<ServiceId, number>,
    minimum: 110,
    // Floor area in square metres.
    sqft: { min: 50, max: 1000, step: 25, default: 150 },
  },
  frequencies: [
    { id: "once", label: "One time", discount: 0 },
    { id: "weekly", label: "Weekly", discount: 0.2 },
    { id: "biweekly", label: "Fortnightly", discount: 0.15 },
    { id: "monthly", label: "Monthly", discount: 0.1 },
  ] as { id: FrequencyId; label: string; discount: number }[],
  extras: [
    { id: "oven", label: "Inside the oven", price: 35 },
    { id: "fridge", label: "Inside the fridge", price: 25 },
    { id: "windows", label: "Inside windows", price: 35 },
    { id: "cabinets", label: "Inside cupboards", price: 30 },
    { id: "laundry", label: "Ironing, 1 basket", price: 25 },
  ],
  range: { low: 0.92, high: 1.08 },
};

export const services: {
  id: ServiceId | "office";
  name: string;
  time: string;
  summary: string;
  rooms: { room: string; tasks: string[] }[];
}[] = [
  {
    id: "standard",
    name: "Standard clean",
    time: "2 to 3 hours for a 2-bedroom home",
    summary: "The regular visit that keeps a lived-in home in shape: surfaces, floors, kitchen and bathrooms.",
    rooms: [
      {
        room: "Kitchen",
        tasks: [
          "Worktops, splashback and sink scrubbed",
          "Hob and outside of appliances wiped",
          "Microwave cleaned inside and out",
          "Floor vacuumed and mopped",
          "Bins emptied and liners replaced",
        ],
      },
      {
        room: "Bathrooms",
        tasks: [
          "Toilet, bath and shower scrubbed",
          "Mirrors and taps polished",
          "Basin and surfaces cleaned",
          "Floor mopped",
        ],
      },
      {
        room: "Bedrooms and living areas",
        tasks: [
          "Dusting of reachable surfaces",
          "Beds made, bedding changed if left out",
          "Floors vacuumed and mopped",
          "Light switches and door handles wiped",
        ],
      },
    ],
  },
  {
    id: "deep",
    name: "Deep clean",
    time: "4 to 6 hours for a 2-bedroom home",
    summary: "Everything in the standard clean, plus the build-up: skirting boards, doors, vents and grout. Good for a first visit.",
    rooms: [
      {
        room: "Kitchen",
        tasks: [
          "Everything in the standard clean",
          "Cupboard fronts and handles degreased",
          "Cooker hood and filter cleaned",
          "Behind and under movable appliances",
        ],
      },
      {
        room: "Bathrooms",
        tasks: [
          "Everything in the standard clean",
          "Grout scrubbed",
          "Limescale and soap scum removed",
          "Extractor fan cover dusted",
        ],
      },
      {
        room: "Whole home",
        tasks: [
          "Skirting boards and door frames washed",
          "Vents and light fittings dusted",
          "Window sills and tracks cleaned",
          "Furniture moved where safe to vacuum under",
        ],
      },
    ],
  },
  {
    id: "move",
    name: "End of tenancy",
    time: "5 to 7 hours for an empty 2-bedroom home",
    summary: "An empty home cleaned top to bottom for check-out or moving in, including inside every cupboard, drawer and appliance.",
    rooms: [
      {
        room: "Kitchen",
        tasks: [
          "Inside cupboards and drawers",
          "Inside oven, fridge and dishwasher",
          "Walls spot-cleaned",
          "Floor scrubbed by hand at the edges",
        ],
      },
      {
        room: "Bathrooms",
        tasks: ["Everything in the deep clean", "Inside vanity units and bathroom cabinets", "Shower doors and tracks"],
      },
      {
        room: "Every room",
        tasks: [
          "Wardrobes, shelves and rails wiped",
          "Light fittings dusted",
          "Interior windows and sills",
          "Floors cleaned edge to edge",
        ],
      },
    ],
  },
  {
    id: "office",
    name: "Office cleaning",
    time: "After hours, on your schedule",
    summary: "Desks, kitchens, toilets and floors for offices up to 1,000 square metres, before or after your working day.",
    rooms: [
      {
        room: "Workspace",
        tasks: [
          "Desks and shared surfaces wiped",
          "Bins and recycling emptied",
          "Floors vacuumed and mopped",
          "Glass doors and partitions",
        ],
      },
      {
        room: "Kitchen and tea point",
        tasks: ["Worktops, sink and tables", "Outside of appliances", "Microwave inside and out", "Dishwasher loaded and run"],
      },
      {
        room: "Toilets",
        tasks: ["Toilets, sinks and mirrors", "Supplies restocked from your stock", "Floors mopped and disinfected"],
      },
    ],
  },
];

export const notIncluded = [
  "Outside windows or anything that needs a ladder over 2 metres",
  "Mould, biohazards, pest droppings or builders' dust",
  "Moving furniture heavier than one person can lift",
  "Carpet or upholstery shampooing",
  "Washing dishes left in the sink beyond one load",
];

export const steps = [
  { title: "Check your price", text: "Choose your rooms, how often and any extras. The estimate updates as you go." },
  { title: "Pick a day and time window", text: "Mornings, midday or afternoons, Monday to Saturday. We confirm by email within one working day." },
  { title: "Same team, same checklist", text: "Two cleaners arrive with supplies and work through the checklist for your service, room by room." },
];

export const guarantee = {
  title: "If we miss something, we come back within 24 hours",
  text: "Tell us within 24 hours of a visit and we'll return to re-clean the room at no charge. If it's still not right, you don't pay for that visit.",
  points: [
    { title: "Re-clean within 24 hours", text: "Call, email or reply to your confirmation. Photos help but aren't required." },
    { title: "Fully insured", text: "Public liability insurance covers your home and belongings while we work." },
    { title: "DBS-checked cleaners", text: "Every cleaner is employed by Pennyfield, not subcontracted, paid at least the Real Living Wage and DBS-checked before their first visit." },
    { title: "Free to change or cancel", text: "Move or cancel a visit up to 24 hours before at no cost. Later than that is a £30 fee." },
  ],
};

export const faq = [
  {
    q: "Do I need to be home?",
    a: "No. Most customers leave a key in a lockbox or share a door code. Add it in the access notes when you book; we store it encrypted and only your team sees it.",
  },
  {
    q: "Do you bring supplies?",
    a: "Yes, including a vacuum and mop. If you'd like us to use your own products, leave them out and mention it in the notes.",
  },
  {
    q: "How accurate is the estimate?",
    a: "Most visits land inside the range. If your home needs much more time than expected, we'll call before going over the top of it.",
  },
  {
    q: "How do recurring discounts work?",
    a: "Weekly visits are 20% off, fortnightly 15% and monthly 10%. Your first visit is billed at the one-time price because it usually takes longer.",
  },
  {
    q: "Do you clean homes with pets?",
    a: "Happily. Tell us about them when you book. We ask that cats and dogs who don't like vacuums are in another room.",
  },
  {
    q: "How do I pay?",
    a: "We take payment from the card you saved the evening after each visit, once you've had a chance to look around. Prices include VAT.",
  },
];

// Service areas. `shape` is the outline of each area on the drawn map
// (SVG points in a 480 x 360 box) and `label` is where its name sits.
export const areas = [
  { name: "Chorlton", zips: ["M21"], note: "Home base, same-week visits", shape: "160,120 290,100 320,200 220,240 150,210", label: [228, 168] },
  { name: "Stretford", zips: ["M32"], note: "Weekdays and Saturdays", shape: "30,90 160,120 150,210 60,250 20,170", label: [92, 170] },
  { name: "Levenshulme", zips: ["M19"], note: "Weekdays and Saturdays", shape: "290,100 420,70 460,170 320,200", label: [376, 140] },
  { name: "Whalley Range", zips: ["M16"], note: "Weekdays", shape: "160,120 30,90 70,20 230,20 290,100", label: [150, 66] },
  { name: "Sale", zips: ["M33"], note: "Weekdays", shape: "150,210 220,240 240,340 70,340 60,250", label: [152, 290] },
  { name: "Didsbury", zips: ["M20"], note: "Tuesdays and Thursdays", shape: "220,240 320,200 460,170 450,340 240,340", label: [340, 274] },
];

export const timeWindows = ["8am to 11am", "11am to 2pm", "2pm to 5pm"];

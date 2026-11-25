// Everything a visitor reads on the site lives here: the business, prices,
// services and checklists, service areas, the guarantee and the FAQ.
// Change it and rebuild; no component needs editing.

export const site = {
  name: "Brightwell",
  fullName: "Brightwell Home & Office Cleaning",
  tagline: "House and office cleaning in Halden Park",
  description:
    "Home and office cleaning in Halden Park and the towns around it. See your price before you book, with a checklist for every room and a 24-hour re-clean guarantee.",
  phone: "(614) 555-0148",
  email: "hello@brightwellclean.example",
  hours: [
    { days: "Monday to Friday", time: "7:30am to 6pm" },
    { days: "Saturday", time: "8am to 2pm" },
    { days: "Sunday", time: "Closed" },
  ],
  address: {
    street: "212 Mercer Avenue, Suite 3",
    city: "Halden Park",
    region: "OH",
    postal: "43224",
    country: "US",
  },
  founded: 2014,
  facts: ["Insured and bonded", "Background-checked cleaners", "Same team each visit"],
  nav: [
    { href: "/services/", label: "Services" },
    { href: "/areas/", label: "Service areas" },
    { href: "/guarantee/", label: "Guarantee and FAQ" },
  ],
};

export const hero = {
  title: "Cleaning for homes and offices in Halden Park, priced before you book",
  intro:
    "Pick your rooms and how often, and the price shows up here. The same two-person team comes each visit and works from a written checklist.",
};

// Prices in US dollars. The estimate is a range: the total times
// `range.low` and `range.high`, rounded to the nearest $5.
export type ServiceId = "standard" | "deep" | "move";
export type FrequencyId = "once" | "weekly" | "biweekly" | "monthly";

export const pricing = {
  home: {
    base: { standard: 85, deep: 150, move: 190 } as Record<ServiceId, number>,
    perBedroom: { standard: 20, deep: 34, move: 40 } as Record<ServiceId, number>,
    perBathroom: { standard: 24, deep: 40, move: 45 } as Record<ServiceId, number>,
    bedrooms: { min: 0, max: 6, default: 2 },
    bathrooms: { min: 1, max: 5, default: 2 },
  },
  office: {
    perSqft: { standard: 0.09, deep: 0.16, move: 0.18 } as Record<ServiceId, number>,
    minimum: 140,
    sqft: { min: 500, max: 10000, step: 250, default: 1500 },
  },
  frequencies: [
    { id: "once", label: "One time", discount: 0 },
    { id: "weekly", label: "Weekly", discount: 0.2 },
    { id: "biweekly", label: "Every 2 weeks", discount: 0.15 },
    { id: "monthly", label: "Monthly", discount: 0.1 },
  ] as { id: FrequencyId; label: string; discount: number }[],
  extras: [
    { id: "oven", label: "Inside the oven", price: 35 },
    { id: "fridge", label: "Inside the fridge", price: 30 },
    { id: "windows", label: "Inside windows", price: 45 },
    { id: "cabinets", label: "Inside cabinets", price: 40 },
    { id: "laundry", label: "Wash and fold, 1 load", price: 25 },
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
          "Counters, backsplash and sink scrubbed",
          "Stovetop and outside of appliances wiped",
          "Microwave cleaned inside and out",
          "Floor vacuumed and mopped",
          "Trash taken out and liner replaced",
        ],
      },
      {
        room: "Bathrooms",
        tasks: [
          "Toilet, tub and shower scrubbed",
          "Mirrors and fixtures polished",
          "Sink and counter cleaned",
          "Floor mopped",
        ],
      },
      {
        room: "Bedrooms and living areas",
        tasks: [
          "Dusting of reachable surfaces",
          "Beds made, linens changed if left out",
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
    summary: "Everything in the standard clean, plus the build-up: baseboards, doors, vents and grout. Good for a first visit.",
    rooms: [
      {
        room: "Kitchen",
        tasks: [
          "Everything in the standard clean",
          "Cabinet fronts and handles degreased",
          "Range hood and filter cleaned",
          "Behind and under movable appliances",
        ],
      },
      {
        room: "Bathrooms",
        tasks: [
          "Everything in the standard clean",
          "Grout scrubbed",
          "Hard water and soap scum removed",
          "Exhaust fan cover dusted",
        ],
      },
      {
        room: "Whole home",
        tasks: [
          "Baseboards and door frames washed",
          "Vents and ceiling fans dusted",
          "Window sills and tracks cleaned",
          "Furniture moved where safe to vacuum under",
        ],
      },
    ],
  },
  {
    id: "move",
    name: "Move in or move out",
    time: "5 to 7 hours for an empty 2-bedroom home",
    summary: "An empty home cleaned top to bottom for handover, including inside every cabinet, drawer and appliance.",
    rooms: [
      {
        room: "Kitchen",
        tasks: [
          "Inside cabinets and drawers",
          "Inside oven, fridge and dishwasher",
          "Walls spot-cleaned",
          "Floor scrubbed by hand at the edges",
        ],
      },
      {
        room: "Bathrooms",
        tasks: ["Everything in the deep clean", "Inside vanities and medicine cabinets", "Shower doors and tracks"],
      },
      {
        room: "Every room",
        tasks: [
          "Closets, shelves and rods wiped",
          "Light fixtures dusted",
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
    summary: "Desks, kitchens, restrooms and floors for offices up to 10,000 square feet, before or after your working day.",
    rooms: [
      {
        room: "Workspace",
        tasks: [
          "Desks and shared surfaces wiped",
          "Trash and recycling emptied",
          "Floors vacuumed and mopped",
          "Glass doors and partitions",
        ],
      },
      {
        room: "Kitchen and break room",
        tasks: ["Counters, sink and tables", "Outside of appliances", "Microwave inside and out", "Dishwasher loaded and run"],
      },
      {
        room: "Restrooms",
        tasks: ["Toilets, sinks and mirrors", "Supplies restocked from your stock", "Floors mopped and disinfected"],
      },
    ],
  },
];

export const notIncluded = [
  "Outside windows or anything that needs a ladder over 6 feet",
  "Mold, biohazards, pest droppings or post-construction dust",
  "Moving furniture heavier than one person can lift",
  "Carpet shampooing or upholstery cleaning",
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
    { title: "Insured and bonded", text: "General liability insurance and a bond cover your home and belongings while we work." },
    { title: "Background-checked cleaners", text: "Every cleaner is employed by Brightwell, not subcontracted, and checked before their first visit." },
    { title: "Free to change or cancel", text: "Move or cancel a visit up to 24 hours before at no cost. Later than that is a $40 fee." },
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
    a: "Weekly visits are 20% off, every two weeks 15% and monthly 10%. Your first visit is billed at the one-time price because it usually takes longer.",
  },
  {
    q: "Do you clean homes with pets?",
    a: "Happily. Tell us about them when you book. We ask that cats and dogs who don't like vacuums are in another room.",
  },
  {
    q: "How do I pay?",
    a: "We charge the card on file the evening after each visit, once you've had a chance to look around.",
  },
];

// Service areas. `shape` is the outline of each area on the drawn map
// (SVG points in a 480 x 360 box) and `label` is where its name sits.
export const areas = [
  { name: "Halden Park", zips: ["43219", "43224"], note: "Home base, same-week visits", shape: "160,120 290,100 320,200 220,240 150,210", label: [228, 168] },
  { name: "Westerly", zips: ["43204", "43228"], note: "Weekdays and Saturdays", shape: "30,90 160,120 150,210 60,250 20,170", label: [92, 170] },
  { name: "Mill Creek", zips: ["43230"], note: "Weekdays and Saturdays", shape: "290,100 420,70 460,170 320,200", label: [376, 140] },
  { name: "Ashford Hills", zips: ["43082", "43081"], note: "Weekdays", shape: "160,120 30,90 70,20 230,20 290,100", label: [150, 66] },
  { name: "Riverside", zips: ["43207", "43206"], note: "Weekdays", shape: "150,210 220,240 240,340 70,340 60,250", label: [152, 290] },
  { name: "Grantham", zips: ["43232"], note: "Tuesdays and Thursdays", shape: "220,240 320,200 460,170 450,340 240,340", label: [340, 274] },
];

export const timeWindows = ["8am to 11am", "11am to 2pm", "2pm to 5pm"];

// The ten invented businesses shown in the showroom and reused by the Curcible Sites demo.
// palette.bk / bkInk are the back-of-card colours; t1/t2 are the two job-row tints; lamp is the status dot.
export const CONCEPTS = [
  {
    "id": "stillvik",
    "name": "Stillvik",
    "what": "three fjord cabins",
    "jobs": [
      "Date enquiries answered",
      "Nights held on the calendar",
      "Boat times sent before arrival"
    ],
    "palette": {
      "bk": "#232B40",
      "bkInk": "#F6ECE6",
      "t1": "#F6ECE6",
      "t1i": "#232B40",
      "t2": "#FFA071",
      "t2i": "#232B40",
      "lamp": "#232B40"
    }
  },
  {
    "id": "ridgeway",
    "name": "Ridgeway Roofing",
    "what": "local roofer",
    "jobs": [
      "Leak photos answered at night",
      "A roofer booked for the same evening",
      "The quote sent the next morning"
    ],
    "palette": {
      "bk": "#0B1426",
      "bkInk": "#F7F8DC",
      "t1": "#F7F8DC",
      "t1i": "#0B1426",
      "t2": "#F0A24A",
      "t2i": "#0B1426",
      "lamp": "#0B1426"
    }
  },
  {
    "id": "quillon",
    "name": "Quillon Homes",
    "what": "estate agent",
    "jobs": [
      "Viewing requests answered",
      "Viewings held on the calendar",
      "New homes sent when they list"
    ],
    "palette": {
      "bk": "#171717",
      "bkInk": "#F2EFE9",
      "t1": "#F2EFE9",
      "t1i": "#171717",
      "t2": "#D9632A",
      "t2i": "#171717",
      "lamp": "#D9632A"
    }
  },
  {
    "id": "moth",
    "name": "Moth",
    "what": "design studio",
    "jobs": [
      "Shop enquiries answered",
      "A first call booked",
      "Drafts sent for approval"
    ],
    "palette": {
      "bk": "#081247",
      "bkInk": "#DFE6FF",
      "t1": "#DFE6FF",
      "t1i": "#081247",
      "t2": "#2A63FF",
      "t2i": "#FFFFFF",
      "lamp": "#2A63FF"
    }
  },
  {
    "id": "fennec",
    "name": "Fennec Tea Bar",
    "what": "tea bar",
    "jobs": [
      "Cup orders taken on WhatsApp",
      "Each order read back",
      "A message when it is ready"
    ],
    "palette": {
      "bk": "#1A1410",
      "bkInk": "#F4ECE4",
      "t1": "#F4ECE4",
      "t1i": "#1A1410",
      "t2": "#E8742A",
      "t2i": "#1A1410",
      "lamp": "#1A1410"
    }
  },
  {
    "id": "saltwake",
    "name": "Saltwake",
    "what": "harbour tavern",
    "jobs": [
      "Table requests answered",
      "Tables held for the evening",
      "Menu questions answered"
    ],
    "palette": {
      "bk": "#16130E",
      "bkInk": "#F1ECDD",
      "t1": "#F1ECDD",
      "t1i": "#16130E",
      "t2": "#7C2D12",
      "t2i": "#F1ECDD",
      "lamp": "#7C2D12"
    }
  },
  {
    "id": "haywell",
    "name": "Haywell",
    "what": "allergy clinic",
    "jobs": [
      "Appointment questions answered",
      "Visits held on the calendar",
      "A reminder before the skin test"
    ],
    "palette": {
      "bk": "#2B1538",
      "bkInk": "#F7F4FC",
      "t1": "#F7F4FC",
      "t1i": "#2B1538",
      "t2": "#6A3F92",
      "t2i": "#F7F4FC",
      "lamp": "#6A3F92"
    }
  },
  {
    "id": "melli",
    "name": "Melli",
    "what": "honey brand",
    "jobs": [
      "Jar orders taken",
      "Each order read back and confirmed",
      "A note when the next harvest is in"
    ],
    "palette": {
      "bk": "#0D0B1A",
      "bkInk": "#E7E3FB",
      "t1": "#E7E3FB",
      "t1i": "#0D0B1A",
      "t2": "#5B3BD1",
      "t2i": "#E7E3FB",
      "lamp": "#5B3BD1"
    }
  },
  {
    "id": "vell",
    "name": "Maison Vell",
    "what": "fashion store",
    "jobs": [
      "Size questions answered",
      "Pieces held for a fitting",
      "A note when the order ships"
    ],
    "palette": {
      "bk": "#16191F",
      "bkInk": "#F6F9FC",
      "t1": "#F6F9FC",
      "t1i": "#16191F",
      "t2": "#5B626C",
      "t2i": "#F6F9FC",
      "lamp": "#737B86"
    }
  },
  {
    "id": "pellharrow",
    "name": "Pell & Harrow",
    "what": "family-firm accountants",
    "jobs": [
      "First-hour requests answered",
      "Hours booked from the calendar",
      "Deadline reminders sent once"
    ],
    "palette": {
      "bk": "#191919",
      "bkInk": "#F4F3F3",
      "t1": "#F4F3F3",
      "t1i": "#191919",
      "t2": "#5A52B0",
      "t2i": "#F4F3F3",
      "lamp": "#5A52B0"
    }
  }
];

export const CONCEPT_BY_ID = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]));

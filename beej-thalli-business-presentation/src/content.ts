export type Bullet = { hi: string; sub?: string };
export type Stat = { v: string; l: string };

export type Slide =
  | { kind: "cover" }
  | { kind: "problem" }
  | {
      kind: "bmc";
      n: number;
      label: string;
      labelHi: string;
      q: string;
      lead: string;
      bullets: Bullet[];
      stats: Stat[];
    }
  | { kind: "howto" }
  | { kind: "faq" }
  | { kind: "numbers" }
  | { kind: "close" };

export const blocks = [
  { n: 1, label: "Customer Segment" },
  { n: 2, label: "Value Proposition" },
  { n: 3, label: "Channels" },
  { n: 4, label: "Revenue Streams" },
  { n: 5, label: "Customer Relations" },
  { n: 6, label: "Key Resources" },
  { n: 7, label: "Key Activities" },
  { n: 8, label: "Key Partners" },
  { n: 9, label: "Cost Structure" },
];

export const slides: Slide[] = [
  { kind: "cover" },
  { kind: "problem" },

  {
    kind: "bmc",
    n: 1,
    label: "Customer Segment",
    labelHi: "Who are we serving?",
    q: "Who actually buys this?",
    lead: "Start where thousands of plates are used in a single day. Event orders, not daily household retail.",
    bullets: [
      {
        hi: "Weddings, bhandaras & langars",
        sub: "About 4,000 weddings a year inside a 60 km radius of Bhiwani. Average 250 guests = 10 lakh plates a year (estimate).",
      },
      {
        hi: "Tent houses & caterers (primary)",
        sub: "They buy every single week. This is repeat supply, not a one-time deal — our biggest and fastest channel.",
      },
      {
        hi: "Schools, panchayats, gurdwara committees",
        sub: "Procurement + CSR budgets. Bigger orders, slower decisions, but 5,000+ plates in one go.",
      },
      {
        hi: "Urban eco-buyers (secondary)",
        sub: "An ₹8 plate sold online — small volume, but higher margin and it builds the brand.",
      },
      {
        hi: "Who we will NOT sell to",
        sub: "Everyday household thali — the ₹1 thermocol plate wins there. Our money comes from events.",
      },
    ],
    stats: [
      { v: "10 lakh", l: "plates / year inside a 60 km radius" },
      { v: "3", l: "buyer types — event, institution, retail" },
    ],
  },

  {
    kind: "bmc",
    n: 2,
    label: "Value Proposition",
    labelHi: "Why buy it?",
    q: "What does the customer get?",
    lead: "One plate, three jobs: serve the food, cut the waste — and plant a tree the moment you throw it away.",
    bullets: [
      {
        hi: "Hot food is completely safe",
        sub: "The plate is heat-pressed FIRST. Seeds are pressed into the rim AFTER, at room temperature. Heat never touches the seed.",
      },
      {
        hi: "Every plate saves paddy straw",
        sub: "1 plate uses about 120 g of straw that would otherwise be burned in the field.",
      },
      {
        hi: "Throw it away → compost + plant",
        sub: "Rain or moisture breaks the pulp down into organic compost, and the seed sprouts in 45–60 days.",
      },
      {
        hi: "Only ₹1.50 more per plate",
        sub: "Thermocol ₹4.50 · Beej Thalli ₹6.00 · normal paper plate also ₹6.00 — but it has no seed and usually a plastic coating.",
      },
      {
        hi: "No ban, no notice, no fear",
        sub: "100% paddy-straw pulp with a food-grade starch binder. When the rules tighten, we are already compliant.",
      },
    ],
    stats: [
      { v: "₹1.50", l: "extra per plate vs thermocol" },
      { v: "45–60", l: "days from waste to sprout" },
    ],
  },

  {
    kind: "bmc",
    n: 3,
    label: "Channels",
    labelHi: "Where do we reach them?",
    q: "How does the plate reach the customer?",
    lead: "The middleman is the channel. The tent house sells it — we only supply it.",
    bullets: [
      {
        hi: "Tent house channel (primary)",
        sub: "They keep ₹1.50 per plate as margin, they deliver to the customer, and we never have to run a retail shop.",
      },
      {
        hi: "WhatsApp catalogue + free sample box",
        sub: "Five plates delivered free within 24 hours. Order on WhatsApp, payment by UPI — the shortest sales cycle we have.",
      },
      {
        hi: "IndiaMART + local trader groups",
        sub: "For intercity demand: Hisar, Rohtak and Delhi eco-stores who are already looking for alternatives.",
      },
      {
        hi: "Institutional tenders",
        sub: "Panchayats, schools and langar committees give a rate contract that runs for the whole year.",
      },
      {
        hi: "Retail (after year one)",
        sub: "Kisan kendra and eco-stores at ₹8 MRP — for brand visibility, not for volume.",
      },
    ],
    stats: [
      { v: "1 van", l: "60 km radius = one day's route" },
      { v: "24 hrs", l: "from free sample to first order" },
    ],
  },

  {
    kind: "bmc",
    n: 4,
    label: "Revenue Streams",
    labelHi: "Where does the money come from?",
    q: "How do we earn?",
    lead: "Plates are the core business. Everything else rides along on the same order.",
    bullets: [
      {
        hi: "Plate sales — 78% of revenue",
        sub: "₹6.00 wholesale. One carton of 1,000 plates = ₹6,000. Predictable, repeatable, simple.",
      },
      {
        hi: "Premium seed rim — 12%",
        sub: "₹9 marigold / tulsi for pooja and karwa chauth · ₹12 neem / khejri for weddings with a plantation theme.",
      },
      {
        hi: "Cutlery & bowls — 7%",
        sub: "Spoon ₹1.20, bowl ₹2.50. Same order, 20% more value with no extra sales call.",
      },
      {
        hi: "CSR / school vatika package — 3%",
        sub: "₹25,000 buys 4,000 plates plus a photo report of the plants that grew. CSR loves a story with evidence.",
      },
      {
        hi: "Year three: licensing",
        sub: "License the moulds and the rim-press technique to other districts on a royalty model — expansion without new machines.",
      },
    ],
    stats: [
      { v: "₹3.55", l: "contribution per plate" },
      { v: "4", l: "revenue lines, all from one order" },
    ],
  },

  {
    kind: "bmc",
    n: 5,
    label: "Customer Relations",
    labelHi: "How do we keep them?",
    q: "What is the relationship with the buyer?",
    lead: "The wedding season comes only once a year, so the relationship has to work all year round.",
    bullets: [
      {
        hi: "Call 15 days before the wedding",
        sub: "We work from an event calendar: sample and rate list go out before the season, so the order is booked early.",
      },
      {
        hi: "One number, one face",
        sub: "A single WhatsApp contact for machine, delivery and complaints. Repeat-order target: 60%.",
      },
      {
        hi: "Hot-food guarantee",
        sub: "If a plate fails with hot food, the next delivery replaces it free — no questions asked. Fearless buying.",
      },
      {
        hi: "\"Your wedding's tree\"",
        sub: "Ninety days later we send the photo of where the plate was buried. Customers share it themselves — free marketing.",
      },
      {
        hi: "Off-season discount",
        sub: "8% off for advance bookings in August–September. Steadier cash flow for us, cheaper rate for them.",
      },
    ],
    stats: [
      { v: "60%", l: "repeat orders, target year one" },
      { v: "90 days", l: "later a photo — our free marketing" },
    ],
  },

  {
    kind: "bmc",
    n: 6,
    label: "Key Resources",
    labelHi: "What must we own?",
    q: "What do we need to produce it?",
    lead: "Two things can never be bought off the shelf: the rim-press technique and the seed source.",
    bullets: [
      {
        hi: "Moulding machine + rim dies",
        sub: "Hydraulic pulp moulding at 1,200 plates per hour = 8,000 plates in one shift. Custom dies for each plate size.",
      },
      {
        hi: "Straw storage yard",
        sub: "500 sq. yd. with baled stock at ₹400 per quintal. Prices rise after harvest, so owning the stock matters.",
      },
      {
        hi: "Native seed source + germination testing",
        sub: "KVK tie-up for neem, khejri (janti), sheesham, marigold and tulsi — minimum 85% germination on every batch.",
      },
      {
        hi: "The rim-press method and the moulds",
        sub: "This is our real IP. Everyone can buy the machine; nobody else has the 'seed goes on last' step.",
      },
      {
        hi: "Eight people + one delivery van",
        sub: "2 on the machine, 3 on rim pressing (SHG women), 2 on dispatch, 1 on sales.",
      },
    ],
    stats: [
      { v: "8,000", l: "plates per shift" },
      { v: "≥85%", l: "germination, every batch" },
    ],
  },

  {
    kind: "bmc",
    n: 7,
    label: "Key Activities",
    labelHi: "What must we do daily?",
    q: "What happens every day?",
    lead: "One fixed routine, every single day — from raw straw in the morning to dispatch in the evening.",
    bullets: [
      {
        hi: "06:00 — prepare the straw",
        sub: "Open the bales, soak, beat and screen the pulp. The heaviest physical job of the day, done first.",
      },
      {
        hi: "08:00 — moulding + rim press",
        sub: "Heat-press the plate, then cold-press the starch binder and seed onto the rim. Two stations, two different people.",
      },
      {
        hi: "13:00 — quality control",
        sub: "10 plates hot-water test and 10 seeds germination test. Report filed; a copy goes to KVK every month.",
      },
      {
        hi: "16:00 — dispatch and follow-up",
        sub: "Load cartons, send WhatsApp delivery confirmation, check the date of the next event.",
      },
      {
        hi: "Every week / every month",
        sub: "12 new tent-house leads · 1 live bhandara demo · 1 germination report · stock check before the season starts.",
      },
    ],
    stats: [
      { v: "10 + 10", l: "plates and seeds tested daily" },
      { v: "12", l: "new leads every week" },
    ],
  },

  {
    kind: "bmc",
    n: 8,
    label: "Key Partners",
    labelHi: "Who will help us?",
    q: "Who else must be in the loop?",
    lead: "The straw person, the seed person and the seller — three different people, all of them necessary.",
    bullets: [
      {
        hi: "Farmers + harvester operators",
        sub: "Straw at ₹400 per quintal. Their gain: no burning in the field and new income from waste.",
      },
      {
        hi: "Krishi Vigyan Kendra (KVK), Bhiwani",
        sub: "Seed selection plus the germination lab. This is our scientific proof whenever a judge asks.",
      },
      {
        hi: "SHG women's groups",
        sub: "Rim pressing done from home at ₹6,000 a month — lower cost, local jobs, and the social angle of the pitch.",
      },
      {
        hi: "Tent houses + wedding planners",
        sub: "An exclusive six-month margin deal. They convince the customer, we keep them stocked.",
      },
      {
        hi: "Panchayat / municipality",
        sub: "Land for demo plots, waste data and tenders — a small slice of the sanitation budget.",
      },
    ],
    stats: [
      { v: "5", l: "partner types, covering all sides" },
      { v: "3", l: "SHG women from month one" },
    ],
  },

  {
    kind: "bmc",
    n: 9,
    label: "Cost Structure",
    labelHi: "Where does the money go?",
    q: "What does it cost to run?",
    lead: "Most of the cost is fixed, so volume is what creates the margin. Break-even: 54,000 plates a month.",
    bullets: [
      {
        hi: "Fixed cost — ₹1,92,000 per month",
        sub: "Machine lease ₹48,000 · yard + power ₹32,000 · salaries for 8 people ₹96,000 · sales and travel ₹16,000.",
      },
      {
        hi: "Variable cost — ₹2.45 per plate",
        sub: "Straw ₹0.38 · starch binder ₹0.22 · seed + rim press ₹0.46 · power + machine ₹0.58 · labour + packing ₹0.51 · transport ₹0.30.",
      },
      {
        hi: "The biggest cost is machine + salaries",
        sub: "So we run one full shift: break-even needs only 2,080 plates a day, which is 26% of our 8,000 capacity.",
      },
      {
        hi: "Straw is cheap, seeds are not expensive",
        sub: "Raw material is under ₹0.60 per plate — the real cost lives in moulding and labour.",
      },
      {
        hi: "The break-even maths",
        sub: "₹1,92,000 ÷ ₹3.55 = 54,085 plates a month. Peak season capacity is 240,000 plates a month.",
      },
    ],
    stats: [
      { v: "54,000", l: "plates / month = break-even" },
      { v: "₹2.45", l: "variable cost per plate" },
    ],
  },

  { kind: "howto" },
  { kind: "faq" },
  { kind: "numbers" },
  { kind: "close" },
];

/* ---- economics for the numbers slide ---- */
export const unitCost = [
  { k: "Straw pulp, 120 g @ ₹3.2/kg", v: 0.38 },
  { k: "Maize starch binder", v: 0.22 },
  { k: "Seed + rim press", v: 0.46 },
  { k: "Power + machine", v: 0.58 },
  { k: "Labour + packing", v: 0.51 },
  { k: "Transport + wastage", v: 0.3 },
];

export const ramp = [
  { m: "M1", v: 18 },
  { m: "M2", v: 32 },
  { m: "M3", v: 46 },
  { m: "M4", v: 61 },
  { m: "M5", v: 78 },
  { m: "M6", v: 95 },
];

export const breakeven = 54;

export const ask = [
  { k: "Machine + mould dies", v: "₹9.5 lakh" },
  { k: "Yard + straw stock", v: "₹3.0 lakh" },
  { k: "Seed + QC lab", v: "₹1.5 lakh" },
  { k: "Working capital (6 months)", v: "₹4.5 lakh" },
];

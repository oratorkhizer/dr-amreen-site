// ============================================================
//  VACCINE PRICES BY AGE  (page: /vaccine-prices)
//
//  AGES AND DOSES come from src/data/vaccines.js (IAP 2023), approved by
//  Dr. Amreen. If the schedule changes there, change GROUPS here too.
//
//  PRICES are never typed here. They are the MRP in Caspian Pharmacy's own
//  stock system (eVitalRx, synced every few minutes):
//    - api/vaccine-prices.js serves the current ones to the page
//    - vaccinePrices.snapshot.json is the copy printed in the static HTML and
//      used if the live call fails. scripts/refresh-vaccine-prices.mjs renews
//      it on every build.
//  `item` must match the pharmacy's item name exactly; `q` is the search word.
//  Flu is a pattern instead, because its name changes every season; the one in
//  stock is used. Each price carries the date it was last read (`on`); a price
//  not read for 30 days is no longer shown, and the page says "Ask us".
//
//  House rules: price per dose only, never a course total. Prevenar 20 is not
//  listed: in India it is licensed for adults only (CDSCO, age 18 and above).
//  BCG and oral polio come in vials that hold several doses, so the vial's MRP
//  is not a price per dose and is not shown.
// ============================================================

export const BRANDS = {
  hexaxim: { name: "Hexaxim", item: "Hexaxim Vaccine", q: "hexaxim", maker: "Sanofi" },
  infanrixHexa: { name: "Infanrix Hexa", item: "Infanrix Hexa Vaccine", q: "infanrix", maker: "GSK" },
  pentaxim: { name: "Pentaxim", item: "Pentaxim Vaccine", q: "pentaxim", maker: "Sanofi" },
  pentavac: { name: "Pentavac SD", item: "Pentavac SD (1Dose) Vaccine 0.5ml", q: "pentavac", maker: "Serum Institute" },
  genevac: { name: "GeneVac-B Paediatric", item: "GeneVac-B Paediatric Injection", q: "genevac", maker: "Serum Institute" },
  rotasiil: { name: "Rotasiil", item: "Rotasiil Oral Vaccine", q: "rotasiil", maker: "Serum Institute" },
  pneumosil: { name: "Pneumosil", item: "Pneumosil Vaccine", q: "pneumosil", maker: "Serum Institute" },
  synflorix: { name: "Synflorix", item: "Synflorix Vaccine", q: "synflorix", maker: "GSK" },
  prevenar13: { name: "Prevenar 13", item: "Prevenar 13 Vaccine", q: "prevenar", maker: "Pfizer" },
  fluarix: { name: "Fluarix", item: /^fluarix/i, q: "fluarix", maker: "GSK" },
  typbar: { name: "Typbar-TCV", item: "Typbar TCV Vaccine", q: "typbar", maker: "Bharat Biotech" },
  typhibev: { name: "Typhibev", item: "Typhibev Vaccine", q: "typhibev", maker: "Biological E" },
  tresivac: { name: "Tresivac", item: "Tresivac PFS Vaccine (0.5ml)", q: "tresivac", maker: "Serum Institute" },
  hapibev: { name: "Hapibev", item: "Hapibev Vaccine", q: "hapibev", maker: "Biological E" },
  havrix: { name: "Havrix 720 Junior", item: "Havrix 720 Junior Monodose Vaccine", q: "havrix", maker: "GSK" },
  nexipox: { name: "Nexipox Plus", item: "Nexipox Plus Vaccine", q: "nexipox", maker: "Novo Medi Sciences" },
  gardasil9: { name: "Gardasil 9", item: "Gardasil 9 Injection (0.5ml)", q: "gardasil", maker: "MSD" },
  boostrix: { name: "Boostrix", item: "Boostrix Vaccine", q: "boostrix", maker: "GSK" },
  jenvac: { name: "Jenvac", item: "Jenvac Vaccine", q: "jenvac", maker: "Bharat Biotech" },
  menveo: { name: "Menveo", item: "Menveo Injection", q: "menveo", maker: "GSK" },
  rabivax: { name: "Rabivax-S", item: "Rabivax S Vaccine", q: "rabivax", maker: "Serum Institute" },
};

const PCV = ["pneumosil", "synflorix", "prevenar13"];

// rows: [vaccine, brand keys, note]. No brand keys = price on enquiry.
export const GROUPS = [
  {
    id: "birth",
    age: "At birth",
    rows: [
      ["Hepatitis B, dose 1", ["genevac"], "Within 24 hours of birth, usually at the hospital."],
      ["BCG", [], "Usually given before your baby goes home."],
      ["Oral polio (OPV)", [], "Usually given with BCG."],
    ],
  },
  {
    id: "weeks",
    age: "6, 10 and 14 weeks",
    lead: "One dose of each at all three visits. Your child needs the 6-in-1 or one of the 5-in-1 vaccines, not both.",
    rows: [
      ["6-in-1: diphtheria, tetanus, whooping cough, polio, Hib, hepatitis B", ["hexaxim", "infanrixHexa"], "One injection covers all six."],
      ["or 5-in-1 with polio", ["pentaxim"], "Hepatitis B is given separately."],
      ["or 5-in-1 with hepatitis B", ["pentavac"], "The polio injection is given separately."],
      ["Hepatitis B, when given separately", ["genevac"], "Needed with the 5-in-1 that has polio."],
      ["Polio injection (IPV), when given separately", [], "Needed with the 5-in-1 that has hepatitis B."],
      ["Rotavirus, by mouth", ["rotasiil"], "Three doses of this brand."],
      ["Pneumococcal (PCV)", PCV, "One brand, the same one at each visit where possible."],
    ],
  },
  {
    id: "m6",
    age: "6 and 7 months",
    rows: [
      ["Influenza (flu), 2 doses", ["fluarix"], "One dose at 6 months and one at 7 months, then once a year up to 5 years of age."],
      ["Typhoid conjugate, 1 dose", ["typbar", "typhibev"], "Any time between 6 and 9 months."],
    ],
  },
  { id: "m9", age: "9 months", rows: [["MMR, dose 1", ["tresivac"], "Measles, mumps and rubella."]] },
  {
    id: "m12",
    age: "12 months",
    rows: [["Hepatitis A, dose 1", ["hapibev", "havrix"], "These brands need a second dose at 18 to 19 months."]],
  },
  {
    id: "m15",
    age: "15 months",
    rows: [
      ["MMR, dose 2", ["tresivac"]],
      ["Chickenpox, dose 1", ["nexipox"]],
      ["Pneumococcal (PCV) booster", PCV],
    ],
  },
  {
    id: "m16",
    age: "16 to 19 months",
    rows: [
      ["5-in-1 booster: diphtheria, tetanus, whooping cough, polio, Hib", ["pentaxim"], "At 16 to 18 months."],
      ["Chickenpox, dose 2", ["nexipox"], "At 18 to 19 months."],
      ["Hepatitis A, dose 2", ["hapibev", "havrix"], "At 18 to 19 months."],
    ],
  },
  {
    id: "y4",
    age: "4 to 6 years",
    rows: [
      ["MMR, dose 3", ["tresivac"]],
      ["Diphtheria, tetanus, whooping cough and polio, second booster", []],
    ],
  },
  {
    id: "y9",
    age: "9 to 18 years",
    rows: [
      ["HPV, 2 doses, 6 months apart", ["gardasil9"], "From 9 to 14 years. Started after 15, it needs 3 doses. For boys over 15, ask Dr. Amreen."],
      ["Tdap", ["boostrix"], "At 10 years."],
      ["Td", [], "At 16 to 18 years."],
    ],
  },
  {
    id: "special",
    age: "Only for some children",
    lead: "Not every child needs these. Dr. Amreen will tell you if yours does.",
    rows: [
      ["Japanese encephalitis", ["jenvac"]],
      ["Meningococcal", ["menveo"], "For example before Umrah or Hajj travel. This brand is for age 2 years and above."],
      ["Rabies", ["rabivax"], "After an animal bite, do not wait for a slot. Get medical care the same day. More than one dose is needed; the price is for one."],
      ["Cholera", []],
    ],
  },
];

export const PHARMACY = { phone: "8519841154", phoneE164: "+918519841154" };

// The same fees as caspianhealthcare.in/vaccination.
export const GIVING_FEES = [
  ["Giving the first vaccine of the visit", 200],
  ["Each extra vaccine at the same visit", 100],
  ["Hepatitis B or rabies vaccine", 100],
];

export const PRICE_QUESTIONS = [
  {
    q: "What will I pay on the day?",
    a: "The MRP of each vaccine given, plus the fee for giving it: Rs 200 for the first vaccine of the visit and Rs 100 for each extra one. For hepatitis B and rabies vaccines the fee is Rs 100. A consultation with Dr. Amreen is Rs 500.",
  },
  {
    q: "Why does the same vaccine have different prices?",
    a: "Different companies make it, and each prints its own MRP. Dr. Amreen will help you choose, and it is fine to tell her your budget.",
  },
  {
    q: "Can my child get vaccines free?",
    a: "Yes. Government health centres give many of these vaccines free under the Universal Immunisation Programme. If your child has had some there, bring the card and we will continue from it.",
  },
  {
    q: "What if a vaccine is out of stock?",
    a: "Call Caspian Pharmacy on 8519841154 before you come. They can tell you if it is in today and order it for your visit.",
  },
];

const valid = (r) => r && Number(r.mrp) >= 20 && Number(r.mrp) <= 25000;

// Reads the pharmacy's public search and returns { key: { mrp, stock, on } }.
// Used by the API route and by the build step, so both read it the same way.
export async function readPrices(base) {
  const items = {};
  await Promise.all(
    Object.entries(BRANDS).map(async ([key, b]) => {
      try {
        const res = await fetch(`${base}?action=search&q=${encodeURIComponent(b.q)}`, {
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) return;
        const data = await res.json();
        const hits = (data.results || []).filter(
          (r) => (b.item instanceof RegExp ? b.item.test(r.name) : r.name === b.item) && valid(r)
        );
        const hit = hits.find((r) => r.in_stock === true) || hits[0];
        if (!hit || !data.updated) return;
        items[key] = { mrp: Number(hit.mrp), stock: hit.in_stock === true, on: data.updated };
      } catch {
        // one brand missing: the page keeps its last saved price and date
      }
    })
  );
  return items;
}

export const isFresh = (p, now) => !!p && now - Date.parse(p.on) < 30 * 86400000;

export const PRICE_SOURCE = "https://gjpbiiqkvzysmdpioexk.supabase.co/functions/v1/pharmacy";

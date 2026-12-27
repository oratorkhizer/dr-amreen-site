// Per-route title, description and canonical path.
// crumb: the short name used in the BreadcrumbList schema.
// pageType: schema.org page type (default WebPage). MedicalWebPage only on
//   pages that print "Medically reviewed by Dr. Amreen".
// updated: the date the page's content last changed (from full git history,
//   13 Dec 2026). The sitemap <lastmod> is this date or the newest commit to
//   the page's `sources`, whichever is later.
// sources: files whose last git commit counts as a content change
//   (scripts/build-routes.mjs). Shared data files that only change titles or
//   contact details are left out on purpose.
// ogImage: the page's own 1200x630 share card (default: the one in index.html).
// Used by <Seo /> at runtime AND by scripts/build-routes.mjs at build
// time so that crawlers and WhatsApp previews get the right head tags
// without running JavaScript.

export const ROUTES = [
  {
    path: "/",
    updated: "2026-12-17",
    crumb: "Home",
    sources: ["src/pages/Home.jsx", "src/components/Home", "src/data/homeQuestions.js"],
    title:
      "Pediatrician in Vijaynagar Colony, Hyderabad | Dr. Amreen, Evening OPD",
    description:
      "Child specialist near Masab Tank and Mehdipatnam. MBBS gold medallist, MD Pediatrics. Evening OPD Mon–Sat, 3–9 pm, ₹500. Free vaccine date planner. Book online.",
  },
  {
    path: "/about",
    updated: "2026-11-27",
    crumb: "About",
    pageType: "AboutPage",
    sources: ["src/pages/About.jsx"],
    title: "About Dr. Amreen, Pediatrician, Hyderabad",
    description:
      "Dr. Amreen, MBBS (Gandhi Medical College), MD Pediatrics (Osmania Medical College and Niloufer Hospital), FAGE Manipal. Gold medallist in MBBS. TGMC/FMR/04064.",
  },
  {
    path: "/pediatric-care",
    updated: "2026-11-03",
    crumb: "Pediatric care",
    sources: ["src/pages/PediatricCare.jsx"],
    title: "Pediatric Care at Caspian Healthcare, Hyderabad | Dr. Amreen",
    description:
      "What Dr. Amreen treats and how a visit works: newborn checks, growth, immunisation, nutrition, childhood illness and adolescent health. Consultation Rs 500.",
  },
  {
    path: "/child-health",
    updated: "2026-11-03",
    crumb: "Parent's guide to child health",
    pageType: "CollectionPage",
    sources: ["src/pages/ChildHealth.jsx"],
    title: "Parent's Guide to Child Health | Dr. Amreen, Hyderabad",
    description:
      "Plain guidance for parents on newborn care, feeding, immunisation, growth milestones and common childhood illnesses, and when to bring your child in.",
  },
  {
    path: "/contact",
    updated: "2026-11-04",
    crumb: "Contact",
    pageType: "ContactPage",
    sources: ["src/pages/Contact.jsx"],
    title: "Contact and Clinic Address | Dr. Amreen, Hyderabad",
    description:
      "Caspian Healthcare, 10-3-761/8, Opp. Post Office, Vijaynagar Colony, Hyderabad 500057. Phone 8919341154. OPD Monday to Saturday, 3 pm to 9 pm.",
  },
  {
    path: "/appointment",
    updated: "2026-11-03",
    crumb: "Book an appointment",
    sources: ["src/pages/Appointment.jsx"],
    title: "Book an Appointment with Dr. Amreen, Hyderabad",
    description:
      "Book Dr. Amreen online: pick a slot, get a confirmation and walk in at your time. Consultation Rs 500. OPD Monday to Saturday, 3 pm to 9 pm.",
  },
  {
    path: "/newborn-care",
    updated: "2026-11-03",
    crumb: "Newborn care",
    pageType: "MedicalWebPage",
    sources: ["src/home-pages/NewbornCare.jsx", "src/components/common/Article.jsx", "src/data/articles.js"],
    title: "Newborn Care: A Guide for New Parents | Dr. Amreen",
    description:
      "Feeding, sleep, weight gain, jaundice, cord care and the danger signs that need a doctor the same day. Written for parents in the first six weeks.",
  },
  {
    path: "/child-nutrition",
    updated: "2026-11-03",
    crumb: "Child nutrition",
    pageType: "MedicalWebPage",
    sources: ["src/home-pages/ChildNutrition.jsx", "src/components/common/Article.jsx", "src/data/articles.js"],
    title: "Child Nutrition: Feeding by Age | Dr. Amreen",
    description:
      "Exclusive breastfeeding, starting solids at six months, iron and calcium, fussy eating and what to do about weight that is not picking up.",
  },
  {
    path: "/vaccination-guide",
    updated: "2026-11-04",
    crumb: "Vaccination guide",
    pageType: "MedicalWebPage",
    sources: ["src/home-pages/VaccinationGuide.jsx", "src/components/common/Article.jsx", "src/data/articles.js", "src/data/vaccines.js", "src/components/common/VaccinePlanner.jsx"],
    title: "Childhood Vaccination Guide | Dr. Amreen, Hyderabad",
    description:
      "The IAP 2023 vaccine schedule, a planner that dates every visit from your child's birth date, missed doses, normal reactions and when to call.",
  },
  {
    path: "/growth-development",
    updated: "2026-11-04",
    crumb: "Growth and development",
    pageType: "MedicalWebPage",
    sources: ["src/home-pages/GrowthDevelopment.jsx", "src/components/common/Article.jsx", "src/data/articles.js", "src/data/growth.js", "src/components/common/GrowthCalculator.jsx", "src/components/common/MilestoneChecker.jsx"],
    title: "Growth and Development Milestones | Dr. Amreen",
    description:
      "Check your child on the WHO and IAP growth charts, tick off milestones from 2 months to 5 years, and know when a delay needs assessment.",
  },
  {
    path: "/childhood-illnesses",
    updated: "2026-11-03",
    crumb: "Common childhood illnesses",
    pageType: "MedicalWebPage",
    sources: ["src/home-pages/ChildhoodIllnesses.jsx", "src/components/common/Article.jsx", "src/data/articles.js"],
    title: "Common Childhood Illnesses | Dr. Amreen, Hyderabad",
    description:
      "Fever, cough and cold, loose motions, vomiting, ear pain and rashes. What usually settles at home and the warning signs that need a doctor now.",
  },
  {
    path: "/new-mothers",
    updated: "2026-11-04",
    crumb: "For new mothers",
    pageType: "MedicalWebPage",
    sources: ["src/pages/NewMothers.jsx"],
    title: "Expecting a Baby? Meet Your Pediatrician First | Dr. Amreen",
    description:
      "Meet Dr. Amreen in the last two months of pregnancy: feeding, first vaccines, jaundice, the first weeks at home, a six-week checklist and her book Dear Mama.",
  },
  {
    path: "/child-fever",
    ogImage: "/og/child-fever.jpg",
    updated: "2026-12-17",
    crumb: "Fever in a child",
    pageType: "MedicalWebPage",
    sources: ["src/data/topics.js", "src/components/common/TopicPage.jsx"],
    title: "Fever in a Child: What to Do, When to Go | Dr. Amreen",
    description:
      "What counts as a fever, what to do at home, how to give paracetamol by weight, and the signs that need a hospital. Under 3 months, go straight away.",
  },
  {
    path: "/loose-motions-in-children",
    ogImage: "/og/loose-motions-in-children.jpg",
    updated: "2026-12-17",
    crumb: "Loose motions in children",
    pageType: "MedicalWebPage",
    sources: ["src/data/topics.js", "src/components/common/TopicPage.jsx"],
    title: "Loose Motions in Children: ORS and Zinc | Dr. Amreen",
    description:
      "How much ORS to give by age, how to mix it, zinc for 14 days, what to feed, what to avoid, and the signs that need a hospital.",
  },
  {
    path: "/child-cough-cold",
    ogImage: "/og/child-cough-cold.jpg",
    updated: "2026-12-17",
    crumb: "Cough and cold in children",
    pageType: "MedicalWebPage",
    sources: ["src/data/topics.js", "src/components/common/TopicPage.jsx"],
    title: "Cough and Cold in Children: Need a Syrup? | Dr. Amreen",
    description:
      "Most coughs and colds settle in seven to ten days without antibiotics. Why not to buy a syrup under 5, what helps, and when to see a doctor.",
  },
  {
    path: "/child-constipation",
    ogImage: "/og/child-constipation.jpg",
    updated: "2026-12-17",
    crumb: "Constipation in children",
    pageType: "MedicalWebPage",
    sources: ["src/data/topics.js", "src/components/common/TopicPage.jsx"],
    title: "Constipation in Children: What Helps | Dr. Amreen",
    description:
      "Hard or painful stools, not only how often, mean constipation. What helps at home, why water alone is not enough, and when your child needs a doctor.",
  },
  {
    path: "/newborn-jaundice",
    ogImage: "/og/newborn-jaundice.jpg",
    updated: "2026-12-17",
    crumb: "Jaundice in a newborn",
    pageType: "MedicalWebPage",
    sources: ["src/data/topics.js", "src/components/common/TopicPage.jsx"],
    title: "Newborn Jaundice: What Is Normal? | Dr. Amreen, Hyderabad",
    description:
      "Mild yellowness in the first week is common. Know when it needs a check: on the first day, on the palms and soles, or still there after two weeks.",
  },
  {
    path: "/fussy-eater",
    ogImage: "/og/fussy-eater.jpg",
    updated: "2026-12-17",
    crumb: "Fussy eating",
    pageType: "MedicalWebPage",
    sources: ["src/data/topics.js", "src/components/common/TopicPage.jsx"],
    title: "My Child Does Not Eat: Fussy Eating Help | Dr. Amreen",
    description:
      "Most fussy eating is a phase. What works at the table, how much milk is too much, and when weight needs a doctor's check.",
  },
  {
    path: "/after-vaccination",
    ogImage: "/og/after-vaccine.jpg",
    updated: "2026-12-17",
    crumb: "After your child's vaccine",
    pageType: "MedicalWebPage",
    sources: ["src/data/topics.js", "src/components/common/TopicPage.jsx"],
    title: "Fever After Vaccination: What Is Normal | Dr. Amreen",
    description:
      "Sore arm, mild fever, a small lump: what is normal after a child's vaccine, how long it lasts, what helps, and the signs that need a hospital.",
  },
  {
    path: "/near-you",
    ogImage: "/og/near-you.jpg",
    updated: "2026-12-17",
    crumb: "Pediatrician near you",
    sources: ["src/pages/NearYou.jsx", "src/data/areas.js"],
    title: "Pediatrician Near Mehdipatnam, Masab Tank, Tolichowki",
    description:
      "Dr. Amreen, child specialist in Vijaynagar Colony. Road distance and evening drive time from eight areas nearby. OPD Monday to Saturday, 3 pm to 9 pm, Rs 500.",
  },
  {
    path: "/vaccine-prices",
    ogImage: "/og/vaccine-prices.jpg",
    updated: "2026-12-27",
    crumb: "Vaccine prices by age",
    sources: ["src/pages/VaccinePrices.jsx", "src/data/vaccinePrices.js"],
    title: "Child Vaccine Prices by Age, Hyderabad | Dr. Amreen",
    description:
      "Which vaccines are due from birth to 18 years, and the MRP per dose of each brand: 6-in-1, rotavirus, PCV, flu, typhoid, MMR, chickenpox, HPV and more.",
  },
];

export const NOT_FOUND = {
  path: null,
  title: "Page not found | Dr. Amreen, Pediatrician, Hyderabad",
  description:
    "This page does not exist. Find Dr. Amreen's clinic address, OPD timings and booking link at Caspian Healthcare, Vijaynagar Colony, Hyderabad.",
};

export const routeMeta = (pathname) =>
  ROUTES.find((route) => route.path === pathname) || NOT_FOUND;

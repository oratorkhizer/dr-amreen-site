// The questions answered on the home page, 17 December 2026. The same list is
// printed on the page (HomeAsk) and written as FAQPage data for search engines
// and AI assistants (scripts/build-routes.mjs), so the two can never differ.
//
// Every answer only repeats text Dr. Amreen has already approved in
// articles.js, Appointment.jsx and site.js. Change the approved text first,
// then this file. Never add a new medical fact here.

import { CLINIC, DOCTOR, OPD } from "./site.js";

export const HOME_QUESTIONS = [
  {
    q: "My child has a fever. When should I see a doctor?",
    a: "Under 3 months of age, any fever needs a hospital emergency department straight away. At any age, go at once if your child is very difficult to wake, is breathing fast or has a fit. Otherwise, in an older child, how they look and behave between fever spikes tells you more than the thermometer. See a doctor the same day if the fever has lasted more than three days, or comes with a rash or ear pain.",
    to: "/childhood-illnesses",
    link: "Fever, and the signs that need emergency care",
  },
  {
    q: "Does my child need an antibiotic for a cough or cold?",
    a: "Usually not. Most coughs and colds are viral and get better in seven to ten days without antibiotics. Saline nose drops, steam, fluids and rest do more than most syrups.",
    to: "/childhood-illnesses",
    link: "Common childhood illnesses",
  },
  {
    q: "We missed a vaccine. Do we have to start again?",
    a: "No. A missed dose does not mean starting again, and almost every schedule can be caught up. Bring the vaccination card, and we will work out the shortest safe way to get your child back on track.",
    to: "/vaccination-guide",
    link: "The vaccine schedule, and your child's dates",
  },
  {
    q: "How do I know my newborn is getting enough milk?",
    a: "Six or more wet nappies a day means your baby is getting enough. A newborn feeds eight to twelve times in twenty four hours, including at night. If feeding hurts, or the baby is not latching, ask for help early. Most latch problems are fixable.",
    to: "/newborn-care",
    link: "Newborn care, the first six weeks",
  },
  {
    q: "When can my baby start solid food?",
    a: "At six months, while you continue breastfeeding. Start with two to three spoons of soft, mashed home food once a day, and build up. Give one new food at a time, for two to three days.",
    to: "/child-nutrition",
    link: "Feeding by age",
  },
  {
    q: `When can I see ${DOCTOR.name}, and what does it cost?`,
    a: `${OPD.days}, ${OPD.hours.replace(" – ", " to ")}, at ${CLINIC.name}, ${CLINIC.addressLine2}. ${OPD.closed}. The consultation is Rs ${DOCTOR.consultationFee}, paid at reception. Book online. If your child is unwell during OPD hours, do not wait for a slot: come in, or call reception on ${CLINIC.phone}.`,
    to: "/appointment",
    link: "Booking, and what to bring",
  },
];

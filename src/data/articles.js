// Parent's Corner articles. Plain English, short sentences, written for
// parents. Reviewed and approved by Dr. Amreen before publishing.
//
// redFlags.emergency marks a list that contains true emergencies. Caspian
// Healthcare has no paediatric emergency and no children's inpatient ward, so
// those boxes must send parents to a hospital emergency department, never to
// the clinic alone. Do not remove that distinction.

import { VISITS, OPTIONAL_NOTE } from "./vaccines";

export const ARTICLES = {
  "newborn-care": {
    eyebrow: "Parent's Corner",
    title: "Newborn care",
    titleAccent: "the first six weeks.",
    intro:
      "The first few weeks with a new baby bring more questions than any other stage. Most of what worries parents is normal. A few things are not. This page explains both.",
    sections: [
      {
        heading: "Feeding",
        paragraphs: [
          "Breast milk alone is enough for the first six months. No water, no honey, no top feed unless a doctor has advised it.",
          "A newborn feeds eight to twelve times in twenty four hours, including at night. Feed on demand rather than by the clock in the early weeks.",
        ],
        list: [
          "Six or more wet nappies a day means your baby is getting enough milk.",
          "Babies lose a little weight in the first week and regain their birth weight by about two weeks.",
          "If feeding hurts, or the baby is not latching, ask for help early. Most latch problems are fixable.",
        ],
      },
      {
        heading: "Sleep and safety",
        paragraphs: [
          "Newborns sleep sixteen to eighteen hours a day, in short stretches. Waking through the night is normal at this age.",
        ],
        list: [
          "Put your baby to sleep on the back, on a firm flat surface.",
          "Keep pillows, soft toys and loose bedding out of the sleeping space.",
          "Do not let anyone smoke near the baby.",
        ],
      },
      {
        heading: "Cord care and skin",
        paragraphs: [
          "Keep the cord stump clean and dry. Nothing needs to be applied to it. It usually falls off between five and fifteen days.",
          "Mild yellowness of the skin in the first week is common and often settles on its own. Yellowness that appears on the first day, spreads to the palms and soles, or is still there after two weeks needs to be checked.",
        ],
      },
      {
        heading: "Visits to the clinic",
        paragraphs: [
          "Plan a check within the first week, then again at six weeks along with the first set of vaccines. At each visit we weigh the baby, check feeding and jaundice, and answer whatever has come up at home.",
        ],
      },
    ],
    redFlags: {
      emergency: true,
      now: {
        title: "Go to a hospital emergency department now if your baby",
        items: [
          "Is unusually drowsy, floppy or difficult to wake",
          "Is breathing fast, grunting, or the chest is pulling in",
          "Has a fever, or feels cold to touch",
        ],
      },
      title: "See a doctor the same day if your baby",
      items: [
        "Is feeding poorly, or refuses feeds",
        "Has yellow skin on the palms and soles",
        "Has fewer wet nappies than usual, or a swollen or red cord stump",
      ],
    },
  },

  "child-nutrition": {
    eyebrow: "Parent's Corner",
    title: "Child nutrition",
    titleAccent: "feeding by age.",
    intro:
      "What a child eats in the first five years shapes their growth, immunity and eating habits for life. Here is what changes at each stage.",
    sections: [
      {
        heading: "Birth to six months",
        paragraphs: [
          "Only breast milk. Nothing else, not even water, in most climates and situations. If breast milk is not possible, use a formula your paediatrician has advised.",
          "Before one year: no honey, and no cow's milk as the main drink.",
        ],
      },
      {
        heading: "Six months onwards: starting solids",
        paragraphs: [
          "Start soft, mashed home food at six months while continuing breastfeeding. Begin with two to three spoons once a day and build up.",
        ],
        list: [
          "Give one new food at a time, for two to three days, so you can spot what does not suit.",
          "Make the food thick enough to stay on a spoon. Watery khichdi or dal fills the stomach without giving enough energy.",
          "Add a little ghee or oil for energy. Add egg, dal, curd, paneer, chicken or fish for protein.",
          "By one year, most children eat three meals and two snacks from the family pot.",
        ],
      },
      {
        heading: "Iron, calcium and vitamin D",
        paragraphs: [
          "Iron deficiency is the most common nutrition problem we see in Indian children. Meat, fish, egg, dal, ragi and green leafy vegetables all help. Vitamin C from citrus fruit or amla helps iron absorption.",
          "Milk matters, but too much of it crowds out iron rich food. After one year, about 500 ml of milk a day is usually enough.",
        ],
      },
      {
        heading: "The fussy eater",
        paragraphs: [
          "Most fussy eating is a phase, not a disease. Children eat when they are hungry, and their appetite goes up and down with growth.",
        ],
        list: [
          "Fix meal timings. Stop grazing on biscuits and juice between meals.",
          "Offer the food, then leave it. Forcing, chasing and screen time at meals all make it worse.",
          "Serve small portions. A second helping feels like a win for both of you.",
          "Junk food and sweet drinks kill appetite for real food. Keep them occasional.",
        ],
      },
    ],
    redFlags: {
      emergency: false,
      title: "Bring your child in if",
      items: [
        "Weight has not increased for three months or more",
        "Your child is losing weight",
        "There is constant tiredness, breathlessness or unusual paleness",
        "Feeding is refused for more than a day, or there is choking or vomiting with feeds",
        "Your child is over six months and still not accepting any solid food",
      ],
    },
  },

  "vaccination-guide": {
    eyebrow: "Parent's Corner",
    title: "Vaccination",
    titleAccent: "what is due, and when.",
    intro:
      "Vaccines are the simplest thing you can do for your child's health. This is the schedule we follow, the Indian Academy of Pediatrics (IAP) 2023 schedule. Your child's exact plan is confirmed at the clinic.",
    sections: [
      {
        heading: "The schedule, in outline",
        list: VISITS.map(
          (visit) => `${visit.age}: ${visit.vaccines.join("; ")}.`
        ),
        paragraphs: [
          "After the two flu doses at 6 and 7 months, give a flu vaccine every year before the monsoon, up to 5 years of age.",
          OPTIONAL_NOTE,
          "Bring the vaccination card to every visit, including visits for illness. We update it each time. The planner below works out the exact date of each visit from your child's date of birth.",
        ],
      },
      {
        heading: "If a dose has been missed",
        paragraphs: [
          "A missed dose does not mean starting again. Almost every schedule can be caught up. Bring the card and we will work out the shortest safe way to get your child back on track.",
        ],
      },
      {
        heading: "After a vaccine",
        paragraphs: [
          "Mild fever, a sore or slightly swollen injection site, and a fussy or sleepy day are all normal and settle within one to two days.",
        ],
        list: [
          "A cold compress on the injection site helps.",
          "Give paracetamol only in the dose advised for your child's weight.",
          "Keep feeding normally. Extra feeds are fine.",
        ],
      },
      {
        heading: "When a vaccine can wait",
        paragraphs: [
          "A mild cold, cough or loose motions are not reasons to postpone a vaccine. A high fever or a serious illness on the day is. If your child is unwell on the day of a vaccine, call the clinic and we will advise.",
        ],
      },
    ],
    redFlags: {
      emergency: true,
      now: {
        title: "After a vaccine, go to a hospital emergency department now if your child has",
        items: [
          "A fit or seizure",
          "Swelling of the face or lips, or difficulty breathing",
          "Unusual drowsiness, or is difficult to wake",
        ],
      },
      title: "Get medical advice the same day if your child has",
      items: [
        "Fever above 102°F, or fever lasting more than two days",
        "Continuous crying for more than three hours",
        "A spreading rash",
      ],
    },
  },

  "growth-development": {
    eyebrow: "Parent's Corner",
    title: "Growth and development",
    titleAccent: "what to expect, and when.",
    intro:
      "Children grow along their own curve and reach milestones at their own pace. What matters is the direction of travel, not a single reading. Here is a guide to both.",
    sections: [
      {
        heading: "Growth",
        paragraphs: [
          "At every visit we plot weight, height and, in the early months, head circumference on a growth chart. One measurement says very little. The line those measurements make over time says a great deal.",
        ],
        list: [
          "Babies usually double their birth weight by five months and treble it by one year.",
          "A child who is small but growing steadily along their own curve is usually fine.",
          "A child who was growing well and then flattens off or drops needs assessment, whatever the actual number is.",
        ],
      },
      {
        heading: "Movement",
        list: [
          "3 months: holds the head steady, smiles back at you.",
          "6 months: rolls over, sits with support, reaches for objects.",
          "9 months: sits without support, transfers a toy from hand to hand.",
          "12 months: pulls to stand, may take first steps, uses thumb and finger to pick up small things.",
          "18 months: walks well, climbs, scribbles.",
          "2 years: runs, kicks a ball, walks up stairs.",
        ],
      },
      {
        heading: "Speech and social development",
        list: [
          "6 months: babbles, turns to a voice.",
          "12 months: one or two words with meaning, responds to their name, waves bye.",
          "18 months: several words, points at what they want.",
          "2 years: joins two words together, follows simple instructions.",
          "3 years: short sentences, and speech that people outside the family can understand.",
        ],
        paragraphs: [
          "Screen time slows speech. Under two years, keep it at zero. Talking, reading and playing with your child does more for speech than any app.",
        ],
      },
    ],
    redFlags: {
      emergency: false,
      title: "Ask for an assessment if your child",
      items: [
        "Is not holding the head steady by 4 months",
        "Is not sitting without support by 9 months",
        "Is not walking by 18 months",
        "Has no meaningful words by 18 months, or no two word phrases by 2 years",
        "Does not make eye contact, respond to their name, or show interest in other children",
        "Has lost a skill they previously had",
      ],
    },
  },

  "childhood-illnesses": {
    eyebrow: "Parent's Corner",
    title: "Common childhood illnesses",
    titleAccent: "what settles, and what does not.",
    intro:
      "Young children get six to eight infections a year, and most settle on their own. Knowing which ones do not is the useful part.",
    sections: [
      {
        heading: "Fever",
        paragraphs: [
          "Fever is the body fighting an infection. It is a sign, not the illness. How your child looks and behaves between fever spikes tells you more than the thermometer reading.",
        ],
        list: [
          "Keep fluids going. Dehydration causes more trouble than the fever itself.",
          "Use paracetamol in the dose advised for your child's weight, not their age.",
          "Do not use aspirin. Do not combine fever medicines without advice.",
          "Any fever in a baby under three months needs a hospital emergency department straight away.",
        ],
      },
      {
        heading: "Cough and cold",
        paragraphs: [
          "Most coughs and colds are viral and get better in seven to ten days without antibiotics. Antibiotics do not work on viruses, and using them when they are not needed makes them less useful later, when your child really needs them.",
          "Saline nose drops, steam, fluids and rest do more than most syrups. Cough syrups are not advised for young children.",
        ],
      },
      {
        heading: "Loose motions and vomiting",
        paragraphs: [
          "The treatment is fluid, not medicine to stop the motions. ORS and zinc, given properly, are what prevent a child from becoming seriously ill.",
        ],
        list: [
          "Give ORS after every loose stool, in small frequent sips.",
          "Keep breastfeeding or normal feeding going. Do not starve a child with diarrhoea.",
          "Zinc for fourteen days shortens the illness and reduces the next episode.",
        ],
      },
      {
        heading: "Ear pain, throat pain and rashes",
        paragraphs: [
          "Ear pain with fever, a sore throat that makes swallowing difficult, or a rash with fever should be examined rather than treated at home. Some of these need antibiotics and some do not, and the difference is not something you can judge from outside.",
        ],
      },
    ],
    redFlags: {
      emergency: true,
      now: {
        title: "Go to a hospital emergency department now if your child",
        items: [
          "Is under 3 months and has any fever",
          "Is breathing fast, or the chest is pulling in with each breath",
          "Is drowsy, floppy, confused, or very difficult to wake",
          "Has a fit or seizure",
          "Is not passing urine, has no tears when crying, or has a dry mouth",
          "Has a rash that does not fade when you press a glass against it",
          "Has blood in the stool or vomit, or green vomiting",
        ],
      },
      title: "See a doctor the same day if your child",
      items: [
        "Has had a fever for more than three days without improving",
        "Has ear pain with fever, or a sore throat that makes swallowing hard",
        "Has a rash with fever",
      ],
    },
  },
};

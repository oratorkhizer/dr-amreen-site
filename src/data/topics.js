// One-question pages, 17 December 2026. Parents search for one worry at a time,
// and the broad guides in articles.js were too wide for Google to show.
//
// WHERE THE WORDS COME FROM. Six of the pages repeat text Dr. Amreen had already
// reviewed: src/data/articles.js, and the Caspian Healthcare instruction sheets
// child-fever, child-loose-motions, child-medicines and after-vaccination
// (caspianhealthcare.in/instructions). child-constipation was written from
// published guidance and approved as a draft.
//
// APPROVED. Dr. Khizer passed on the approval of all seven pages on 17 Dec 2026,
// so each carries reviewed: true and MedicalWebPage in routes.js. Any change to
// the medical words needs a fresh approval. A new page starts without
// reviewed: true (it then says it is put together from reviewed guides).
//
// Paracetamol amounts are NOT printed here on purpose. The weight table lives in
// one place, the instruction sheet, and these pages link to it.
//
// Caspian has no children's emergency and no children's ward: the red box must
// always send parents to a hospital emergency department.

const SHEET = "https://www.caspianhealthcare.in/instructions/";

export const TOPICS = {
  "child-fever": {
    photo: "child-fever",
    photoAlt: "A mother reading a thermometer beside her young son",
    reviewed: true,
    eyebrow: "Parents ask",
    title: "Fever in a child",
    titleAccent: "what to do, and when to go.",
    intro:
      "Fever is the body fighting an infection. How your child looks and behaves matters more than the number on the thermometer.",
    short: [
      ["What counts as a fever?", "37.5 °C (99.5 °F) or more in the armpit, on a digital thermometer."],
      ["When is it an emergency?", "Any fever in a baby under 3 months. At any age, if your child is hard to wake, breathing fast, or has a fit."],
      ["When should a doctor see my child the same day?", "If the fever has lasted more than 3 days, reaches 40 °C (104 °F), or has come back after a day without it. In a baby of 3 to 6 months, at 39 °C (102.2 °F)."],
      ["What helps at home?", "Fluids often, light cotton clothes, rest, and paracetamol by weight if your child is uncomfortable."],
    ],
    sections: [
      {
        heading: "What to do at home",
        list: [
          "Offer fluids often: water, breast milk, ORS, coconut water or soup. Food can wait, fluids cannot.",
          "Dress your child in light cotton clothes and keep the room airy.",
          "Let your child rest, and check on them at night.",
        ],
      },
      {
        heading: "Paracetamol: go by weight, not age",
        paragraphs: [
          "Give it when your child is uncomfortable, not only to bring the number down. Leave 4 to 6 hours between doses, never less than 4, and give no more than 4 doses in 24 hours.",
          "Read the strength on your bottle every time. Drops are several times stronger than syrup. Measure with an oral syringe marked in ml, never a kitchen spoon.",
          "A baby under 2 months, or under 4 kg, gets paracetamol only on a doctor's advice. Many cough and cold syrups also contain paracetamol, so read the label.",
        ],
        link: { href: `${SHEET}child-fever`, label: "The dose chart by weight, to print or save" },
      },
      {
        heading: "Please avoid",
        list: [
          "Sponging with cold water or ice, or wrapping your child in blankets.",
          "Aspirin, unless a children's doctor has prescribed it. Nimesulide is banned for children under 12.",
          "Ibuprofen or mefenamic acid, unless a doctor has advised it for this illness. Ibuprofen is dangerous in dengue and in a dehydrated child.",
          "Two fever medicines together.",
        ],
      },
      {
        heading: "If your child has a fit with fever",
        paragraphs: [
          "Lay your child on their side on the floor, away from anything hard. Put nothing in the mouth and do not hold them down. Note the time. If it lasts more than 5 minutes, call 108.",
          "After a first fit, take your child to a hospital at once, even if the fit has stopped. Fits with fever happen in some children between 6 months and 5 years.",
        ],
      },
    ],
    redFlags: {
      emergency: true,
      now: {
        title: "Go to a hospital emergency department now if your child",
        items: [
          "Is under 3 months and has any fever",
          "Is drowsy, limp, hard to wake, or does not respond to you",
          "Is breathing fast or with difficulty, or grunting with each breath",
          "Has a fit",
          "Has a rash that does not fade when you press a glass on it",
          "Has a stiff neck, or a bulging soft spot on the head",
          "Is not drinking at all, or vomits everything",
          "Has passed no urine for 6 to 8 hours",
          "Has cold hands and feet while the body is hot, or pale, blotchy or blue skin",
          "Is bleeding from the nose or gums, or has black stools",
          "Cries without stopping and cannot be comforted",
        ],
      },
      title: "See a doctor the same day if",
      items: [
        "The fever has lasted more than 3 days",
        "It is 40 °C (104 °F) or more, or 39 °C (102.2 °F) or more at 3 to 6 months",
        "There is a rash, ear pain, pain on passing urine, or a sore throat that makes swallowing hard",
        "The fever went away for a day and has come back",
        "You are worried. A parent's worry is a good enough reason.",
      ],
    },
    related: ["loose-motions-in-children", "child-cough-cold", "childhood-illnesses"],
  },

  "loose-motions-in-children": {
    photo: "loose-motions-in-children",
    photoAlt: "A mother giving her young daughter sips from a spoon",
    reviewed: true,
    eyebrow: "Parents ask",
    title: "Loose motions in children",
    titleAccent: "ORS, zinc and food.",
    intro:
      "The treatment is fluid, not a medicine to stop the motions. ORS and zinc, given properly, are what keep a child from becoming seriously ill.",
    short: [
      ["How much ORS?", "After each loose motion: 50 to 100 ml under 2 years, 100 to 200 ml from 2 to 10 years, and as much as they want over 10."],
      ["What if my child vomits it?", "Wait 10 minutes, then start again slowly: a spoonful every 2 to 3 minutes. Most children keep it down this way."],
      ["Should I stop food or milk?", "No. Continue breastfeeding, more often than usual, and give normal home food in small, frequent amounts."],
      ["When is it an emergency?", "If your child is drowsy, cannot drink, vomits everything, or passes no urine for 6 to 8 hours."],
    ],
    sections: [
      {
        heading: "Mixing ORS the right way",
        list: [
          "Buy ORS that says WHO formula on the pack. Sweet \"energy\" or \"electrolyte\" drinks are not ORS and can make loose motions worse.",
          "Mix the whole packet in the amount of clean drinking water printed on it: a large packet (about 21 g) in 1 litre, a small one (about 4 g) in 200 ml. Use boiled and cooled water if you can.",
          "Do not add sugar, and do not use part of a packet.",
          "Keep it covered. Throw away what is left after 24 hours and make fresh.",
        ],
      },
      {
        heading: "Zinc for 14 days",
        paragraphs: [
          "From 6 months: 20 mg once a day. From 2 to 6 months: 10 mg once a day. Give all 14 days, even after the motions stop. It shortens this illness and protects against the next one.",
          "A baby under 6 months with loose motions should be seen by a doctor the same day.",
        ],
      },
      {
        heading: "Keep feeding",
        paragraphs: [
          "Khichdi, curd rice, dal and banana are all good. Give one extra meal a day for one to two weeks after recovery.",
          "Wash hands with soap after the toilet or changing a nappy, and before preparing food.",
        ],
      },
      {
        heading: "Please avoid",
        list: [
          "Medicines that stop motions. They are not safe for children.",
          "Antibiotics, unless a doctor prescribes them.",
          "Soft drinks, packaged juice, sweet tea, and glucose water alone.",
          "Stopping food to rest the stomach.",
        ],
        link: { href: `${SHEET}child-loose-motions`, label: "The same advice as a sheet, to print or save" },
      },
    ],
    redFlags: {
      emergency: true,
      now: {
        title: "Go to a hospital emergency department now if",
        items: [
          "Your child is drowsy, limp, confused or difficult to wake",
          "Your child has a fit",
          "Your baby is under 3 months and has any fever",
          "Your child cannot drink or breastfeed, or vomits everything",
          "The eyes are sunken, the mouth is very dry, or there are no tears",
          "There has been no urine for 6 to 8 hours",
          "There is blood in the stool or vomit, or the vomit is green",
          "The stomach is swollen, or there is constant pain",
          "There is a fever of 39 °C or more, or fast or difficult breathing",
        ],
      },
      title: "See a doctor the same day if",
      items: [
        "Your baby is under 6 months old",
        "Your child is very thirsty and drinks quickly, or is restless and cranky",
        "The loose motions last more than 7 days. Beyond 14 days always needs tests.",
        "Your child is not getting better",
      ],
    },
    related: ["child-fever", "fussy-eater", "childhood-illnesses"],
  },

  "child-cough-cold": {
    photo: "child-cough-cold",
    photoAlt: "A father sitting with his young daughter, who is sipping water",
    reviewed: true,
    eyebrow: "Parents ask",
    title: "Cough and cold in children",
    titleAccent: "do you need a syrup?",
    intro:
      "Young children get six to eight infections a year, and most settle on their own. Most coughs and colds are viral and get better in seven to ten days.",
    short: [
      ["Does my child need an antibiotic?", "Usually not. Antibiotics do not work on viruses, and using them when they are not needed makes them less useful later."],
      ["Which cough syrup should I buy?", "Please do not buy one for a child under 5. Under 2 years, cough and cold syrups are not to be given at all."],
      ["What helps?", "Saline nose drops, fluids and rest do more than most syrups."],
      ["When is it an emergency?", "If your child is breathing fast, or the chest pulls in with each breath."],
    ],
    sections: [
      {
        heading: "What helps at home",
        list: [
          "Saline nose drops to clear the nose.",
          "Fluids often, and breast milk as usual for a baby.",
          "Rest.",
        ],
      },
      {
        heading: "Why we are careful with syrups",
        paragraphs: [
          "Many cough and cold syrups also contain paracetamol. Given along with a fever medicine, your child can get it twice without your knowing. Read the label.",
          "Do not give honey to a baby under 1 year.",
        ],
      },
      {
        heading: "Ear pain or throat pain with the cold",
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
          "Is breathing fast, grunting, or the chest is pulling in with each breath",
          "Has pale, blotchy or blue skin",
          "Is not drinking at all, or vomits everything",
          "Is under 3 months and has any fever",
          "Is drowsy, floppy, confused, or very difficult to wake",
          "Has a fit",
          "Has a rash that does not fade when you press a glass on it",
          "Is not passing urine, has no tears when crying, or has a dry mouth",
        ],
      },
      title: "See a doctor the same day if your child",
      items: [
        "Has had a fever for more than three days",
        "Has ear pain with fever, or a sore throat that makes swallowing hard",
        "Has a rash with fever",
      ],
    },
    related: ["child-fever", "childhood-illnesses", "vaccination-guide"],
  },

  "child-constipation": {
    photo: "child-constipation",
    photoAlt: "A young girl choosing a piece of papaya beside her mother",
    reviewed: true,
    eyebrow: "Parents ask",
    title: "Constipation in children",
    titleAccent: "what helps, and when to come.",
    intro:
      "Constipation is common in children, and most children who have it have no underlying disease. Hard stool hurts, so the child holds it in, and it becomes harder still. Breaking that circle is the treatment.",
    short: [
      ["Is my child constipated?", "Look at how hard the stool is, not only how often it comes. Hard, dry or painful stools mean yes."],
      ["My breastfed baby has not passed stool for days. Is that constipation?", "Usually not, if your baby takes only breast milk, is growing well and the stool is soft."],
      ["Will more water fix it?", "Not by itself. Your child needs enough water every day, but extra water alone does not treat constipation."],
      ["Can I buy a laxative?", "Please ask a doctor first. The right medicine and dose depend on age and weight."],
    ],
    sections: [
      {
        heading: "What helps at home",
        list: [
          "Seat your child on the toilet after meals, for about 5 minutes, without hurry and without scolding.",
          "Give a footstool, so the feet rest flat and the knees are up.",
          "Offer fruit, vegetables, dal and whole grains every day.",
          "Keep milk to about 500 ml a day after one year, so that it does not replace food.",
          "If toilet training has become a struggle, pause it for a while.",
          "Praise the sitting, not only the result.",
        ],
      },
      {
        heading: "If a doctor prescribes a medicine",
        paragraphs: [
          "Give it for as long as the doctor has advised, even after the stools become soft. Treatment often takes months, and stopping early is a common reason for constipation to return.",
        ],
      },
    ],
    redFlags: {
      emergency: true,
      now: {
        title: "Go to a hospital emergency department now if your child",
        items: [
          "Has green vomiting",
          "Has a swollen, tight or very painful stomach",
          "Is drowsy, or cannot keep anything down",
        ],
      },
      title: "See a doctor if",
      items: [
        "Your baby is under 6 months old",
        "Your baby passed the first stool more than 48 hours after birth",
        "There is blood with the stool",
        "Your child is not gaining weight",
        "Stool leaks into the underwear",
        "It has not improved with these steps in two weeks",
      ],
    },
    related: ["fussy-eater", "child-nutrition", "loose-motions-in-children"],
  },

  "newborn-jaundice": {
    photo: "newborn-jaundice",
    photoAlt: "A mother holding her sleeping newborn near a window",
    reviewed: true,
    eyebrow: "Parents ask",
    title: "Jaundice in a newborn",
    titleAccent: "what is normal, what is not.",
    intro:
      "Mild yellowness of the skin in the first week is common, and often settles on its own. The day it starts, and how far it spreads, tell you when it needs to be checked.",
    short: [
      ["Is it normal?", "Mild yellowness in the first week is common and often settles on its own."],
      ["When does it need checking?", "If it appears on the first day, spreads to the palms and soles, or is still there after two weeks."],
      ["Is my baby getting enough milk?", "Six or more wet nappies a day means yes."],
      ["When is it an emergency?", "If your baby is unusually drowsy, floppy or difficult to wake, is breathing fast or grunting, has a fever, or feels cold to touch."],
    ],
    sections: [
      {
        heading: "Feeding in the first weeks",
        paragraphs: [
          "A newborn feeds eight to twelve times in twenty four hours, including at night. Feed on demand rather than by the clock. Breast milk alone is enough: no water, no honey, and no top feed unless a doctor has advised it.",
          "If feeding hurts, or the baby is not latching, ask for help early. Most latch problems are fixable.",
        ],
      },
      {
        heading: "The first check",
        paragraphs: [
          "Plan a visit within the first week, then again at six weeks with the first set of vaccines. At each visit we weigh the baby, check feeding and jaundice, and answer whatever has come up at home.",
          "Babies lose a little weight in the first week and regain their birth weight by about two weeks.",
          "If the yellowness is still there after two weeks, bring your baby in for a check.",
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
        "Turned yellow on the first day of life",
        "Has yellow skin on the palms and soles",
        "Is feeding poorly, or refuses feeds",
        "Has fewer wet nappies than usual, or a swollen or red cord stump",
      ],
    },
    related: ["newborn-care", "new-mothers", "vaccination-guide"],
  },

  "fussy-eater": {
    photo: "fussy-eater",
    photoAlt: "A young boy looking at his plate while his mother eats beside him",
    reviewed: true,
    eyebrow: "Parents ask",
    title: "My child does not eat",
    titleAccent: "help for fussy eating.",
    intro:
      "Most fussy eating is a phase, not a disease. Children eat when they are hungry, and their appetite goes up and down with growth.",
    short: [
      ["Is it normal?", "Usually yes. A child who is small but growing steadily along their own curve is usually fine."],
      ["Should I force a little more?", "No. Forcing, chasing and screen time at meals all make it worse."],
      ["How much milk is too much?", "After one year, about 500 ml a day is usually enough. More than that crowds out iron rich food."],
      ["When should a doctor see my child?", "If weight has not increased for three months or more, or your child is losing weight."],
    ],
    sections: [
      {
        heading: "What works at the table",
        list: [
          "Fix meal timings. Stop grazing on biscuits and juice between meals.",
          "Offer the food, then leave it.",
          "Serve small portions. A second helping feels like a win for both of you.",
          "Junk food and sweet drinks kill appetite for real food. Keep them occasional.",
        ],
      },
      {
        heading: "Make the small amounts count",
        paragraphs: [
          "Add a little ghee or oil for energy. Add egg, dal, curd, paneer, chicken or fish for protein. Make the food thick enough to stay on a spoon: watery khichdi or dal fills the stomach without giving enough energy.",
          "Iron deficiency is the most common nutrition problem we see in Indian children. Meat, fish, egg, dal, ragi and green leafy vegetables all help. Vitamin C from citrus fruit or amla helps iron absorption.",
        ],
      },
      {
        heading: "Look at the line, not one reading",
        paragraphs: [
          "One weight says very little. The line that weights make over time says a great deal. A child who was growing well and then flattens off or drops needs assessment, whatever the actual number is. You can plot your child's weight and height on the growth charts on this site.",
        ],
        link: { to: "/growth-development#growth-heading", label: "Check your child on the growth chart" },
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
    related: ["child-nutrition", "growth-development", "loose-motions-in-children"],
  },

  "after-vaccination": {
    photo: "after-vaccine",
    photoAlt: "A mother cuddling her baby after a vaccine",
    reviewed: true,
    eyebrow: "Parents ask",
    title: "After your child's vaccine",
    titleAccent: "what is normal.",
    intro:
      "A sore spot, a mild fever and a sleepy day are common and settle quickly. Serious allergic reactions are very rare, and almost always happen within the first 30 minutes, which is why we ask you to wait at the clinic for that time.",
    short: [
      ["Is fever after a vaccine normal?", "Yes. Mild fever, fussiness and sleepiness are common in the first 1 to 2 days. Even so, a baby under 3 months with fever should be seen by a doctor the same day."],
      ["There is a small lump. Is that a problem?", "No. A small, firm lump at the injection site can last a few weeks and is harmless."],
      ["Should I give paracetamol before the vaccine?", "No, unless the doctor asks you to. It can reduce how well some vaccines work."],
      ["When is it an emergency?", "Difficulty breathing, swelling of the face or lips, a fit, a child who is limp or hard to wake, or a fever of 40 °C (104 °F) or more."],
    ],
    sections: [
      {
        heading: "What you may see, and when",
        list: [
          "Pain, redness or swelling at the spot: the first 2 to 3 days.",
          "Mild fever, irritability, sleepiness, feeding a little less: the first 1 to 2 days.",
          "After measles or MMR: fever, sometimes with a mild rash, 7 to 12 days later, for 1 to 2 days.",
          "After BCG: a small pimple at 2 to 3 weeks, which may open and crust. It heals by 6 to 12 weeks and leaves a small scar.",
        ],
      },
      {
        heading: "What helps",
        list: [
          "Feed your baby more often, and hold and comfort them.",
          "Put a clean, cool, damp cloth on the sore area.",
          "Give paracetamol only if there is fever or clear pain, in the dose your doctor wrote.",
        ],
        link: { href: `${SHEET}after-vaccination`, label: "The same advice as a sheet, to print or save" },
      },
      {
        heading: "Please avoid",
        list: [
          "Rubbing or massaging the spot.",
          "Oil, balm, turmeric or a hot pack.",
          "Putting anything on the BCG spot, or covering it.",
        ],
      },
      {
        heading: "A baby under 3 months with fever after a vaccine",
        paragraphs: [
          "Mild fever in the first two days is common after the 6, 10 and 14 week vaccines. Even so, have a baby this young seen by a doctor the same day. Do not give paracetamol to a baby under 2 months without a doctor's advice.",
        ],
      },
      {
        heading: "Before the next vaccine",
        paragraphs: [
          "Bring the vaccination card to every visit, and tell the doctor if there was a strong reaction this time. A late dose still counts: the course does not start again.",
        ],
      },
    ],
    redFlags: {
      emergency: true,
      now: {
        title: "Go to a hospital emergency department now if there is",
        items: [
          "Difficult or noisy breathing",
          "Swelling of the lips, face or tongue, or raised itchy patches over the body",
          "A child who is pale, limp, unusually drowsy or difficult to wake",
          "A fit",
          "Fever of 40 °C (104 °F) or more",
          "A baby under 3 months with fever who is also feeding poorly, drowsy or breathing fast, or with any fever after the first two days",
          "After rotavirus drops: blood in the stool, repeated vomiting, or crying in spasms with the legs drawn up",
          "Crying without stopping for more than 3 hours",
          "Swelling of the whole arm or leg, or redness larger than 5 cm that is still growing after 3 days",
        ],
      },
      title: "See a doctor the same day if",
      items: [
        "Your baby is under 3 months and has a mild fever in the first two days after the vaccine",
        "The fever is above 102 °F, or lasts more than two days",
        "There is a spreading rash",
      ],
    },
    related: ["vaccination-guide", "child-fever", "newborn-care"],
  },
};

// Plain question-and-answer list for FAQPage data (scripts/build-routes.mjs).
export const topicFaq = (key) => (TOPICS[key]?.short || []).map(([q, a]) => ({ q, a }));

export const TOPIC_LINKS = Object.entries(TOPICS).map(([key, t]) => ({ to: `/${key}`, label: t.title }));

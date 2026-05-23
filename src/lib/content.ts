import { business } from "./business";

export interface NavLink {
  name: string;
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface Doula {
  slug: string;
  name: string;
  role: string;
  location: string;
  image: ImageRef;
  certifications: string[];
  pronoun: "none";
  shortBio: string;
  longBio: string[];
  specialties: string[];
  languages: string[];
  trained: string;
  joinedYear: string;
  availability: string;
  quote: string;
}

export interface Care {
  slug: string;
  name: string;
  cadence: string;
  description: string;
  inclusions: string[];
  startingPrice: string;
  icon: "moon" | "sun" | "leaf" | "bowl";
}

export interface SiteContent {
  nav: { links: NavLink[]; cta: NavLink };
  hero: {
    eyebrow: string;
    headline: string;
    subhead: string;
    image: ImageRef;
    badges: { value: string; label: string }[];
  };
  manifesto: {
    label: string;
    title: string;
    body: string[];
  };
  care: {
    label: string;
    heading: string;
    intro: string;
    items: Care[];
  };
  doulas: {
    label: string;
    heading: string;
    body: string;
    list: Doula[];
  };
  rhythm: {
    label: string;
    heading: string;
    days: { range: string; title: string; body: string }[];
  };
  voices: {
    label: string;
    heading: string;
    items: { quote: string; family: string; weeks: string }[];
  };
  faq: {
    label: string;
    heading: string;
    items: { q: string; a: string }[];
  };
  inquire: {
    label: string;
    heading: string;
    body: string;
  };
  footer: { copyright: string; links: NavLink[]; address: string };
  metadata: { title: string; description: string; ogImage: string };
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "Our work", href: "#manifesto" },
      { name: "Care", href: "#care" },
      { name: "Doulas", href: "#doulas" },
      { name: "Rhythm", href: "#rhythm" },
      { name: "Voices", href: "#voices" },
    ],
    cta: { name: "Begin an inquiry", href: "#inquire" },
  },

  hero: {
    eyebrow: "Milkwood Collective — Boston · Cambridge · Somerville",
    headline: "Soft, steady care for the first forty days.",
    subhead:
      "We are a five-doula postpartum collective. We arrive with warm food, fresh towels, and a slow afternoon. No advice unless invited. We stay until you can breathe.",
    image: {
      src: "/images/hero.jpg",
      alt: "A new parent rests on a soft linen bed, holding a sleeping newborn against a warm shoulder.",
    },
    badges: [
      { value: "12 yrs", label: "Of postpartum care" },
      { value: "5", label: "Trained doulas" },
      { value: "240+", label: "Families supported" },
      { value: "40 days", label: "Care window" },
    ],
  },

  manifesto: {
    label: "What we believe",
    title: "The first six weeks deserve their own season.",
    body: [
      "We believe new parents should be cared for the way they are caring for the newborn — gently, without commentary, and very nearly continuously.",
      "We do not believe in 'bouncing back.' Bodies do not bounce. Bodies repair. Forty days of warm food, supported sleep, and quiet presence is the oldest postpartum medicine on earth, and we treat it as such.",
      "Our doulas are not consultants. Nobody will ask you to track feeds in an app. Nobody will tell you what your baby 'should' be doing. We will fold laundry, refill water bottles, and answer the door so you don't have to.",
    ],
  },

  care: {
    label: "What we offer",
    heading: "Three rhythms of care. Each one shaped around your forty days.",
    intro:
      "Every Milkwood care plan is custom — these are the three baselines families most often choose. We design the rest in a conversation, with no pressure to upgrade.",
    items: [
      {
        slug: "daylight",
        name: "Daylight Care",
        cadence: "Weekdays · 5 hours · 4 weeks",
        description:
          "A doula at your door for five quiet afternoon hours, Monday through Friday, for a month. The most common shape of our care.",
        inclusions: [
          "Meal prep — three meals, two snacks",
          "Newborn comfort while you sleep",
          "Light home tidying & laundry",
          "Lactation listening (non-clinical)",
          "Sibling care if requested",
        ],
        startingPrice: "Starting $4,400",
        icon: "sun",
      },
      {
        slug: "moonlight",
        name: "Moonlight Care",
        cadence: "Overnights · 8 hours · 2–6 weeks",
        description:
          "A doula in the house from 10pm to 6am, so you can sleep four-hour stretches at minimum. Soft handover, warm hand-back.",
        inclusions: [
          "Overnight newborn care, in-bassinet",
          "Wake-and-feed support",
          "Bottle prep & cleanup",
          "Morning room reset",
          "A doula-curated breakfast",
        ],
        startingPrice: "Starting $5,200",
        icon: "moon",
      },
      {
        slug: "season",
        name: "Full Season",
        cadence: "Days + nights · 40 days",
        description:
          "Our deepest care — a small rotating team of two doulas covering days and nights across the full traditional postpartum window.",
        inclusions: [
          "All Daylight + Moonlight services",
          "Weekly meal planning with a chef",
          "Birth-recovery bodywork referrals",
          "Lactation consultant pairing",
          "Six-month check-in visit",
        ],
        startingPrice: "Starting $18,800",
        icon: "leaf",
      },
    ],
  },

  doulas: {
    label: "Who arrives",
    heading: "A small, hand-picked collective. Trained slowly, paid fairly.",
    body: "Every Milkwood doula has been a working doula for at least five years, holds two certifications, and lives within thirty minutes of your home. We pair carefully — you will meet two before you choose.",
    list: [
      {
        slug: "edith-okafor",
        name: "Edith Okafor",
        role: "Lead postpartum doula · Collective co-founder",
        location: "Cambridge",
        image: {
          src: "/images/doula-01.jpg",
          alt: "Portrait of Edith Okafor, a warm, smiling postpartum doula in soft afternoon light.",
        },
        certifications: ["DONA Postpartum (2014)", "Newborn Care Specialist (CAPPA)"],
        pronoun: "none",
        shortBio:
          "Twelve years of postpartum care, trained in West African and Sephardic confinement traditions. Steady in a crisis. Quiet by default.",
        longBio: [
          "Edith founded Milkwood in 2019 after a decade of solo postpartum work across Greater Boston. The collective grew out of a quiet need — too many families turned away, too few doulas with the bandwidth to say yes carefully.",
          "Edith's care is anchored in the West African and Sephardic confinement traditions of family elders — a forty-day window of warm food, soft light, and zero outside obligations. The methods are old. The presence is calm.",
          "Outside of doula work, Edith bakes a fennel-and-orange cake from a great-grandmother's recipe, runs a small Saturday seam-by-seam mending circle, and reads two novels a week.",
        ],
        specialties: ["NICU graduates", "Twins & multiples", "Sephardic & West African traditions", "Cesarean recovery"],
        languages: ["English", "French", "Igbo (basic)"],
        trained: "DONA International + Newborn Care Solutions",
        joinedYear: "Co-founder, 2019",
        availability: "Booking from Jan 2027",
        quote:
          "I tell every family the same thing on day one: my job is to make room for the slow, not to fill it.",
      },
      {
        slug: "ruth-tanaka",
        name: "Ruth Tanaka",
        role: "Postpartum doula · Lactation specialist",
        location: "Somerville",
        image: {
          src: "/images/doula-02.jpg",
          alt: "Portrait of Ruth Tanaka, a doula with kind eyes, photographed beside a window.",
        },
        certifications: ["IBCLC (2018)", "DONA Postpartum (2016)"],
        pronoun: "none",
        shortBio:
          "Trained as an IBCLC before joining Milkwood. Specialises in lactation, tongue-tie navigation, and the first sleepless week.",
        longBio: [
          "Ruth came to postpartum work after eight years as a hospital lactation consultant — a path that taught Ruth what new parents actually need versus what hospitals usually deliver in the first 48 hours.",
          "At Milkwood, Ruth pairs daily with the lactation consultant network and quietly handles the small mechanical work of breastfeeding — angles, latches, pumping schedules — without ever turning it into a project for the parent.",
          "Ruth is the doula on the team who arrives with a thermos of bone broth and a folded clean blanket, and somehow knows which one is needed first.",
        ],
        specialties: ["Lactation & latch", "Tongue/lip tie navigation", "Pumping schedules", "Sleep-deprived support"],
        languages: ["English", "Japanese"],
        trained: "IBCLC + DONA International",
        joinedYear: "Joined 2020",
        availability: "Booking from Mar 2027",
        quote:
          "The first feed is almost never the right feed. By the twentieth, the body has remembered. My job is the wait between.",
      },
      {
        slug: "alma-prieto",
        name: "Alma Prieto",
        role: "Postpartum doula · Birth recovery",
        location: "Boston",
        image: {
          src: "/images/doula-03.jpg",
          alt: "Portrait of Alma Prieto, a doula gently holding a swaddled newborn in a sun-filled room.",
        },
        certifications: ["DONA Birth + Postpartum", "Trauma-informed care (BTI)"],
        pronoun: "none",
        shortBio:
          "Began as a birth doula in 2015, moved to postpartum-only in 2021. Specialises in cesarean and trauma-informed recovery.",
        longBio: [
          "Alma trained as a birth doula in Mexico City before relocating to Boston, and the dual practice shaped a deep familiarity with what the body actually needs once the birth is over.",
          "Alma is the team's go-to for cesarean recovery — managing pain windows, scar-care rituals, getting in and out of bed in the first ten days. Equally skilled in supporting families processing a difficult or traumatic birth.",
          "On any given afternoon you'll find Alma simmering a Mexican consomé in the family's kitchen and explaining to a four-year-old sibling why the baby cannot, in fact, hold a crayon yet.",
        ],
        specialties: ["Cesarean recovery", "Birth-trauma processing", "Pain-window navigation", "Sibling integration"],
        languages: ["English", "Spanish", "Portuguese (basic)"],
        trained: "DONA Birth + DONA Postpartum + BTI",
        joinedYear: "Joined 2021",
        availability: "Booking from Feb 2027",
        quote:
          "A cesarean is a major surgery. A birth is a major event. Both deserve to be cared for as such, on the parent's own clock.",
      },
      {
        slug: "soraya-jensen",
        name: "Soraya Jensen",
        role: "Overnight specialist · Newborn sleep",
        location: "Brookline",
        image: {
          src: "/images/doula-04.jpg",
          alt: "Portrait of Soraya Jensen, a doula wrapped in a soft shawl, looking thoughtfully off-frame.",
        },
        certifications: ["Newborn Care Specialist (CAPPA)", "Postpartum doula (CBI)"],
        pronoun: "none",
        shortBio:
          "Specialist in overnight care and the first six weeks of newborn sleep. The night the parents finally rest, that's Soraya's night.",
        longBio: [
          "Soraya works exclusively on Milkwood's Moonlight Care arm — overnights, almost always, for the families who need them most. Eight hours of in-bassinet newborn care, soft wakeups, and a tidy morning kitchen.",
          "What Soraya doesn't do: schedule a baby. What Soraya does: respond patiently to a baby's actual rhythm, while letting the parents sleep four-, sometimes five-hour stretches by the end of the second week.",
          "Soraya's prior career was midwifery support in a rural Danish hospital — quiet, attentive, no theatrics. It shows.",
        ],
        specialties: ["Overnight bassinet care", "Newborn sleep rhythm", "Wake-and-feed pacing", "Pumping logistics"],
        languages: ["English", "Danish", "German"],
        trained: "CAPPA + CBI Postpartum + Hospital midwifery support",
        joinedYear: "Joined 2022",
        availability: "Booking from Apr 2027",
        quote:
          "A baby does not need to be trained. A baby needs to be answered. My job at 3 a.m. is to be the answer, so the parent doesn't have to.",
      },
      {
        slug: "marin-okwuosa",
        name: "Marin Okwuosa",
        role: "Postpartum doula · Meal & home flow",
        location: "Jamaica Plain",
        image: {
          src: "/images/doula-05.jpg",
          alt: "Portrait of Marin Okwuosa, a doula laughing softly while seated near a window of plants.",
        },
        certifications: ["DONA Postpartum (2017)", "Chef de cuisine (CIA, 2012)"],
        pronoun: "none",
        shortBio:
          "Doula and culinary-trained chef. The family member who shows up with a week of stews already in the fridge.",
        longBio: [
          "Marin trained as a chef at the CIA before becoming a postpartum doula in 2017, and the kitchen has been the center of Marin's care ever since.",
          "Every Marin shift includes at least one slow-built stew, a tray of soft snacks within arm's reach of the feeding chair, and a labeled freezer of single-portion meals for the weeks after Marin is gone.",
          "Marin's specialty is the Yoruba postpartum tradition of warm soups, pepper soups, and warming spice — adapted for whatever family kitchen Marin is working in, and always built with whatever the family already has on hand.",
        ],
        specialties: ["Postpartum meal planning", "Pepper-soup / warming traditions", "Freezer-meal prep", "Multi-generational households"],
        languages: ["English", "Yoruba"],
        trained: "DONA International + Culinary Institute of America",
        joinedYear: "Joined 2022",
        availability: "Booking from May 2027",
        quote:
          "If a postpartum body is cold or under-fed, the rest of the support is a band-aid. I start in the kitchen and work outward.",
      },
    ],
  },

  rhythm: {
    label: "How the days move",
    heading: "What the first six weeks actually look like, when we are with you.",
    days: [
      {
        range: "Day 1 — 7",
        title: "Cocoon",
        body: "Lights low, phones off, food warm. A doula handles the door, the laundry, and the baby in twenty-minute stretches so the birthing parent does not get up unless wanted.",
      },
      {
        range: "Day 8 — 21",
        title: "Settle",
        body: "A predictable shape emerges. Feeds find their rhythm. We help build a soft sleep window, prep frozen meals for after we leave, and quietly introduce a daily walk.",
      },
      {
        range: "Day 22 — 40",
        title: "Re-enter",
        body: "Visitors return. Some families re-introduce work in small windows. Our role narrows — we become the person who takes the baby for an hour so the parents can shower together.",
      },
      {
        range: "Day 41 onward",
        title: "Loosen",
        body: "We taper. By week eight we are usually one afternoon a week, and by month four we have handed everything back, with one warm check-in at the six-month mark.",
      },
    ],
  },

  voices: {
    label: "Notes from families",
    heading: "What families tell us, in their own words.",
    items: [
      {
        quote:
          "Edith made the first week not survivable, but actually lovely. I have never in my life received that kind of care from a stranger.",
        family: "Family of three, Cambridge",
        weeks: "Daylight Care, six weeks",
      },
      {
        quote:
          "Ruth solved a feeding problem the hospital lactation team gave up on, with no judgement, in two afternoons. The night Soraya came was the first I slept since the birth.",
        family: "Family of four, Somerville",
        weeks: "Moonlight Care, four weeks",
      },
      {
        quote:
          "I came home from the c-section and Alma had already heated the bed. By week three I could lift the baby without bracing. I cannot describe the difference.",
        family: "Family of three, Boston",
        weeks: "Full Season",
      },
      {
        quote:
          "Marin's food kept me upright through the first month. I still make the egusi soup on heavy days. It tastes like getting through that time alive.",
        family: "Family of four, Jamaica Plain",
        weeks: "Daylight Care, eight weeks",
      },
    ],
  },

  faq: {
    label: "Things families ask",
    heading: "Practical answers, written by the doulas.",
    items: [
      {
        q: "How far in advance should we reach out?",
        a: "Most families book us in the second trimester. We hold every booking against an estimated due date, with flexible start dates of two weeks on either side.",
      },
      {
        q: "Do you serve queer, single-parent, and adoptive families?",
        a: "Always. Our care is shaped around the family in front of us, not a default family form. Every doula on the team has worked with queer, single, adoptive, surrogate, and trans-parented households.",
      },
      {
        q: "Will the same doula come every day?",
        a: "For Daylight Care, almost always yes. For Moonlight overnights or the Full Season, you'll have a primary doula and one cross-trained backup so coverage stays consistent.",
      },
      {
        q: "What if we have other small children at home?",
        a: "We can include sibling care in any plan. Several doulas are former early-childhood educators, and sibling integration is one of the most asked-for additions.",
      },
      {
        q: "Do you offer sliding-scale care?",
        a: "Yes. Three of every twenty hours we offer are reserved at no cost or sliding scale for families referred through our hospital partnerships. Ask in your inquiry — we will tell you what's available.",
      },
      {
        q: "Is a postpartum doula the same as a baby nurse?",
        a: "No. A baby nurse cares primarily for the newborn. A postpartum doula cares primarily for the family. We will absolutely take the baby — but the parent is who we are watching.",
      },
    ],
  },

  inquire: {
    label: "Begin an inquiry",
    heading: "Tell us what you know, even if it isn't much yet.",
    body: "We respond inside 48 hours, with no automation and no pressure. The first conversation is free, takes about thirty minutes, and has no obligation to book.",
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} ${business.name} Doula Collective. Held with care in Cambridge, MA.`,
    links: [
      { name: "Privacy", href: "#" },
      { name: "Sliding scale", href: "#" },
      { name: "Hospital partnerships", href: "#" },
    ],
    address: business.address,
  },

  metadata: {
    title: `${business.name} — Postpartum doula collective, Boston`,
    description:
      "A five-doula postpartum collective serving Greater Boston. Daylight, overnight, and full-season care for the first forty days. Sliding-scale hours reserved.",
    ogImage: "/opengraph-image",
  },
};

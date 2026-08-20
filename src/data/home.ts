/**
 * Content for the home page at /.
 *
 * Owned by the home page only. Copy rules from the brand guide apply to every
 * string here: no em dashes, Oxford comma in lists of three or more, every
 * statistic carries a visible source, no fear language, no charity language,
 * no grade numbers, and no claim that three days makes anyone job ready.
 */

export type Source = { label: string; url: string };

export const hero = {
  eyebrow: "San Francisco, first chapter",
  title: "Students build first. We explain after.",
  lede: "The San Francisco Compact is an agreement between the companies building AI and the city's public schools. Member companies send practitioners into classrooms for a three day course where students build something of their own and learn to work with AI while doing it.",
  primaryCta: { label: "See the three days", path: "course" },
  secondaryCta: { label: "Join as a member company", path: "join" },
} as const;

export const density = {
  eyebrow: "The opportunity",
  value: "2,700+",
  claim:
    "AI companies are headquartered in San Francisco, a city seven miles across.",
  support:
    "Students in the city's public schools do not have equal access to the fluency those companies run on, and the Compact closes that distance.",
  source: {
    label: "Tracxn, San Francisco artificial intelligence company count",
    url: "https://tracxn.com/",
  },
} as const;

export type Day = {
  number: string;
  name: string;
  duration: string;
  copy: string;
};

export const days: Day[] = [
  {
    number: "01",
    name: "Build, then name it",
    duration: "About two hours",
    copy: "A thirty minute build in groups of three or four before any lecture, then the debrief, how AI works, the four moves, where AI already shows up, and ideation and pitches. Every student leaves with a project of their own.",
  },
  {
    number: "02",
    name: "Build time",
    duration: "Two hours",
    copy: "Students build the thing they pitched. Practitioners circulate the whole session, asking what a group tried and what they expected rather than fixing it for them.",
  },
  {
    number: "03",
    name: "Present",
    duration: "One session",
    copy: "Students present what they made, how they made it, and what they would build next. They present their own work, which is the point of the whole three days.",
  },
];

export const daysTotal =
  "Six to twelve hours in total, inside the school's own schedule.";

export type Move = {
  number: string;
  name: string;
  competency: string;
  line: string;
};

export const moves: Move[] = [
  {
    number: "01",
    name: "Hand Off",
    competency: "Delegation",
    line: "Decide what the AI does and what stays yours.",
  },
  {
    number: "02",
    name: "Ask",
    competency: "Description",
    line: "Say what you want in enough detail that a stranger could do it.",
  },
  {
    number: "03",
    name: "Check",
    competency: "Discernment",
    line: "Find out whether what came back is any good.",
  },
  {
    number: "04",
    name: "Own",
    competency: "Diligence",
    line: "Take responsibility for what you put your name on.",
  },
];

export const movesClose =
  "Not a sequence. Students move between all four constantly, sometimes inside one sentence.";

export const workStat = {
  eyebrow: "Where AI already shows up",
  value: "55%",
  claim:
    "of American workers say they have used AI on the job, and of those who used it in the past week, 31% said it saved them one to two hours.",
  source: {
    label:
      "US Census Bureau, Household Trends and Outlook Pulse Survey, March 2026, published 11 August 2026",
    url: "https://www.census.gov/hhes/pulse/",
  },
  note: "Gallup put the figure at 52% in the second quarter of 2026.",
  closing:
    "Nine sectors, plus one San Francisco story, and none of them are about working in tech.",
} as const;

export type SectorNumeral = {
  value: string;
  label: string;
  source: Source;
};

export const sectorNumerals: SectorNumeral[] = [
  {
    value: "250+",
    label:
      "Health systems, including Johns Hopkins and Mayo Clinic, where a nurse speaks and software drafts the chart entry.",
    source: {
      label: "Healthcare IT News, May 2026",
      url: "https://www.healthcareitnews.com/",
    },
  },
  {
    value: "890+",
    label:
      "United States restaurants across 38 states where an AI voice takes the drive through order.",
    source: {
      label: "Nation's Restaurant News, 8 July 2026",
      url: "https://www.nrn.com/",
    },
  },
  {
    value: "5M",
    label:
      "Acres sprayed in 2025 by machines that target the weeds, saving about 31 million gallons of herbicide mix.",
    source: {
      label: "John Deere, See and Spray",
      url: "https://www.deere.com/",
    },
  },
];

export type Door = {
  who: string;
  copy: string;
  cta: string;
  path: string;
  glyph: "book" | "school" | "network" | "shield";
};

export const doors: Door[] = [
  {
    who: "I am a student, or a family",
    copy: "See what the three days actually look like, what you build, and what you walk out with.",
    cta: "The course",
    path: "course",
    glyph: "book",
  },
  {
    who: "I run an after-school program or a school site",
    copy: "The course drops into a program you already run. No curriculum work falls on your side.",
    cta: "Bring the course to your program",
    path: "host",
    glyph: "school",
  },
  {
    who: "I work at a company building AI",
    copy: "The commitment is stated in hours and people, with the practitioners you send doing the teaching.",
    cta: "Join as a member company",
    path: "join",
    glyph: "network",
  },
  {
    who: "I sit on a school board, on district staff, or on a site council",
    copy: "Academic integrity, student privacy, and cost, answered in writing before you have to ask.",
    cta: "Integrity, privacy, and cost",
    path: "safeguards",
    glyph: "shield",
  },
];

export const closing = {
  line: "Member companies send practitioners into classrooms, and San Francisco is the first chapter.",
  cta: { label: "Join as a member company", path: "join" },
} as const;

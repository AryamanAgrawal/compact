/**
 * Content for /about, the page that carries the mission, the positioning, the
 * full thesis, the pillars, and who runs the first chapter, once.
 *
 * Copy rules from the brand guide apply to every string here: no em dashes,
 * Oxford comma in every list of three or more, every statistic carries a
 * visible source, no fear language, no charity language, no grade numbers, and
 * no claim that three days makes anyone job ready.
 */

export type Source = { label: string; url: string };

export type CaseStat = {
  value: string;
  label: string;
  copy: string;
  sources: Source[];
};

/** The thesis, scoped by the brand guide to funder and member conversations. */
export const caseStats: CaseStat[] = [
  {
    value: "$113M",
    label: "Deficit closed",
    copy: "SFUSD closed a $113 million deficit for 2025 to 26, and projects a further $102 million in reductions for 2026 to 27.",
    sources: [
      {
        label: "SFUSD budget documents",
        url: "https://www.sfusd.edu/about-sfusd/budget-and-lcap",
      },
      { label: "Mission Local", url: "https://missionlocal.org/" },
    ],
  },
  {
    value: "$111.7B",
    label: "Raised in three quarters",
    copy: "The San Francisco metro raised $111.7 billion in startup funding across the first three quarters of 2025.",
    sources: [
      { label: "SF Examiner", url: "https://www.sfexaminer.com/" },
      { label: "CBRE", url: "https://www.cbre.com/insights" },
    ],
  },
  {
    value: "22%",
    label: "Of US AI job postings",
    copy: "Roughly 22% of all United States AI job postings come from companies headquartered in San Francisco.",
    sources: [
      { label: "SF Examiner", url: "https://www.sfexaminer.com/" },
      { label: "CBRE", url: "https://www.cbre.com/insights" },
    ],
  },
  {
    value: "$388B",
    label: "Raised by funded AI companies here",
    copy: "Around 1,240 of the city's AI companies are funded, and together they have raised $388 billion.",
    sources: [{ label: "Tracxn", url: "https://tracxn.com/" }],
  },
];

export const densitySource: Source = {
  label: "Tracxn",
  url: "https://tracxn.com/",
};

export type Pillar = { title: string; copy: string };

/** Brand pillars. Presidio Green band, so no red appears alongside these. */
export const pillars: Pillar[] = [
  {
    title: "Taught by practitioners",
    copy: "Every session is staffed by people who use these tools professionally, which is what keeps the material current with what the tools actually do.",
  },
  {
    title: "Evergreen fluency",
    copy: "The course teaches judgment that moves with the models, so what a student practices here applies to whatever ships next.",
  },
  {
    title: "Every ambition",
    copy: "The course fits a student who wants to make music, open a restaurant, become a nurse, or write code, because students choose the project.",
  },
  {
    title: "Owned work",
    copy: "Students check what the tools produce, name what they used, and explain how they made it.",
  },
];

export type Practice = { title: string; copy: string };

export const practices: Practice[] = [
  {
    title: "Build before theory",
    copy: "Day one opens with a group build using AI, before any lecture. It is not meant to be finished.",
  },
  {
    title: "Nothing to sell",
    copy: "The Compact does not tell students whether AI is good or bad, and does not steer them toward a career in technology. Students examine what the tools do, where they fail, and what that means for work they care about, then reach their own conclusions.",
  },
  {
    title: "Open to every background",
    copy: "Nothing in the course assumes prior exposure to AI, a computer at home, or an interest in engineering.",
  },
  {
    title: "Practitioners circulate",
    copy: "Most of day two is build time, with instructors moving between groups to unblock.",
  },
  {
    title: "Students present",
    copy: "Day three is students explaining what they made, how they made it, and what they would build next.",
  },
];

export type Audience = {
  who: string;
  owed: string;
  linkLabel: string;
  path: string;
};

export const audiences: Audience[] = [
  {
    who: "Students in San Francisco public schools",
    owed: "Look like something they would join, without being talked down to, and show student work rather than adults presenting.",
    linkLabel: "The course",
    path: "course",
  },
  {
    who: "After-school programs and youth nonprofits",
    owed: "Show that the course drops into an existing program with no curriculum work on their side.",
    linkLabel: "Bring the course to your program",
    path: "host",
  },
  {
    who: "Member companies and their executives",
    owed: "State the commitment in hours and people, and name the companies already in.",
    linkLabel: "Join as a member company",
    path: "join",
  },
  {
    who: "School boards, district staff, and site councils",
    owed: "Answer integrity, cost, and student privacy before they have to ask.",
    linkLabel: "Integrity, privacy, and cost",
    path: "safeguards",
  },
];

export type Organiser = { name: string; role: string };

/** The people organising the first chapter. No headshots, no filler biography. */
export const organisers: Organiser[] = [
  { name: "Aryaman Agrawal", role: "Curriculum and instruction" },
  { name: "Walter Braun", role: "Sector material and instruction" },
];

/**
 * Content for /join, the member company page.
 *
 * Copy rules from the brand guide apply to every string here: no em dashes,
 * Oxford comma in lists of three or more, every statistic carries a visible
 * source, no fear language, no charity language, no grade numbers, and no
 * claim that three days makes anyone job ready.
 */

export type Source = { label: string; url: string };

export type CommitmentRow = {
  item: string;
  detail: string;
};

/** Stated in hours and people so a company can say yes or no to something concrete. */
export const commitment: CommitmentRow[] = [
  {
    item: "Instructors per cohort",
    detail:
      "Two to four practitioners, people who use these tools in their own work rather than recruiters.",
  },
  {
    item: "Hours per instructor",
    detail:
      "Six to twelve hours across three days, including preparation and one read of the run sheet.",
  },
  {
    item: "Day one",
    detail:
      "An instructor circulates during the thirty minute build, runs a block, and brings one example from their own work.",
  },
  {
    item: "Day two",
    detail:
      "Two hours of build time. Instructors circulate while students work on the project they picked on day one.",
  },
  {
    item: "Day three",
    detail:
      "Sitting in the audience for student presentations, and answering questions when students ask them.",
  },
  {
    item: "What the Compact provides",
    detail:
      "The course, the instructor run sheet, printed materials, scheduling, and the site relationship.",
  },
];

export type RoomMove = {
  title: string;
  copy: string;
};

/** What a practitioner actually does once the door closes. */
export const inTheRoom: RoomMove[] = [
  {
    title: "Circulate, never sit",
    copy: "Two minutes per table, then move. Call the clock at fifteen, five, and one minute so groups pace themselves.",
  },
  {
    title: "Ask rather than fix",
    copy: "What did you ask it, what did you expect, and what will you do about that? A group that fixes its own prompt remembers it.",
  },
  {
    title: "Bring one example from your own job",
    copy: "Ninety seconds, from work you did that week. This is the only part of the course a slide cannot supply.",
  },
];

/** The required own example, in the four beats the run sheet asks for. */
export const ownExampleBeats: string[] = [
  "Here is something I had to do at work.",
  "Here is what I handed to AI and what I kept.",
  "Here is where it was wrong and how I caught it.",
  "Here is what I would do differently next time.",
];

/** Good subjects for that example, straight from the run sheet. */
export const ownExampleSubjects: string[] = [
  "Something boring you no longer do by hand.",
  "A time it confidently gave you something wrong.",
  "A task you tried to hand off and then took back.",
];

/** The rules that keep schools willing to let practitioners in. */
export const notDoing: string[] = [
  "No branding in the room, on materials, or on a slide.",
  "No product placement, including your employer's.",
  "No recruiting, and no collecting student contact details.",
  "No telling students what to study or where they should work.",
];

/** Posture, which matters as much as the four rules above. */
export const posture: string[] = [
  "Instructors take no position on whether AI is good or bad. Students reach their own conclusions.",
  "No jargon an instructor would not use with a stranger.",
  "No talk of an employer's products, including inside the block on how AI works.",
];

export type MemberCompany = {
  /** Set as plain type on a Sand card. No logo files, and no photography. */
  name: string;
  /** What their practitioners teach, in a few words. */
  note?: string;
};

/**
 * The roster. Empty until the founding member companies sign, and the page
 * renders an honest state rather than a fake one when it is.
 */
export const memberCompanies: MemberCompany[] = [];

export type ThesisStat = {
  value: string;
  copy: string;
  source: Source;
};

/**
 * Scoped by the brand guide to funder and member conversations, which is why
 * these live here rather than on the homepage.
 */
export const thesis: ThesisStat[] = [
  {
    value: "22%",
    copy: "Roughly this share of all United States AI job postings comes from companies headquartered in San Francisco.",
    source: {
      label: "San Francisco Examiner, on CBRE analysis",
      url: "https://www.sfexaminer.com/",
    },
  },
  {
    value: "$388B",
    copy: "Around 1,240 of the city's AI companies are funded, and together they have raised $388 billion.",
    source: { label: "Tracxn", url: "https://tracxn.com/" },
  },
  {
    value: "$113M",
    copy: "SFUSD closed a $113 million deficit for 2025 to 26, and projects a further $102 million in reductions for 2026 to 27.",
    source: {
      label: "SFUSD budget documents, reported by Mission Local",
      url: "https://missionlocal.org/",
    },
  },
];

export type SignupStep = {
  title: string;
  copy: string;
};

export const signupSteps: SignupStep[] = [
  {
    title: "A call",
    copy: "Thirty minutes to walk the run sheet, answer questions about the room, and agree how many practitioners you can send.",
  },
  {
    title: "A school match",
    copy: "We match your practitioners to a school or after school program, and handle the site relationship from there.",
  },
  {
    title: "A date",
    copy: "Three dates on the calendar, materials printed and shipped, and one preparation call before day one.",
  },
];

/** Structured so an executive can forward the reply, not just the page. */
const signupFields = [
  "Company",
  "Contact name and role",
  "Practitioners we can commit",
  "Months that work for us",
  "Anything you want us to know",
] as const;

export const signupMail = {
  subject: "Member company interest, The San Francisco Compact",
  fields: signupFields,
  body: signupFields.map((field) => `${field}:`).join("\n\n"),
} as const;

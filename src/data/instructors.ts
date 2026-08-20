/**
 * The instructor run sheet, lifted from the Day 1 instructor deck.
 *
 * Copy rules from the brand guide hold in every string here: no em dashes,
 * Oxford comma in lists of three or more, no fear language, no charity
 * language, no grade numbers, and no claim that three days makes anyone job
 * ready. This page carries one accent, Presidio Green.
 */

export const header = {
  eyebrow: "For instructors",
  title: "What you actually do in the room.",
  lede: "You circulate, you ask rather than fix, and you tell one true story from your own week. You are not lecturing for most of the day, and the students do the building.",
} as const;

export type ContentsEntry = { id: string; label: string; meta: string };

/** The rail in the page header. Every entry is a section on this page. */
export const contents: ContentsEntry[] = [
  { id: "before", label: "Before students arrive", meta: "20 min" },
  { id: "build", label: "Running the build", meta: "30 min" },
  { id: "stalls", label: "Common stalls", meta: "8 answers" },
  { id: "debrief", label: "Running the debrief", meta: "12 min" },
  { id: "example", label: "Your own example", meta: "90 sec" },
  { id: "ideation", label: "Ideation, pitches, and teams", meta: "23 min" },
];

export type Checklist = { title: string; note: string; items: string[] };

export const prep: Checklist[] = [
  {
    title: "Room",
    note: "Set before the first student walks in.",
    items: [
      "A timer the whole room can see.",
      "A whiteboard or easel with four columns drawn.",
      "Index cards and markers for every student.",
      "Tables set for groups of three to four.",
    ],
  },
  {
    title: "Devices",
    note: "Find the problems now, not at minute three of the build.",
    items: [
      "Confirm one device per student or shared before you plan the build.",
      "Log in to the AI tool on one device and test a prompt.",
      "Check the site is not blocked on the school network.",
      "Know where files download to.",
    ],
  },
  {
    title: "Ask the site contact",
    note: "Four questions, asked once, that save the whole afternoon.",
    items: [
      "What is this school's rule on AI use?",
      "Which students need accommodations?",
      "Where do students go if they leave the room?",
      "Is there a photo release for student work?",
    ],
  },
  {
    title: "Bring",
    note: "Everything on this list fits in one bag.",
    items: [
      "Printed backup projects.",
      "One example from your own job.",
      "A roster sheet.",
      "Nothing branded.",
    ],
  },
];

export const buildPanels: Checklist[] = [
  {
    title: "Forming groups",
    note: "Two minutes, and you make the call.",
    items: [
      "Count off by number, since self selected friend groups leave quiet students in a group of one.",
      "Three to four per group. A pair works and a five does not.",
      "Say the group numbers out loud so you can call on them later.",
    ],
  },
  {
    title: "On shared devices",
    note: "One keyboard, three or four people, and everybody working.",
    items: [
      "Name a driver out loud.",
      "Rotate every ten minutes, on your call.",
      "Give every non driver a job: one records what the group tried, one reads output aloud.",
      "Nobody types a prompt without saying it to the group first.",
    ],
  },
];

export const yourJob = {
  title: "Your job for thirty minutes",
  items: [
    "Circulate, and never sit.",
    "Two minutes per table, then move.",
    "Ask rather than fix: what did you ask it, what did you expect, and what will you do about that?",
    "Call the clock at fifteen, five, and one minute.",
  ],
} as const;

export type Stall = { stall: string; say: string };

export const stalls: Stall[] = [
  {
    stall: "Blank page, nobody starts",
    say: "Ask them to name the thing out loud, then type exactly that. Any first prompt beats a good one.",
  },
  {
    stall: "They accept the first output",
    say: "Ask what a person their age would actually click on, then have them ask for it three more ways.",
  },
  {
    stall: "One student is doing all of it",
    say: "Call the driver switch early for that table, then ask a non driver what the group just tried.",
  },
  {
    stall: "The tool refuses or errors",
    say: "Good material. Ask why they think it refused, help them rephrase, and note it for the debrief.",
  },
  {
    stall: "Is this cheating?",
    say: "Point at the rule. Using it is fine here, and hiding it is not. Their school's rule may differ, and you read that out earlier.",
  },
  {
    stall: "Off topic prompting",
    say: "Redirect once, privately, without a speech. If it continues, hand that student the note taker job.",
  },
  {
    stall: "A group finishes early",
    say: "A second version for a completely different audience, then compare the two.",
  },
  {
    stall: "No account or device",
    say: "Pair them as note taker and reader immediately, and never leave a student watching.",
  },
];

export const boardColumns = [
  { head: "WORKED", copy: "What came out better than they expected." },
  { head: "BROKE", copy: "Where they had to fight it." },
  { head: "WE ASKED AI", copy: "The moments they handed something over." },
  { head: "WE DID IT", copy: "The moments they decided to do it themselves." },
] as const;

export const debrief: Checklist[] = [
  {
    title: "Set the board up",
    note: "It stays up for the rest of the day.",
    items: [
      "Four columns, headed WORKED, BROKE, WE ASKED AI, and WE DID IT.",
      "Write their words verbatim, including the slang.",
      "Leave it up for the rest of the day.",
    ],
  },
  {
    title: "Rules for you",
    note: "The debrief is theirs, so hold back.",
    items: [
      "Two answers per question, then move on.",
      "Do not correct an answer. Ask how they knew instead.",
      "Do not add your own answer until every group has spoken.",
      "Eight seconds of silence is fine. Wait.",
    ],
  },
  {
    title: "Listen for these",
    note: "Every one of them feeds the rest of the day.",
    items: [
      "A made up fact, name, or statistic.",
      "Copy that sounded generic.",
      "A refusal, or a weird image.",
      "A moment they decided to write it themselves.",
    ],
  },
];

export const quietRoom = {
  label: "If the room is quiet",
  copy: "Go group by group in number order, one sentence each, no passing.",
} as const;

export const exampleBeats = [
  "Here is something I had to do at work.",
  "Here is what I handed to AI and what I kept.",
  "Here is where it was wrong and how I caught it.",
  "Here is what I would do differently.",
] as const;

export const exampleSubjects = [
  "Something boring you no longer do by hand.",
  "A time it confidently gave you something wrong.",
  "A task you tried to hand off and then took back.",
] as const;

export const exampleDoNot = [
  "Pitch your company or your industry.",
  "Use jargon you would not use with a stranger.",
  "Say anything about what students should study or where they should work.",
  "Imply that not knowing this puts anyone behind.",
] as const;

export type IdeationBlock = {
  duration: string;
  title: string;
  items: string[];
  aside?: { label: string; copy: string };
};

export const ideation: IdeationBlock[] = [
  {
    duration: "8 min",
    title: "Ideation",
    items: [
      "Silent and individual, one index card each.",
      "Nobody leaves the block with a blank card. That is the only rule.",
      "Do not evaluate ideas out loud, including positively, since praising one gets you nine copies of it.",
    ],
    aside: {
      label: "For a blank card at minute six",
      copy: "Ask what they did last weekend and find the project inside the answer, or offer two backup projects and let them pick.",
    },
  },
  {
    duration: "10 min",
    title: "Pitches",
    items: [
      "Thirty seconds each, hard, and cut people off warmly.",
      "No questions during, since they eat the clock.",
      "Applaud every single one, including the mumbled ones.",
      "If a student will not stand, read their card aloud yourself.",
    ],
  },
  {
    duration: "5 min",
    title: "Teams",
    items: [
      "One mark per student, on a card they would join.",
      "Cards with three or four marks become teams, capped at four.",
      "Solo is allowed, and you say so out loud.",
      "You break ties, fast.",
    ],
    aside: {
      label: "Before they leave",
      copy: "Record the roster, and note which teams have nobody who has used AI before.",
    },
  },
];

export const closing = {
  eyebrow: "When something happens that is not on this page",
  title: "Write it down afterward, and send it in.",
  copy: "These notes grow from what happens in real rooms. The backup project list expands after every cohort, and so does this page.",
} as const;

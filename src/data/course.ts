/**
 * Content for /course. Sourced from the Day 1 instructor deck
 * ("Fluency Compact, San Francisco: Course Outline", v1, August 2026) and the
 * 4D framework section of the working doc. One file drives the page.
 */

export const header = {
  eyebrow: "Three days, six to twelve hours",
  title: "Build first. We explain after.",
  lede: "There is no lecture for the first half hour. By the end of day one every student has made something with AI, seen where it fails, learned four moves for working with it, and picked a project they actually want to build.",
  facts: [
    {
      value: "3 days",
      copy: "Day one teaches, day two builds, day three shows.",
    },
    {
      value: "120 min",
      copy: "Day one, block by block, with the clock on the wall.",
    },
    {
      value: "0 grades",
      copy: "Nothing is graded, and nothing has to be finished.",
    },
  ],
} as const;

export type Block = {
  minutes: string;
  name: string;
  what: string;
};

export const dayOne: Block[] = [
  {
    minutes: "5",
    name: "Welcome and ground rules",
    what: "The only stretch of the day where an adult does the talking.",
  },
  {
    minutes: "30",
    name: "The build",
    what: "Groups of three or four make a page with AI, before any teaching.",
  },
  {
    minutes: "12",
    name: "Debrief",
    what: "The board goes up in students' own words, and stays up for three days.",
  },
  {
    minutes: "15",
    name: "How AI works",
    what: "No technical background assumed, no math, and no model diagrams.",
  },
  {
    minutes: "20",
    name: "Four ways to work with AI",
    what: "Hand Off, Ask, Check, and Own, named after students have already done them.",
  },
  {
    minutes: "15",
    name: "Where AI already shows up",
    what: "Nine sectors, one San Francisco story, and one example from the instructor's own job.",
  },
  {
    minutes: "23",
    name: "Ideation and pitches",
    what: "Every student leaves with a project on a card.",
  },
];

export const startingPoints = [
  {
    number: "01",
    title: "Someone you are a fan of",
    copy: "An athlete, a musician, a show, a game, or a character.",
  },
  {
    number: "02",
    title: "A real business near you",
    copy: "The corner store, a taqueria, a barbershop, or a cousin's car detailing.",
  },
  {
    number: "03",
    title: "Something you invent",
    copy: "A product, a club, an app, or an event that does not exist yet.",
  },
] as const;

export const minuteThirty = [
  "A name and a headline you would actually put on the page.",
  "Words for two or three sections, rewritten at least once.",
  "One image, or a clear description of the image you would use.",
  "One thing the AI got wrong that you caught.",
] as const;

export const boardColumns = [
  { head: "Worked", copy: "What came out better than anyone expected." },
  { head: "Broke", copy: "Where the group had to fight the tool." },
  { head: "We asked AI", copy: "The moments they handed something over." },
  {
    head: "We did it",
    copy: "The moments they decided to write it themselves.",
  },
] as const;

export const debriefQuestions = [
  "What worked, and what came out better than you expected?",
  "What was frustrating, and where did you have to fight it?",
  "When did you ask AI, when did you just do it yourselves, and how did you decide?",
  "Where did it surprise you: anything wrong, weird, or oddly good?",
] as const;

export const howAiWorks = [
  {
    title: "The one thing students leave with",
    points: [
      "It predicts likely next words from patterns in an enormous amount of text.",
      "It is not looking anything up unless it has been given a tool to do that.",
      "It does not know whether it is right.",
    ],
  },
  {
    title: "Why it makes things up",
    points: [
      "A plausible answer and a correct answer are the same thing to the model.",
      "It has no way to say how sure it is, so it sounds equally confident either way.",
      "That is why the third move is called Check.",
    ],
  },
  {
    title: "What it cannot do",
    points: [
      "Remember you between conversations, unless it is built to.",
      "Know what happened this week, unless it can search.",
      "See your files, your screen, or your grades.",
      "Know what you meant, rather than what you typed.",
    ],
  },
] as const;

export const samePromptDemo = {
  prompt:
    "Write a headline for a one page site about the taqueria on 24th Street.",
  completions: [
    "Authentic flavors, crafted with passion since 1998.",
    "The al pastor line starts at eleven. Get there at 10:45.",
  ],
  note: "Same prompt, two completions, and the model is equally sure about both. Neither one has been checked yet.",
} as const;

export type Move = {
  number: string;
  word: string;
  discipline: string;
  definition: string;
  guidance: string[];
  dimensionsLabel: string;
  dimensions: string[];
  pitfall: string;
};

export const moves: Move[] = [
  {
    number: "01",
    word: "Hand Off",
    discipline: "Delegation",
    definition: "Deciding what the AI does and what stays yours.",
    guidance: [
      "Keep the idea, what counts as good, and every decision about what to actually use.",
      "Hand off first drafts, twenty options when you need one, formatting, translating, and summarising something long.",
      "Ask first: would I be able to tell if this came back wrong?",
    ],
    dimensionsLabel: "Three kinds of awareness",
    dimensions: ["Problem awareness", "Platform awareness", "Task delegation"],
    pitfall:
      "Handing off the part that was the whole point. If the AI picked your topic, your headline, and your images, you did not make the page.",
  },
  {
    number: "02",
    word: "Ask",
    discipline: "Description",
    definition:
      "Saying what you want in enough detail that a stranger could do it.",
    guidance: [
      "Say who it is for, and what it is for. A page that sells a ticket reads nothing like a page that explains a rule.",
      "Say how long it should be, and how it should sound. Two sentences, funny, or one paragraph, serious. Pick.",
      "Say what you did not like about the last try. It is the highest value thing you can type, and almost nobody does it.",
    ],
    dimensionsLabel: "Three dimensions",
    dimensions: [
      "Product description",
      "Process description",
      "Performance description",
    ],
    pitfall:
      "Typing four words, getting something generic, and deciding the tool is useless.",
  },
  {
    number: "03",
    word: "Check",
    discipline: "Discernment",
    definition: "Finding out whether what came back is any good.",
    guidance: [
      "It sounds exactly as confident when it is wrong, with no tone change and no hedge.",
      "Always check names, numbers, dates, quotes, prices, links, and anything you would repeat as a fact.",
      "Two questions that work: how would I know if this were wrong, and where would this have come from?",
      "Check whether it is any good, not only whether it is true. Generic and true is still a bad headline.",
    ],
    dimensionsLabel: "Three levels",
    dimensions: [
      "Product discernment",
      "Process discernment",
      "Performance discernment",
    ],
    pitfall: "It reads well, so you assume it is right.",
  },
  {
    number: "04",
    word: "Own",
    discipline: "Diligence",
    definition: "Taking responsibility for what you put your name on.",
    guidance: [
      "Say what you used and what you changed. One line is enough.",
      "If you cannot explain how a part of it works, do not hand it in.",
      "Other people's private information is not yours to paste.",
    ],
    dimensionsLabel: "Three features",
    dimensions: [
      "Creation diligence",
      "Transparency diligence",
      "Deployment diligence",
    ],
    pitfall:
      "Turning in something you cannot explain, and getting asked about it in front of people.",
  },
];

export const projectPrompts = [
  "What do you spend your own time on when nobody is telling you what to do?",
  "What is annoying about something you do every week?",
  "What would you want to show somebody on Friday?",
] as const;

export const cardLines = [
  "What it is",
  "Who it is for",
  "One thing it does",
] as const;

export const backupProjects = [
  {
    title: "A guide for someone a year behind you",
    copy: "Take a class you have already finished and make the guide you wish you had.",
  },
  {
    title: "A training or practice plan",
    copy: "For a sport, an instrument, or a game. Four weeks, specific, and something a friend would follow.",
  },
  {
    title: "A menu and page for a food business",
    copy: "A stand, a truck, or a bakery. Name, menu, prices, and the page.",
  },
  {
    title: "A page for a real local business",
    copy: "The corner store or a barbershop with no website. Ask the owner first.",
  },
] as const;

export const laterDays = [
  {
    day: "Day two",
    title: "Two hours of build time",
    points: [
      "Everyone builds the project written on their card, alone or on a team of up to four.",
      "Practitioners circulate the whole time to unblock people rather than to fix their work.",
      "A build break in the middle: what is working, and what is not?",
    ],
  },
  {
    day: "Day three",
    title: "Every student presents",
    points: [
      "The why behind the project, and who it is for.",
      "How it was made, and which tools were used where.",
      "What they would build next, and how it connects to something they actually care about.",
    ],
  },
] as const;

export const classCompact = [
  {
    number: "01",
    title: "Bullying and harassment",
    copy: "Never aim AI at another person.",
  },
  {
    number: "02",
    title: "Personal information",
    copy: "Keep yours and your classmates' out of the chat.",
  },
  {
    number: "03",
    title: "Cheating and shortcuts",
    copy: "AI is a partner in the work, and the work still has to be yours.",
  },
  {
    number: "04",
    title: "Blind trust",
    copy: "It makes mistakes, and it sounds just as confident when it is wrong.",
  },
  {
    number: "05",
    title: "Ownership",
    copy: "Using AI is encouraged. Be clear about where and how you used it.",
  },
] as const;

/**
 * Content for /host, the page for after-school programs and school sites.
 *
 * Everything here comes from the Day 1 instructor deck (version 1, August
 * 2026) and the brand guide. Copy rules apply to every string: no em dashes,
 * Oxford comma in lists of three or more, no fear language, no charity
 * language, no grade numbers, and no claim that three days makes anyone job
 * ready.
 */

export const hostHeader = {
  eyebrow: "For programs and school sites",
  title: "The course drops into your program.",
  lede: "Three days, six to twelve hours total, delivered on your site and inside your schedule, with no curriculum work on your side. We bring the instructors, the plan, and the materials.",
  glance: [
    {
      term: "Format",
      detail: "Three sessions across three days, one cohort at a time.",
    },
    {
      term: "Total time",
      detail: "Six to twelve hours, depending on how long your blocks run.",
    },
    {
      term: "Where",
      detail: "Your room, your devices, and your existing schedule.",
    },
  ],
} as const;

export type Provision = { item: string; detail: string };

export const weBring: Provision[] = [
  {
    item: "Practitioners",
    detail:
      "Instructors from member companies who use these tools professionally, which is the only thing that keeps the course current.",
  },
  {
    item: "The full three-day plan",
    detail:
      "Every block timed, with an instructor run sheet covering common stalls and what to say when a group is stuck.",
  },
  {
    item: "Index cards and markers",
    detail:
      "One card per student for the project they write down on day one, plus markers for the board.",
  },
  {
    item: "Printed backup projects",
    detail:
      "For any student whose card is still blank late in the block. We offer two and let the student pick, never assign.",
  },
  {
    item: "A roster sheet",
    detail:
      "Student name, project, team, and solo or grouped, recorded before anyone leaves day one.",
  },
  {
    item: "The scheduling",
    detail:
      "We confirm the dates, the room, and the device situation with your site contact before we arrive.",
  },
];

export const youProvide: Provision[] = [
  {
    item: "A room with tables set for groups of three to four",
    detail: "A pair works. A group of five does not.",
  },
  {
    item: "A timer the whole room can see",
    detail:
      "The build runs on a visible clock, and the instructor calls it at fifteen, five, and one minute.",
  },
  {
    item: "A whiteboard or easel with space for four columns",
    detail:
      "The debrief board goes up in the students' own words and stays up for the rest of the day.",
  },
  {
    item: "Devices, one per student or shared",
    detail:
      "Both work. Shared devices change how a group runs the build, and the course is written for either.",
  },
  {
    item: "A site contact who stays with the group",
    detail:
      "Someone from your staff in the room for each session, who knows your policies and your students.",
  },
];

export type Session = {
  day: string;
  length: string;
  title: string;
  detail: string;
};

export const sessions: Session[] = [
  {
    day: "Day 1",
    length: "120 minutes",
    title: "Foundations and discovery",
    detail:
      "Thirty minutes of building before any teaching, a debrief in the students' own words, how AI works, the four moves, where AI already shows up, and pitches. Every student leaves with a project written on a card.",
  },
  {
    day: "Day 2",
    length: "Two hours",
    title: "Build time",
    detail:
      "Two hours on the project each student wrote down. Instructors circulate the whole time and help students get unstuck. Nobody needs to bring anything.",
  },
  {
    day: "Day 3",
    length: "One session",
    title: "Presentations",
    detail:
      "Every student shows what they made and explains how they made it, including which parts they handed to AI and which parts stayed theirs.",
  },
];

export const siteQuestions: string[] = [
  "What is this site's rule on AI use?",
  "Which students need accommodations?",
  "Where do students go if they leave the room?",
  "Is there a photo release for student work?",
];

export const deviceChecks: string[] = [
  "We confirm the tools are not blocked on your network.",
  "We log in on one device and test a prompt before students arrive.",
  "We confirm one device per student or shared, because it changes how the build is run.",
];

export const sharedDeviceRules: Provision[] = [
  {
    item: "A driver, named out loud",
    detail:
      "Groups name a driver and rotate every ten minutes. The instructor calls the switch, not the group.",
  },
  {
    item: "A job for every non-driver",
    detail:
      "One student records what the group tried and one reads the output aloud, so nobody sits watching.",
  },
  {
    item: "Prompts get said before they get typed",
    detail:
      "Nobody types a prompt without saying it to the group first, which stops four students prompting in silence.",
  },
];

export const ambitions: string[] = [
  "make music",
  "open a restaurant",
  "become a nurse",
  "write code",
];

export const takeaways: Provision[] = [
  {
    item: "Something they made in the first thirty minutes",
    detail: "Built with AI, before anybody explained anything to them.",
  },
  {
    item: "Four moves they can name and use",
    detail:
      "Hand Off, Ask, Check, and Own, tagged against moments from their own build.",
  },
  {
    item: "One thing they caught the tool getting wrong",
    detail: "Written down during the build and read out in the debrief.",
  },
  {
    item: "A project of their own, written on a card",
    detail: "What it is, who it is for, and one thing it does.",
  },
  {
    item: "A presentation on day three",
    detail:
      "Thirty seconds or more, explaining what they made and how they made it.",
  },
  {
    item: "A written record of how they used AI",
    detail:
      "One line is enough: which part came from the tool, and which part they changed.",
  },
];

export const districtQuestions: Provision[] = [
  {
    item: "Integrity",
    detail:
      "What counts as using AI honestly, and how students record it on their own work.",
  },
  {
    item: "Student privacy",
    detail:
      "What never goes into a chat, and what we do and do not record about a student.",
  },
  {
    item: "Cost",
    detail: "What a session costs your site, stated plainly.",
  },
  {
    item: "No recruiting",
    detail:
      "Instructors bring nothing branded, do not pitch their employer, and say nothing about what a student should study.",
  },
];

export const requestFields: string[] = [
  "Program or school name",
  "Neighbourhood",
  "Roughly how many students",
  "Which months work",
];

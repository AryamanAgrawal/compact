/**
 * Single source of truth for the site.
 *
 * Every page reads from here. Copy rules from the brand guide apply to every
 * string below: no em dashes, Oxford comma in lists of three or more, every
 * statistic carries a visible source, no fear language, no charity language,
 * no grade numbers, and no claim that three days makes anyone job ready.
 */

export const org = {
  name: "The San Francisco Compact",
  shortName: "Compact",
  mission:
    "Democratize access to AI by building fluency across San Francisco's public schools.",
  positioning:
    "The San Francisco Compact is an agreement between the companies building AI and the city's public schools. Member companies send practitioners into classrooms for a three day course where students build something of their own and learn to work with AI while doing it.",
  contactEmail: "aryaman.agrawal21@gmail.com",
} as const;

export type NavItem = { label: string; path: string };

/** Nav order, and the four page scope agreed in the brand guide. */
export const nav: NavItem[] = [
  { label: "The course", path: "course" },
  { label: "Join as a company", path: "join" },
  { label: "About", path: "about" },
];

export type Source = { label: string; url: string };

export type Stat = {
  category: string;
  value: string;
  copy: string;
  source: Source;
  /** Marks the one tile that spans two columns and two rows in the wall. */
  highlight?: boolean;
};

export const heroStat = {
  value: "55%",
  copy: "Of American workers say they have used AI on the job, across every kind of work, not only offices or technology. Almost none of them were taught how.",
  source: {
    label:
      "US Census Bureau, Household Trends and Outlook Pulse Survey, March 2026",
    url: "https://www.census.gov/hhes/pulse/",
  },
} as const;

/** The sector wall. The San Francisco story leads, since it is the local anchor. */
export const sectors: Stat[] = [
  {
    category: "San Francisco, the Tenderloin",
    value: "200 meals",
    copy: "Two robot arms from a San Francisco company add 200 meals an hour on top of the 500 an hour volunteers do at Project Open Hand, handling 70 ingredients. They also miss, so a volunteer still checks every tray.",
    source: {
      label: "Chef Robotics case study",
      url: "https://www.chefrobotics.ai/case-studies/project-open-hand",
    },
    highlight: true,
  },
  {
    category: "Nursing",
    value: "250+",
    copy: "Health systems, including Johns Hopkins and Mayo Clinic, where a nurse speaks and the software drafts the chart entry for the nurse to correct.",
    source: {
      label: "Healthcare IT News, May 2026",
      url: "https://www.healthcareitnews.com/",
    },
  },
  {
    category: "Radiology",
    value: "60M",
    copy: "Patients a year across 1,600 medical centers, where software flags the most dangerous findings on a scan first.",
    source: {
      label: "PR Newswire, January 2026",
      url: "https://www.prnewswire.com/",
    },
  },
  {
    category: "Construction",
    value: '1/16"',
    copy: "Accuracy, with 10,000 to 15,000 square feet laid out per day by one person. A robot prints the building plans onto the concrete floor.",
    source: { label: "Dusty Robotics", url: "https://www.dustyrobotics.com/" },
  },
  {
    category: "Music",
    value: "70M",
    copy: "Users, and 1.2 billion minutes of audio processed in 2025, splitting any song into separate vocal, drum, and bass tracks.",
    source: { label: "Moises, December 2025", url: "https://moises.ai/" },
  },
  {
    category: "Film and television",
    value: "~300",
    copy: "Netflix titles used these tools in 2026, mostly after filming, for crowds, historical scenes, and effects that used to cost too much to shoot.",
    source: {
      label: "Netflix Q2 2026 earnings call",
      url: "https://ir.netflix.net/",
    },
  },
  {
    category: "Food service",
    value: "890+",
    copy: "United States restaurants across 38 states where an AI voice takes the drive through order instead of a person.",
    source: {
      label: "Nation's Restaurant News, July 2026",
      url: "https://www.nrn.com/",
    },
  },
  {
    category: "Baseball",
    value: "52%",
    copy: "Of challenged ball or strike calls were overturned in testing, with 12 cameras per ballpark tracking each pitch.",
    source: { label: "mlb.com, February 2026", url: "https://www.mlb.com/" },
  },
  {
    category: "Farming",
    value: "5M",
    copy: "Acres in 2025, and about 31 million gallons of herbicide mix saved, by spraying only the actual weeds.",
    source: {
      label: "John Deere, November 2025",
      url: "https://www.deere.com/",
    },
  },
];

export type Move = {
  number: string;
  name: string;
  competency: string;
  summary: string;
  detail: string[];
  pitfall: string;
};

/** The four moves are what the course actually teaches. They replace the older pillars. */
export const moves: Move[] = [
  {
    number: "01",
    name: "Hand Off",
    competency: "Delegation",
    summary: "Deciding what the AI does and what stays yours.",
    detail: [
      "Keep for yourself: the idea, what counts as good, and every decision about what to actually use.",
      "Hand off willingly: first drafts, twenty options when you need one, formatting, translating, and summarising something long.",
      "Ask before you hand something off: would I be able to tell if this came back wrong?",
    ],
    pitfall:
      "Handing off the part that was the whole point. If the AI picked your topic, your headline, and your images, you did not make the page.",
  },
  {
    number: "02",
    name: "Ask",
    competency: "Description",
    summary:
      "Saying what you want in enough detail that a stranger could do it.",
    detail: [
      'Say who it is for. "Write a headline" and "write a headline for someone who already likes this team" get different answers.',
      "Say what it is for. A page that sells a ticket reads nothing like a page that explains a rule.",
      "Say how long, and how it should sound. Two sentences, funny, or one paragraph, serious. Pick.",
      "Say what you did not like about the last try. It is the highest value thing you can type, and almost nobody does it.",
    ],
    pitfall:
      "Typing four words, getting something generic, and deciding the tool is useless.",
  },
  {
    number: "03",
    name: "Check",
    competency: "Discernment",
    summary: "Finding out whether what came back is actually any good.",
    detail: [
      "It sounds exactly as confident when it is wrong. No tone change, no warning, and no hedge.",
      "Always check names, numbers, dates, quotes, prices, links, and anything you would repeat to somebody as a fact.",
      "Two questions that work: how would I know if this were wrong, and where would this have come from?",
      "Check whether it is any good, not only whether it is true. Generic and true is still a bad headline.",
    ],
    pitfall:
      "It reads well, so you assume it is right. That is the most expensive mistake adults make with these tools.",
  },
  {
    number: "04",
    name: "Own",
    competency: "Diligence",
    summary: "Taking responsibility for what you put your name on.",
    detail: [
      "Your name on it means you stand behind it. The AI is not accountable for anything, so you are.",
      "Say what you used and what you changed. One line is enough.",
      "If you cannot explain how a part of it works, do not hand it in. That rule holds for the rest of your life.",
      "Be careful what you put in. Other people's private information is not yours to paste.",
    ],
    pitfall:
      "Turning in something you cannot explain, and getting asked about it in front of people.",
  },
];

export type Rule = { number: string; title: string; copy: string };

/** The class compact, agreed out loud on day one. */
export const classCompact: Rule[] = [
  {
    number: "01",
    title: "No targeting people",
    copy: "Never aim AI at another person. No content about a classmate, and nothing meant to embarrass anyone.",
  },
  {
    number: "02",
    title: "Nothing personal goes in",
    copy: "Keep your details and your classmates' details out of the chat. No last names, addresses, or phone numbers.",
  },
  {
    number: "03",
    title: "A partner, not a replacement",
    copy: "Use it to strengthen how you work. Used the wrong way, the only person you are shorting is yourself.",
  },
  {
    number: "04",
    title: "Do not trust it blindly",
    copy: "AI makes mistakes and sounds just as confident when it is wrong. You are the one who keeps it in check.",
  },
  {
    number: "05",
    title: "Say how you used it",
    copy: "Using AI is encouraged here. Just be clear about where and how, since honesty is what builds trust.",
  },
];

export type Block = { minutes: string; title: string; copy: string };
export type Day = {
  number: string;
  name: string;
  duration: string;
  summary: string;
  blocks: Block[];
};

export const days: Day[] = [
  {
    number: "01",
    name: "Foundations and discovery",
    duration: "120 minutes",
    summary:
      "The only lecture happens after the building. Students make something with AI in the first half hour, then the course names what they just did.",
    blocks: [
      {
        minutes: "5 min",
        title: "Welcome and ground rules",
        copy: "The one time all day the instructors do the talking. The class compact goes up, and the host school reads its own AI policy aloud.",
      },
      {
        minutes: "30 min",
        title: "The build",
        copy: "Groups of three or four make a one page site about anything they care about, using AI for the name, the headline, the words, the layout, or the images. Nobody expects it to be finished.",
      },
      {
        minutes: "12 min",
        title: "Debrief",
        copy: "Four columns on the board in the students' own words: what worked, what broke, where they asked AI, and where they did it themselves.",
      },
      {
        minutes: "15 min",
        title: "How AI works",
        copy: "Non technical, no math, and one analogy at most. It predicts likely next words from patterns in text, it is not looking anything up, and it does not know whether it is right.",
      },
      {
        minutes: "20 min",
        title: "Four ways to work with AI",
        copy: "Hand Off, Ask, Check, and Own. Students already did all four in the last half hour, so this block gives them names and points back at the board.",
      },
      {
        minutes: "15 min",
        title: "Where AI already shows up",
        copy: "Nursing, construction, music, film, food service, baseball, and farming, plus one example from an instructor's own job that week. None of it is about working in tech.",
      },
      {
        minutes: "23 min",
        title: "Ideation and pitches",
        copy: "Eight silent minutes, one index card each, then thirty second pitches. Every student leaves with a project, and this block never gets cut.",
      },
    ],
  },
  {
    number: "02",
    name: "Build",
    duration: "Two hours of build time",
    summary:
      "Students build the thing they wrote on their card. Practitioners circulate the whole time and help groups get unstuck.",
    blocks: [
      {
        minutes: "All day",
        title: "Practitioners circulate",
        copy: "Instructors move between tables every couple of minutes. They ask what the group tried and what they expected, rather than fixing it for them.",
      },
      {
        minutes: "Midpoint",
        title: "Build break",
        copy: "A group checkpoint on what is working and what is not, so nobody spends the second hour stuck on the first hour problem.",
      },
    ],
  },
  {
    number: "03",
    name: "Present",
    duration: "One session",
    summary:
      "Every student explains what they made, how they made it, which tools they used, and what they would build next.",
    blocks: [
      {
        minutes: "Most of the day",
        title: "Presentations",
        copy: "The why behind the project, the how, the tools used, and the next version. Students present their own work, which is the point of the whole three days.",
      },
      {
        minutes: "Close",
        title: "Reflect",
        copy: "How this connects to something the student actually cares about, and what the smallest version worth showing would be.",
      },
    ],
  },
];

export type Commitment = { number: string; title: string; copy: string };

export const commitments: Commitment[] = [
  {
    number: "01",
    title: "Send practitioners",
    copy: "Staff sessions with people who use these tools professionally. That is the only thing that keeps the material current with what the tools actually do this month.",
  },
  {
    number: "02",
    title: "Commit three days",
    copy: "One cohort, one course, delivered inside a school's own schedule and on its own site. No curriculum work falls on the school.",
  },
  {
    number: "03",
    title: "Bring one real example",
    copy: "Ninety seconds from your own job that week: what you handed to AI, what you kept, where it was wrong, and how you caught it. No company pitch.",
  },
];

export type Audience = { who: string; need: string };

export const audiences: Audience[] = [
  {
    who: "Students in San Francisco public schools",
    need: "Look like something they would join without being talked down to. Show student work, not adults presenting.",
  },
  {
    who: "After school programs and youth nonprofits",
    need: "Show that the course drops into an existing program with no curriculum work on their side.",
  },
  {
    who: "Member companies and their executives",
    need: "State the commitment in hours and people, and name the companies already in.",
  },
  {
    who: "School boards, district staff, and site councils",
    need: "Answer integrity, cost, and student privacy before they have to ask.",
  },
];

/** The measurable gap. Used on the About page, not the homepage. */
export const gapStats: Stat[] = [
  {
    category: "The industry",
    value: "2,700+",
    copy: "AI companies are headquartered in San Francisco, a city seven miles across.",
    source: { label: "Tracxn", url: "https://tracxn.com/" },
  },
  {
    category: "The industry",
    value: "22%",
    copy: "Of all United States AI job postings come from companies headquartered in San Francisco.",
    source: {
      label: "SF Examiner and CBRE",
      url: "https://www.sfexaminer.com/",
    },
  },
  {
    category: "The schools",
    value: "$113M",
    copy: "The deficit SFUSD closed for the 2025 to 26 school year, with a further $102 million in reductions projected for 2026 to 27.",
    source: { label: "SFUSD budget documents", url: "https://www.sfusd.edu/" },
  },
  {
    category: "The schools",
    value: "$111.7B",
    copy: "Raised in startup funding across the San Francisco metro over the first three quarters of 2025, in the same window.",
    source: {
      label: "SF Examiner and CBRE",
      url: "https://www.sfexaminer.com/",
    },
  },
];

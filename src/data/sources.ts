/**
 * The source register for /sources.
 *
 * One canonical entry for every figure that appears anywhere on the site.
 * Rules that this file has to keep true:
 *  - every entry names a publisher, and a date wherever the publisher gave one
 *  - anything the company selling the product reported about itself is marked
 *    companyReported, so a reader never has to guess
 *  - where we do not hold a stable article link, the link points at the
 *    publisher and the entry names the report in full. We do not invent URLs.
 */

export type Citation = {
  publisher: string;
  url: string;
};

export type SourceEntry = {
  subject: string;
  figure: string;
  citations: Citation[];
  /** Report, filing, or release the figure comes from, named in full. */
  detail?: string;
  date: string;
  companyReported?: boolean;
};

export type SourceTable = {
  id: string;
  title: string;
  intro: string;
  caption: string;
  entries: SourceEntry[];
};

export const pageHeader = {
  eyebrow: "Sources",
  title: "Every figure on this site, and where it came from.",
  lede: "Each row below gives the claim as the site states it, the publisher, and the date. Where a figure comes from the company that sells the product, it says so in the row.",
};

export const workEntries: SourceEntry[] = [
  {
    subject: "AI use at work",
    figure: "55% of American workers say they have used AI on the job.",
    citations: [
      {
        publisher: "US Census Bureau",
        url: "https://www.census.gov/data/experimental-data-products/household-trends-and-outlook-pulse-survey.html",
      },
    ],
    detail:
      "Household Trends and Outlook Pulse Survey, March 2026 collection, published 11 August 2026.",
    date: "Published 11 August 2026",
  },
  {
    subject: "Hours saved",
    figure:
      "Of the workers who used AI in the past week, 31% saved one to two hours in that week.",
    citations: [
      {
        publisher: "US Census Bureau",
        url: "https://www.census.gov/data/experimental-data-products/household-trends-and-outlook-pulse-survey.html",
      },
    ],
    detail:
      "Household Trends and Outlook Pulse Survey, March 2026 collection, published 11 August 2026.",
    date: "Published 11 August 2026",
  },
  {
    subject: "Cross-check",
    figure:
      "A second national survey puts workplace AI use at 52%, close enough to the Census figure that we quote the Census number and note the gap.",
    citations: [{ publisher: "Gallup", url: "https://www.gallup.com/" }],
    detail: "Gallup workplace AI survey, second quarter of 2026.",
    date: "Q2 2026",
  },
];

export const sectorEntries: SourceEntry[] = [
  {
    subject: "Nursing",
    figure:
      "More than 250 health systems, including Johns Hopkins and Mayo Clinic.",
    citations: [
      {
        publisher: "Healthcare IT News",
        url: "https://www.healthcareitnews.com/",
      },
    ],
    date: "May 2026",
  },
  {
    subject: "Emergency radiology",
    figure:
      "1,600 medical centres, covering around 60 million patients a year.",
    citations: [
      { publisher: "PR Newswire", url: "https://www.prnewswire.com/" },
    ],
    detail: "Aidoc FDA clearance announcement.",
    date: "21 January 2026",
  },
  {
    subject: "Construction",
    figure:
      "Floor layout accurate to 1/16 inch, with 10,000 to 15,000 square feet set out in a day by one person.",
    citations: [
      { publisher: "Dusty Robotics", url: "https://www.dustyrobotics.com/" },
    ],
    date: "Undated",
    companyReported: true,
  },
  {
    subject: "Music",
    figure:
      "70 million users, and 1.2 billion minutes of audio processed in 2025.",
    citations: [{ publisher: "Moises", url: "https://moises.ai/" }],
    date: "2025",
    companyReported: true,
  },
  {
    subject: "Archive restoration",
    figure:
      "Nina Simone's 1958 debut remixed from a mix with no surviving separate tracks.",
    citations: [{ publisher: "AudioShake", url: "https://www.audioshake.ai/" }],
    date: "Undated",
    companyReported: true,
  },
  {
    subject: "Film and television",
    figure: "Around 300 Netflix titles used these tools in 2026.",
    citations: [{ publisher: "Netflix", url: "https://ir.netflix.net/" }],
    detail:
      "Ted Sarandos, Netflix second quarter 2026 earnings call, 16 July 2026.",
    date: "16 July 2026",
  },
  {
    subject: "Food service",
    figure: "More than 890 US restaurants across 38 states.",
    citations: [
      { publisher: "Nation's Restaurant News", url: "https://www.nrn.com/" },
    ],
    date: "8 July 2026",
  },
  {
    subject: "Drive-thru voice ordering",
    figure:
      "A customer ordered 18,000 cups of water at a Taco Bell drive-thru and the voice system fell apart on video.",
    citations: [
      { publisher: "Nation's Restaurant News", url: "https://www.nrn.com/" },
    ],
    date: "8 July 2026",
  },
  {
    subject: "Baseball",
    figure:
      "12 cameras per ballpark tracking the pitch to about a sixth of an inch, 52% of challenged calls overturned in testing, and a first full MLB season in 2026.",
    citations: [{ publisher: "mlb.com", url: "https://www.mlb.com/" }],
    date: "5 February 2026",
  },
  {
    subject: "Tennis",
    figure:
      "Wimbledon replaced 300 line judges with cameras, and somebody left the system switched off mid-match.",
    citations: [{ publisher: "Al Jazeera", url: "https://www.aljazeera.com/" }],
    date: "9 October 2024",
  },
  {
    subject: "Farming",
    figure:
      "5 million acres in 2025, and around 31 million gallons of herbicide mix saved.",
    citations: [
      {
        publisher: "John Deere",
        url: "https://www.deere.com/en/sprayers/see-and-spray/",
      },
    ],
    detail: "See and Spray product reporting.",
    date: "2025",
    companyReported: true,
  },
];

export const sanFranciscoEntries: SourceEntry[] = [
  {
    subject: "Project Open Hand",
    figure:
      "Two robot arms add 200 meals an hour on top of the 500 an hour that volunteers already do.",
    citations: [
      {
        publisher: "Chef Robotics",
        url: "https://chefrobotics.ai/case-studies/project-open-hand",
      },
      { publisher: "CNBC", url: "https://www.cnbc.com/" },
    ],
    detail:
      "Chef Robotics case study, corroborated by CNBC reporting on 31 March 2025.",
    date: "31 March 2025",
    companyReported: true,
  },
  {
    subject: "Project Open Hand",
    figure:
      "The arms handle 70 ingredients, and they still miss, so somebody checks the work.",
    citations: [
      {
        publisher: "Chef Robotics",
        url: "https://chefrobotics.ai/case-studies/project-open-hand",
      },
      { publisher: "CNBC", url: "https://www.cnbc.com/" },
    ],
    detail:
      "Chef Robotics case study, corroborated by CNBC reporting on 31 March 2025.",
    date: "31 March 2025",
    companyReported: true,
  },
];

export const gapEntries: SourceEntry[] = [
  {
    subject: "SFUSD budget",
    figure:
      "SFUSD closed a $113 million deficit for 2025 to 26, and projects a further $102 million in reductions for 2026 to 27.",
    citations: [
      { publisher: "SFUSD", url: "https://www.sfusd.edu/" },
      { publisher: "Mission Local", url: "https://missionlocal.org/" },
    ],
    detail:
      "District budget documents, with Mission Local reporting alongside.",
    date: "2025 to 2026 budget cycle",
  },
  {
    subject: "Startup funding",
    figure:
      "The San Francisco metro raised $111.7 billion in startup funding across the first three quarters of 2025.",
    citations: [
      {
        publisher: "San Francisco Examiner",
        url: "https://www.sfexaminer.com/",
      },
    ],
    date: "First three quarters of 2025",
  },
  {
    subject: "AI job postings",
    figure:
      "Roughly 22% of all United States AI job postings come from companies headquartered in San Francisco.",
    citations: [{ publisher: "CBRE", url: "https://www.cbre.com/" }],
    date: "2025",
  },
  {
    subject: "AI company counts",
    figure:
      "More than 2,700 AI companies are headquartered in San Francisco, around 1,240 of them are funded, and together those funded companies have raised $388 billion.",
    citations: [{ publisher: "Tracxn", url: "https://tracxn.com/" }],
    date: "2025",
  },
];

const linkNote =
  "Where we do not hold a stable link to the article itself, the link points at the publisher and the row names the report in full.";

export const tables: SourceTable[] = [
  {
    id: "ai-at-work",
    title: "AI use at work",
    intro:
      "The two numbers the site uses to describe how common AI is at work, plus the second survey we checked them against.",
    caption: `Survey figures, with the cross-check kept in the open. ${linkNote}`,
    entries: workEntries,
  },
  {
    id: "sectors",
    title: "Sector figures",
    intro:
      "Every figure behind the sector pages, including the two failures, because a register that only lists the wins is not a register.",
    caption: `Sector figures, one row per figure. ${linkNote}`,
    entries: sectorEntries,
  },
  {
    id: "san-francisco",
    title: "San Francisco figures",
    intro:
      "The local story on the site comes from a case study published by the company that makes the robot arms, so it carries that label.",
    caption: `A company published case study, corroborated by independent reporting. ${linkNote}`,
    entries: sanFranciscoEntries,
  },
  {
    id: "the-gap",
    title: "The measurable gap",
    intro:
      "These figures sit in funder and member company conversations rather than on the homepage, and they are listed here so anyone can check them.",
    caption: `District budget and industry figures. ${linkNote}`,
    entries: gapEntries,
  },
];

export const method = {
  eyebrow: "Method",
  title: "How we handle numbers",
  intro:
    "Three rules, and one promise about what happens when we get something wrong.",
  rules: [
    {
      icon: "tag",
      title: "Company reported figures are labelled",
      copy: "When the number comes from the company that sells the product rather than an independent audit, the row says so. It can still be the best figure available, and a reader should know which kind they are reading.",
    },
    {
      icon: "calendar",
      title: "Every figure carries its date",
      copy: "These tools move quickly, and a number from last year may no longer hold, so the date travels with the claim everywhere it appears. Where a company has never dated its own figure, the row reads undated rather than implying the number is current.",
    },
    {
      icon: "check",
      title: "Anything we cannot source does not appear",
      copy: "If a figure has no publisher and no date behind it, it stays off the site, however good it would have sounded in a slide.",
    },
  ],
  correction:
    "A figure that turns out to be wrong gets corrected on this page first, and then everywhere else it appears. If you find one, tell us and we will fix it.",
};

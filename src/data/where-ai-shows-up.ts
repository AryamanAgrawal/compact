/**
 * Content for /where-ai-shows-up.
 *
 * Every figure on this page carries a visible source. Nothing here is
 * paraphrased beyond what the instructor deck states, and no figure appears
 * without the publication and date it came from.
 */

export interface Source {
  label: string;
  url: string;
}

export interface Sector {
  category: string;
  value: string;
  valueNote?: string;
  copy: string;
  source: Source;
  sourceNote?: string;
}

export interface SectorGroup {
  number: string;
  label: string;
  title: string;
  copy: string;
  sectors: Sector[];
}

export const anchor = {
  eyebrow: "Where AI already shows up",
  title: "Where AI already shows up.",
  lede: "None of these examples are about working in tech. They are hospitals, building sites, recording studios, drive-thrus, ballparks, farms, and one kitchen in the Tenderloin.",
  value: "55%",
  copy: "of American workers say they have used AI on the job, across every kind of work and not only offices. The most common uses are looking things up, writing messages, and coming up with ideas, and of those who used it in the past week, 31% said it saved them one to two hours.",
  closing:
    "Almost none of them were taught how, which is the reason this course exists.",
  source: {
    label: "US Census Bureau, Household Trends and Outlook Pulse Survey",
    url: "https://www.census.gov/hhes/pulse/",
  },
  sourceNote: "March 2026, published 11 August 2026.",
  gallup: { label: "Gallup", url: "https://www.gallup.com/" },
  gallupNote: "put the same figure at 52% in Q2 2026.",
};

export const groups: SectorGroup[] = [
  {
    number: "01",
    label: "Care and construction",
    title: "Hospitals and building sites.",
    copy: "Three places where the work is physical, the stakes are high, and a person still reads what the software produced before anything happens.",
    sectors: [
      {
        category: "Nursing",
        value: "250+",
        valueNote: "health systems",
        copy: "A nurse says what they observed out loud, the software drafts the chart entry, and the nurse reads it and corrects it. That puts hours of typing per shift back into patient time. Johns Hopkins and Mayo Clinic are among the systems using it.",
        source: {
          label: "Healthcare IT News, May 2026",
          url: "https://www.healthcareitnews.com/",
        },
      },
      {
        category: "Emergency radiology",
        value: "60M",
        valueNote: "patients a year, 1,600 medical centres",
        copy: "Software reads a CT scan the moment it is taken and flags the most dangerous findings, so the sickest patient gets looked at first instead of waiting their turn in the queue.",
        source: {
          label: "PR Newswire, Aidoc FDA clearance, 21 January 2026",
          url: "https://www.prnewswire.com/",
        },
      },
      {
        category: "Construction",
        value: '1/16"',
        valueNote: "accuracy, 10,000 to 15,000 sq ft per day by one person",
        copy: "A robot drives across a bare concrete floor and prints the building's plans onto it, so framers know where every wall, door, and outlet goes. It was built in Mountain View.",
        source: {
          label: "Dusty Robotics, company reported",
          url: "https://www.dustyrobotics.com/",
        },
      },
    ],
  },
  {
    number: "02",
    label: "Sound and picture",
    title: "Studios and sets.",
    copy: "Three places where the tools took apart work that was finished decades ago, or made shots that used to cost too much to film.",
    sectors: [
      {
        category: "Music",
        value: "70M",
        valueNote: "users, 1.2 billion minutes processed in 2025",
        copy: "Upload a song and it splits into separate tracks, so producers can remix a record they only have as a finished mix. Ableton Live now has the same technology built in.",
        source: {
          label: "Moises, company reported",
          url: "https://moises.ai/",
        },
      },
      {
        category: "Archive restoration",
        value: "1958",
        valueNote: "Nina Simone's debut album",
        copy: "Remixed from a mix with no surviving tracks, because software can pull the instruments back apart when the original tapes are lost.",
        source: {
          label: "AudioShake",
          url: "https://www.audioshake.ai/",
        },
      },
      {
        category: "Film and television",
        value: "~300",
        valueNote: "Netflix titles used these tools in 2026",
        copy: "Mostly after filming, for crowds, historical scenes, and effects that used to cost too much to shoot, including one documentary series that made 17 minutes of footage at roughly half the cost.",
        source: {
          label: "Ted Sarandos, Netflix Q2 2026 earnings call, 16 July 2026",
          url: "https://ir.netflix.net/",
        },
      },
    ],
  },
  {
    number: "03",
    label: "Everyday work",
    title: "Drive-thrus, ballparks, and fields.",
    copy: "Three places most people pass through without thinking about it, where the tools are already part of the job.",
    sectors: [
      {
        category: "Food service",
        value: "890+",
        valueNote: "US restaurants across 38 states",
        copy: "A voice system takes the drive-thru order and passes it to the kitchen. Taco Bell says those stores keep their employees longer.",
        source: {
          label: "Nation's Restaurant News, 8 July 2026",
          url: "https://www.nrn.com/",
        },
      },
      {
        category: "Baseball",
        value: "12",
        valueNote: "cameras per ballpark",
        copy: "They track the pitch to about a sixth of an inch, and a batter can tap his helmet to challenge a ball or strike call. In testing, 52% of challenged calls were overturned, and 2026 is the first full MLB season with the system in place.",
        source: {
          label: "mlb.com, 5 February 2026",
          url: "https://www.mlb.com/",
        },
      },
      {
        category: "Farming",
        value: "5M",
        valueNote: "acres in 2025, around 31 million gallons of mix saved",
        copy: "Cameras on the sprayer look at the ground as the tractor drives and hit only the actual weeds, instead of covering the whole field in herbicide.",
        source: {
          label: "John Deere See and Spray, company reported",
          url: "https://www.deere.com/",
        },
      },
    ],
  },
];

export const tenderloin = {
  eyebrow: "San Francisco, the Tenderloin",
  title: "Two robot arms, and a volunteer still checking every tray.",
  paragraphs: [
    "Project Open Hand cooks medically tailored meals for people with diabetes, heart disease, and kidney disease. Corporate volunteers stopped coming back after 2020, so they brought in two robot arms from a San Francisco company called Chef Robotics.",
    "They also miss. Potato salad lands in the wrong compartment and a volunteer wipes the tray, which means somebody still checks the work.",
  ],
  figures: [
    { value: "200", copy: "meals an hour the arms add" },
    { value: "500", copy: "meals an hour volunteers already do" },
    { value: "70", copy: "different ingredients handled" },
  ],
  source: {
    label: "Chef Robotics case study, chefrobotics.ai",
    url: "https://www.chefrobotics.ai/case-studies/project-open-hand",
  },
  corroboration: {
    label: "CNBC, 31 March 2025",
    url: "https://www.cnbc.com/2025/03/31/chef-robotics-raises-20point6-million-to-continue-building-ai-robot-arms.html",
  },
  sourceNote:
    "A company published case study, flagged as such, corroborated by outside reporting.",
};

export const failures = {
  eyebrow: "It breaks in public, too",
  title:
    "Both of these companies spent real money and still shipped something that failed on camera.",
  items: [
    {
      category: "Drive-thru voice ordering",
      copy: "A customer ordered 18,000 cups of water at a Taco Bell drive-thru and the voice system fell apart on video. The company now says its busiest stores may be better off with a person.",
      source: {
        label: "Nation's Restaurant News, 8 July 2026",
        url: "https://www.nrn.com/",
      },
    },
    {
      category: "Wimbledon line calling",
      copy: "Wimbledon replaced 300 line judges with cameras after 147 years of humans making the calls, then somebody left the system switched off mid-match and it missed three calls.",
      source: {
        label: "Al Jazeera, 9 October 2024",
        url: "https://www.aljazeera.com/",
      },
    },
  ],
  reading:
    "Neither company was careless. They shipped, it broke in front of everyone, and they adjusted.",
  closing:
    "This is what Check is for. Nobody has made these tools reliable enough to skip looking at what they give you.",
};

export const onward = {
  eyebrow: "Nine sectors, one San Francisco story",
  copy: "That is nine sectors plus one San Francisco story, and in every session students also see one more example from an instructor's own job that week, which is the only thing that keeps this material current.",
  links: [
    {
      label: "The four moves students learn",
      path: "course",
      copy: "Hand Off, Ask, Check, and Own, with the pitfall named for each one.",
    },
    {
      label: "Sources",
      path: "sources",
      copy: "Every figure on this site is listed there with where it came from.",
    },
  ],
};

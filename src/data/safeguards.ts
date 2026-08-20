/**
 * Content for /safeguards, the page a school board member, district staffer, or
 * site council reads before approving the course.
 *
 * Copy rules from the brand guide hold in every string: no em dashes, Oxford
 * comma in lists of three or more, no fear language, no charity language, no
 * grade numbers, and no claim that three days makes anyone job ready.
 */

export const safeguardsMeta = {
  eyebrow: "For school boards, district staff, and site councils",
  title: "Integrity, privacy, and cost.",
  lede: "Everything a school needs in order to approve this course, on one page. No section below depends on having read another page first, so this one can be forwarded on its own.",
} as const;

export type Glance = { label: string; detail: string };

/** The four answers a board asks for first, summarised at the top. */
export const atAGlance: Glance[] = [
  {
    label: "Nothing is graded",
    detail: "There is no grade, no score, and nothing to cheat on.",
  },
  {
    label: "No student data",
    detail: "No accounts are created, and no student work is retained.",
  },
  {
    label: "Free to the site",
    detail: "No fee, no license, and no per student charge.",
  },
  {
    label: "Nothing is sold",
    detail: "No branded material, no pitch, and no recruiting.",
  },
];

export type CompactRule = { no: string; title: string; body: string };

/** The five shared rules read aloud on day one, in the order the deck uses. */
export const classCompact: CompactRule[] = [
  {
    no: "01",
    title: "Bullying and harassment",
    body: "Never aim AI at another person. No content about a classmate, and nothing meant to embarrass anyone.",
  },
  {
    no: "02",
    title: "Personal information",
    body: "Keep yours and your classmates' out of the chat, including last names, addresses, phone numbers, the school's name, and photos of real people.",
  },
  {
    no: "03",
    title: "Cheating and shortcuts",
    body: "AI is a partner in the work, and the work still has to be yours. Used the wrong way, the only person you are shorting is yourself.",
  },
  {
    no: "04",
    title: "Blind trust",
    body: "It makes mistakes and sounds just as confident when it is wrong, so you are the one who keeps it in check.",
  },
  {
    no: "05",
    title: "Ownership",
    body: "Using AI is encouraged here, and being clear about where and how is what builds trust.",
  },
];

/** Never goes into a tool, whether it belongs to the student or a classmate. */
export const privacyNever: string[] = [
  "Last names",
  "Addresses and phone numbers",
  "The name of the school",
  "Photos of real people",
];

export const privacyCommitments: string[] = [
  "The Compact does not create student accounts.",
  "The Compact does not collect student data.",
  "The Compact does not retain student work, which belongs to the student.",
  "Instructors know where files download to on the site's devices, or avoid downloads entirely.",
];

export type Supply = { party: string; provides: string };

/** Who supplies what, which is the whole of the cost answer. */
export const supplies: Supply[] = [
  {
    party: "Member companies",
    provides:
      "The instructors, who are practitioners using these tools in their own work, for the three days of the course.",
  },
  {
    party: "The Compact",
    provides:
      "The course itself, the instructor run sheet, and the printed materials the room needs.",
  },
  {
    party: "The site",
    provides:
      "The room, the devices it already has, and one staff contact who stays with the group.",
  },
];

/** What an instructor does not bring into the room. */
export const nothingToSell: string[] = [
  "Nothing branded comes into the room, because this is not a recruiting event.",
  "Instructors do not pitch their company, their product, or their industry.",
  "Instructors do not use jargon they would not use with a stranger.",
  "Nobody says anything about what students should study or where they should work.",
];

export type RoomFact = { title: string; body: string };

export const whoIsInTheRoom: RoomFact[] = [
  {
    title: "Practitioners teach it",
    body: "Every session is staffed by people who use these tools professionally, which is what keeps the material current with what the tools actually do this month.",
  },
  {
    title: "A site contact stays",
    body: "A member of the site's own staff is with the group throughout, and no instructor is ever alone with a student.",
  },
  {
    title: "Instructors circulate",
    body: "Instructors move between tables roughly every two minutes rather than sit, asking what a group tried instead of fixing it for them.",
  },
  {
    title: "Nobody watches",
    body: "Accommodations are agreed with the site before the session, and a student without a device is paired as note taker and reader immediately.",
  },
];

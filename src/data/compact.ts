/**
 * Organisation-level facts shared by every page and by the layout.
 *
 * Page copy lives in the per-page file next to this one (home.ts, course.ts,
 * and so on). Copy rules from the brand guide apply to every string here: no
 * em dashes, Oxford comma in lists of three or more, every statistic carries a
 * visible source, no fear language, no charity language, no grade numbers, and
 * no claim that three days makes anyone job ready.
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

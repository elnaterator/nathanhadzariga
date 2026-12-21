export type About = {
  name: string;
  role: string;
  /** Bio paragraphs, rendered in order. */
  bio: string[];
  /** Experience highlights; the section is hidden when empty. */
  highlights: string[];
};

/**
 * Content for /about.
 *
 * Example highlights:
 *   "Led migration of X to Y, cutting Z by 40%."
 *   "Designed and shipped the platform behind ..."
 */
export const about: About = {
  name: "Nathan Hadzariga",
  role: "Staff Software Engineer at Experian",
  bio: [
    "Building scalable systems, leading technical initiatives, and delivering impactful solutions.",
  ],
  highlights: [],
};

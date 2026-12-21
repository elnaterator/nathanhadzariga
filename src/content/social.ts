export type SocialName = "GitHub" | "LinkedIn" | "Email";

export type SocialLink = {
  name: SocialName;
  /** Absolute URL, or a `mailto:` address for Email. */
  url: string;
};

/** Contact/social links shared by the footer and the About page. */
export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/yourprofile", // TODO: Update with actual LinkedIn
  },
  {
    name: "GitHub",
    url: "https://github.com/elnaterator",
  },
  {
    name: "Email",
    url: "mailto:your.email@example.com", // TODO: Update with actual email
  },
];

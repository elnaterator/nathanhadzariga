import SocialIcon from "@/components/SocialIcon";
import { socialLinks } from "@/content/social";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-rule">
      <div className="page-container flex flex-col gap-4 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© {currentYear} Nathan Hadzariga. All rights reserved.</p>
        <ul className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
                aria-label={link.name}
              >
                <SocialIcon name={link.name} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

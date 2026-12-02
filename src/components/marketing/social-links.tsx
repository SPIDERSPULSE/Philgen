import { siteConfig } from "@/lib/site";

const items = [
  { href: siteConfig.social.facebook, label: "Facebook", icon: "fa-facebook-f" },
  { href: siteConfig.social.twitter, label: "X / Twitter", icon: "fa-twitter" },
  { href: siteConfig.social.instagram, label: "Instagram", icon: "fa-instagram" },
  { href: siteConfig.social.linkedin, label: "LinkedIn", icon: "fa-linkedin-in" },
  { href: siteConfig.social.youtube, label: "YouTube", icon: "fa-youtube" },
  { href: siteConfig.social.whatsapp, label: "WhatsApp", icon: "fa-whatsapp" },
] as const;

export function SocialLinks({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`philgen-social-links ${className}`.trim()}>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
        >
          <i className={`fab ${item.icon}`} aria-hidden />
        </a>
      ))}
    </div>
  );
}

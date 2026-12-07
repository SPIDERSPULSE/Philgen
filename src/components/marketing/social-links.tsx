import { siteConfig } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

export type SocialHrefMap = {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  whatsapp?: string;
};

const ICONS = [
  { key: "facebook", label: "Facebook", icon: "fa-facebook-f" },
  { key: "twitter", label: "X / Twitter", icon: "fa-twitter" },
  { key: "instagram", label: "Instagram", icon: "fa-instagram" },
  { key: "linkedin", label: "LinkedIn", icon: "fa-linkedin-in" },
  { key: "youtube", label: "YouTube", icon: "fa-youtube" },
  { key: "whatsapp", label: "WhatsApp", icon: "fa-whatsapp" },
] as const;

/** Hide placeholder platform roots that look like broken brand socials. */
function isConfiguredSocial(key: string, href: string | undefined) {
  if (!href?.trim()) return false;
  if (key === "whatsapp") return true;
  try {
    const u = new URL(href);
    const path = u.pathname.replace(/\/+$/, "");
    // Bare homepage with no profile path → skip
    if (!path || path === "") return false;
    return true;
  } catch {
    return false;
  }
}

export function SocialLinks({
  className = "",
  social,
}: {
  className?: string;
  /** Optional per-person socials; defaults to company socials. */
  social?: SocialHrefMap;
}) {
  const map = {
    facebook: social?.facebook || siteConfig.social.facebook,
    twitter: social?.twitter || siteConfig.social.twitter,
    instagram: social?.instagram || siteConfig.social.instagram,
    linkedin: social?.linkedin || siteConfig.social.linkedin,
    youtube: social?.youtube || siteConfig.social.youtube,
    whatsapp: social?.whatsapp || whatsappHref(),
  };

  const items = ICONS.filter((item) => isConfiguredSocial(item.key, map[item.key]));

  if (items.length === 0) return null;

  return (
    <div className={`philgen-social-links ${className}`.trim()}>
      {items.map((item) => (
        <a
          key={item.key}
          href={map[item.key]}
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

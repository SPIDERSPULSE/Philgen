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
  alwaysShow = false,
  omit = [],
}: {
  className?: string;
  /** Optional per-person socials; defaults to company socials. */
  social?: SocialHrefMap;
  /** Keep the full company set visible even before a profile URL is added. */
  alwaysShow?: boolean;
  /** Drop selected networks from a tight placement, such as the desktop header. */
  omit?: ReadonlyArray<(typeof ICONS)[number]["key"]>;
}) {
  const map = {
    facebook: social?.facebook || siteConfig.social.facebook,
    twitter: social?.twitter || siteConfig.social.twitter,
    instagram: social?.instagram || siteConfig.social.instagram,
    linkedin: social?.linkedin || siteConfig.social.linkedin,
    youtube: social?.youtube || siteConfig.social.youtube,
    whatsapp: social?.whatsapp || whatsappHref(),
  };

  const items = (alwaysShow
    ? ICONS
    : ICONS.filter((item) => isConfiguredSocial(item.key, map[item.key]))
  ).filter((item) => !omit.includes(item.key));

  if (items.length === 0) return null;

  return (
    <div className={`philgen-social-links ${className}`.trim()}>
      {items.map((item) => {
        const configured = isConfiguredSocial(item.key, map[item.key]);
        const href = configured ? map[item.key] : "/contact";
        const external = configured;
        return (
          <a
            key={item.key}
            href={href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            aria-label={
              configured
                ? item.label
                : `${item.label} — contact Philgen`
            }
            title={configured ? item.label : `${item.label} · contact us`}
          >
            <i className={`fab ${item.icon}`} aria-hidden />
          </a>
        );
      })}
    </div>
  );
}

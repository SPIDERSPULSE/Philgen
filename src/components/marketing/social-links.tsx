import { siteConfig } from "@/lib/site";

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
    whatsapp: social?.whatsapp || siteConfig.social.whatsapp,
  };

  return (
    <div className={`philgen-social-links ${className}`.trim()}>
      {ICONS.map((item) => (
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

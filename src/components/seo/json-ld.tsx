import { siteConfig } from "@/lib/site";

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": [
      "LocalBusiness",
      "HomeAndConstructionBusiness",
      "GeneralContractor",
    ],
    name: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    email: [siteConfig.email, siteConfig.emailSecondary],
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Nairobi",
      postalCode: "00100",
      addressCountry: "KE",
    },
    areaServed: [
      { "@type": "City", name: "Nairobi" },
      { "@type": "City", name: "Juja" },
      { "@type": "AdministrativeArea", name: "Kiambu" },
      { "@type": "Country", name: "Kenya" },
    ],
    slogan: siteConfig.tagline,
    foundingDate: "2026",
    founder: [
      { "@type": "Person", name: "Phillip Kihara" },
      { "@type": "Person", name: "Gideon Matito" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

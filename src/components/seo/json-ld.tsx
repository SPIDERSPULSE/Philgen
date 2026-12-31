import { coreServices, siteConfig } from "@/lib/site";

/** Structured data. "<" is escaped so no value can close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const businessId = `${siteConfig.url}/#business`;

export function faqJsonLd(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** The company and website, on every page. */
export function LocalBusinessJsonLd() {
  const social = Object.entries(siteConfig.social)
    .filter(([key, href]) => key !== "whatsapp" && href)
    .map(([, href]) => href);

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
            "@id": businessId,
            name: siteConfig.legalName,
            alternateName: siteConfig.name,
            description: siteConfig.description,
            slogan: siteConfig.tagline,
            url: siteConfig.url,
            logo: `${siteConfig.url}/brand/icon-512.png`,
            image: `${siteConfig.url}/og/home.jpg`,
            email: siteConfig.email,
            telephone: siteConfig.phoneE164,
            currenciesAccepted: "KES",
            address: {
              "@type": "PostalAddress",
              postOfficeBoxNumber: "49605",
              addressLocality: "Nairobi",
              postalCode: "00100",
              addressCountry: "KE",
            },
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "08:00",
              closes: "21:00",
            },
            areaServed: [
              { "@type": "City", name: "Nairobi" },
              { "@type": "City", name: "Juja" },
              { "@type": "AdministrativeArea", name: "Kiambu County" },
              { "@type": "Country", name: "Kenya" },
            ],
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "sales",
              telephone: siteConfig.phoneE164,
              email: siteConfig.email,
              availableLanguage: ["English", "Swahili"],
            },
            founder: [
              { "@type": "Person", name: "Phillip Kihara", url: `${siteConfig.url}/team/phillip-kihara` },
              { "@type": "Person", name: "Gideon Matito", url: `${siteConfig.url}/team/gideon-matito` },
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Construction and engineering services",
              itemListElement: coreServices.map((s) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: s.title,
                  url: `${siteConfig.url}/services/${s.slug}`,
                },
              })),
            },
            ...(social.length ? { sameAs: social } : {}),
          },
          {
            "@type": "WebSite",
            "@id": `${siteConfig.url}/#website`,
            url: siteConfig.url,
            name: siteConfig.legalName,
            alternateName: siteConfig.name,
            inLanguage: "en-KE",
            publisher: { "@id": businessId },
          },
        ],
      }}
    />
  );
}

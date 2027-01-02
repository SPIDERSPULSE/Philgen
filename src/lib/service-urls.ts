/**
 * Canonical service paths — short, readable URLs.
 * Old long slugs redirect here via next.config.
 */
export const SERVICE_PATHS = {
  consultation: "/services/consultation",
  supervision: "/services/supervision",
  "project-management": "/services/project-management",
  construction: "/services/construction",
  design: "/services/design",
  drawings: "/services/drawings",
  finishing: "/services/finishing",
  civil: "/services/civil",
  landscaping: "/services/landscaping",
  mep: "/services/mep",
  maintenance: "/services/maintenance",
  drainage: "/services/drainage",
  roads: "/services/roads",
  steel: "/services/steel",
} as const;

export type ServiceSlug = keyof typeof SERVICE_PATHS;

/** Legacy → canonical slug (permanent redirects) */
export const SERVICE_SLUG_REDIRECTS: Record<string, ServiceSlug> = {
  "site-supervision": "supervision",
  "construction-renovation": "construction",
  "architectural-structural-design": "design",
  "project-drawings": "drawings",
  "construction-drawings": "drawings",
  "interior-exterior-finishing": "finishing",
  "civil-structural-engineering": "civil",
  "landscaping-outdoor": "landscaping",
  "electrical-mechanical": "mep",
  "water-drainage": "drainage",
  "road-pavement": "roads",
  "steel-fabrication": "steel",
};

export function resolveServiceSlug(slug: string): string {
  return SERVICE_SLUG_REDIRECTS[slug] ?? slug;
}

export function servicePath(slug: string): string {
  const canonical = resolveServiceSlug(slug);
  return `/services/${canonical}`;
}

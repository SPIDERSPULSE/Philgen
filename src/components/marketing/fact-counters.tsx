import { siteConfig } from "@/lib/site";

const items = [
  { value: siteConfig.stats.specialists, label: siteConfig.stats.specialistsLabel },
  { value: siteConfig.stats.happyClients, label: siteConfig.stats.happyClientsLabel },
  { value: siteConfig.stats.completedProjects, label: siteConfig.stats.completedProjectsLabel },
  { value: siteConfig.stats.activeProjects, label: siteConfig.stats.activeProjectsLabel },
] as const;

export function FactCounters() {
  return (
    <dl className="pg-stats">
      {items.map((item) => (
        <div className="pg-stats__item" key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

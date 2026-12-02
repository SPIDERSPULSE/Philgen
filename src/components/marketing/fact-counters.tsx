import { siteConfig } from "@/lib/site";

const items = [
  {
    value: siteConfig.stats.specialists,
    label: siteConfig.stats.specialistsLabel,
    icon: "flaticon-worker",
  },
  {
    value: siteConfig.stats.happyClients,
    label: siteConfig.stats.happyClientsLabel,
    icon: "flaticon-building",
  },
  {
    value: siteConfig.stats.completedProjects,
    label: siteConfig.stats.completedProjectsLabel,
    icon: "flaticon-address",
  },
  {
    value: siteConfig.stats.activeProjects,
    label: siteConfig.stats.activeProjectsLabel,
    icon: "flaticon-crane",
  },
] as const;

export function FactCounters() {
  return (
    <div className="fact">
      <div className="container-fluid">
        <div className="row counters">
          <div className="col-md-6 fact-left">
            <div className="row">
              {items.slice(0, 2).map((item) => (
                <div className="col-6" key={item.label}>
                  <div className="fact-icon">
                    <i className={item.icon} />
                  </div>
                  <div className="fact-text">
                    <h2>{item.value}</h2>
                    <p>{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-md-6 fact-right">
            <div className="row">
              {items.slice(2).map((item) => (
                <div className="col-6" key={item.label}>
                  <div className="fact-icon">
                    <i className={item.icon} />
                  </div>
                  <div className="fact-text">
                    <h2>{item.value}</h2>
                    <p>{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

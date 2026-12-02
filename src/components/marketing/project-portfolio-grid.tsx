import Link from "next/link";
import {
  portfolioTypeFilters,
  type PortfolioProject,
} from "@/lib/projects";

export function ProjectPortfolioGrid({
  list,
  type,
  basePath = "/projects",
}: {
  list: PortfolioProject[];
  type?: string;
  basePath?: string;
}) {
  return (
    <div className="portfolio">
      <div className="container">
        <div className="section-header text-center">
          <p>Our Projects</p>
          <h2>Visit Our Projects</h2>
        </div>
        <div className="row">
          <div className="col-12">
            <ul id="portfolio-flters">
              {portfolioTypeFilters.map((f) => {
                const active = (f.value === "" && !type) || type === f.value;
                return (
                  <li key={f.label} className={active ? "filter-active" : ""}>
                    <Link
                      href={
                        f.value
                          ? `${basePath}?type=${f.value}`
                          : basePath
                      }
                    >
                      {f.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="row portfolio-container">
          {list.map((project) => (
            <div className="col-lg-4 col-md-6" key={project.id}>
              <div className="portfolio-item">
                <div className="portfolio-warp">
                  <div className="portfolio-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={project.image} alt={project.title} />
                    <div className="portfolio-overlay">
                      <p>{project.scope}</p>
                    </div>
                  </div>
                  <div className="portfolio-text">
                    <h3>{project.title}</h3>
                    <Link className="btn" href={`/portfolio/${project.slug}`}>
                      +
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
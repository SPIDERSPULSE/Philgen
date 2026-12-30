import Link from "next/link";
import { projectsHubLinks } from "@/lib/projects";

export function ProjectsHubCards() {
  return (
    <div className="pg-grid pg-grid--3">
      {projectsHubLinks.map((item) => (
        <Link key={item.href} href={item.href} className="pg-card">
          <div className="pg-card__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" loading="lazy" />
          </div>
          <div className="pg-card__body">
            <h3>{item.label}</h3>
            <p>{item.desc}</p>
            <span className="pg-more">
              Open <i className="fas fa-arrow-right" aria-hidden />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
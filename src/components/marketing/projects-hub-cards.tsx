import Link from "next/link";
import { projectsHubLinks } from "@/lib/projects";

export function ProjectsHubCards() {
  return (
    <div className="service" style={{ paddingTop: 45, paddingBottom: 45 }}>
      <div className="container">
        <div className="section-header text-center">
          <p>Explore</p>
          <h2>How we show our work</h2>
        </div>
        <div className="row">
          {projectsHubLinks.map((item) => (
            <div className="col-lg-4 col-md-6 mb-4" key={item.href}>
              <Link
                href={item.href}
                className="d-block h-100 text-decoration-none"
                style={{ color: "inherit" }}
              >
                <div
                  className="h-100 overflow-hidden"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <div style={{ height: 160, overflow: "hidden" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt=""
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 style={{ fontSize: 20, color: "#030f27" }}>{item.label}</h3>
                    <p className="mb-0">{item.desc}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
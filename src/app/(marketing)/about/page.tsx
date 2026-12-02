import type { Metadata } from "next";
import Link from "next/link";
import { FactCounters } from "@/components/marketing/fact-counters";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig, teamMembers } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About PhilGen Constructions — experience, values, and team.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" />

      <div className="about wow fadeInUp">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-6">
              <div className="about-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/about.jpg" alt="About Philgen" />
              </div>
            </div>
            <div className="col-lg-7 col-md-6">
              <div className="section-header text-left">
                <p>Welcome to Philgen</p>
                <h2>{siteConfig.aboutHeadline}</h2>
              </div>
              <div className="about-text">
                <p>{siteConfig.mission}</p>
                <p>{siteConfig.aboutSupport}</p>
                <p>{siteConfig.vision}</p>
                <p>
                  Founded in 2026 in Nairobi by Phillip Kihara and Gideon
                  Matito — civil engineering diploma graduates (Class of 2022)
                  with field experience in structural works, site supervision,
                  design drafting, and renovations. We are pursuing NCA and
                  related licenses as competency allows, and only accept work we
                  are qualified to deliver.
                </p>
                <p>
                  Dual-business strategy: PhilDev (technology) and Philgen
                  (construction) run in parallel — paced, not paused — so clients
                  get reliable delivery across sectors.
                </p>
                <p>
                  {siteConfig.address} · {siteConfig.physicalArea ?? siteConfig.serviceArea}
                </p>
                <Link className="btn" href="/contact">
                  Discuss your project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FactCounters />

      <div className="service" style={{ paddingTop: 45 }}>
        <div className="container">
          <div className="section-header text-center">
            <p>Core Values</p>
            <h2>Why Philgen</h2>
          </div>
          <div className="row">
            {siteConfig.values.map((value) => (
              <div className="col-md-4 mb-4" key={value.title}>
                <div
                  className="p-4 h-100"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <h3 style={{ fontSize: 20 }}>{value.title}</h3>
                  <p className="mb-0">{value.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="team">
        <div className="container">
          <div className="section-header text-center">
            <p>Our Team</p>
            <h2>Project leads</h2>
          </div>
          <div className="row justify-content-center">
            {teamMembers.map((member) => (
              <div className="col-lg-4 col-md-6" key={member.name}>
                <div className="team-item">
                  <div className="team-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="team-text">
                    <h2>{member.name}</h2>
                    <p>{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center mt-4 mb-0" style={{ maxWidth: 640, margin: "0 auto" }}>
            Plus {siteConfig.stats.specialists}+ specialists on the ground for
            trades, drainage, maintenance, and site works — engaged per project.
          </p>
        </div>
      </div>
    </>
  );
}

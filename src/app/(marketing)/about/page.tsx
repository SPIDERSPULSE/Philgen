import type { Metadata } from "next";
import Link from "next/link";
import { FactCounters } from "@/components/marketing/fact-counters";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { siteConfig } from "@/lib/site";
import { getTeamMembersView } from "@/lib/team";

export const metadata: Metadata = {
  title: "About",
  description: "About PhilGen Constructions — experience, values, and team.",
};

export default async function AboutPage() {
  const teamMembers = await getTeamMembersView();
  return (
    <>
      <PageHeader title="About Us" crumb="About" />

      {/* 1 — Promise */}
      <ConvertSection id="promise" eyebrow="Welcome to Philgen" title={siteConfig.aboutHeadline} align="left">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-6 mb-4">
            <div className="about-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/about.jpg" alt="About Philgen" />
            </div>
          </div>
          <div className="col-lg-7 col-md-6">
            <p>{siteConfig.mission}</p>
            <p>{siteConfig.aboutSupport}</p>
            <div className="philgen-convert__cta-row" style={{ justifyContent: "flex-start" }}>
              <Link className="btn" href="/contact">
                Discuss your project
              </Link>
              <Link className="btn philgen-btn-secondary" href="/services">
                View services
              </Link>
            </div>
          </div>
        </div>
      </ConvertSection>

      {/* 2 — Fit */}
      <ConvertSection id="fit" eyebrow="Who we serve" title="Built for Kenyan sites">
        <div className="pg-grid pg-grid--3">
          {[
            {
              title: "Homeowners",
              body: "Extensions, renovations, and remote supervision with weekly updates.",
              href: "/for-homeowners",
              cta: "For homeowners",
              image: "/img/pg/hero-home.jpg",
            },
            {
              title: "Businesses",
              body: "Fit-outs and light commercial work with a single accountable contact.",
              href: "/for-businesses",
              cta: "For businesses",
              image: "/img/pg/fitout-after.jpg",
            },
            {
              title: "Developers",
              body: "Programme control, site oversight, and clear reporting cadence.",
              href: "/for-developers",
              cta: "For developers",
              image: "/img/pg/development.jpg",
            },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="pg-card pg-card--white">
              <div className="pg-card__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt="" loading="lazy" />
              </div>
              <div className="pg-card__body">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span className="pg-more">
                  {item.cta} <i className="fas fa-arrow-right" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </ConvertSection>

      {/* 3 — Delivery */}
      <ConvertSection id="delivery" eyebrow="Story & method" title="How Philgen works">
        <div className="row">
          <div className="col-lg-6 mb-4">
            <p>{siteConfig.vision}</p>
            <p>
              Founded in 2026 in Nairobi by Phillip Kihara and Gideon Matito —
              civil engineering diploma graduates (Class of 2022) with field
              experience in structural works, site supervision, design drafting,
              and renovations. We pursue NCA and related licenses as competency
              allows, and only accept work we are qualified to deliver.
            </p>
            <p>
              Dual-business strategy: PhilDev (technology) and Philgen
              (construction) run in parallel — paced, not paused — so clients get
              reliable delivery across sectors.
            </p>
            <p>
              {siteConfig.address} · {siteConfig.physicalArea ?? siteConfig.serviceArea}
            </p>
          </div>
          <div className="col-lg-6 mb-4">
            <FactCounters />
          </div>
        </div>
      </ConvertSection>

      {/* 4 — Proof */}
      <ConvertSection id="proof" eyebrow="Values & team" title="Why clients stay with us">
        <div className="row mb-4">
          {siteConfig.values.map((value) => (
            <div className="col-md-4" key={value.title}>
              <div className="philgen-convert__card">
                <h3>{value.title}</h3>
                <p className="mb-0">{value.body}</p>
              </div>
            </div>
          ))}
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
                  {member.title &&
                  !member.role.toLowerCase().startsWith(member.title.trim().toLowerCase()) ? (
                    <p className="philgen-team-card__title">{member.title}</p>
                  ) : null}
                  <p>{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-4 mb-0">
          Plus {siteConfig.stats.specialists}+ specialists on the ground for
          trades, drainage, maintenance, and site works — engaged per project.
        </p>
      </ConvertSection>

      {/* 5 — Close */}
      <ConvertCloseCta
        title="Start with a conversation"
        body="Share your site and goal — we will map the right service path and next step."
      />
    </>
  );
}

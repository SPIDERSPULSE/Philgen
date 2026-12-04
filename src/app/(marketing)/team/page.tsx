import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { TeamMemberPhoto } from "@/components/marketing/team-member-photo";
import { siteConfig, teamMembers } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet Philgen’s project leads and learn how our specialist ground team supports every build.",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader title="Our Team" />

      <ConvertSection id="promise" eyebrow="Team" title="Project leads you can reach">
        <p className="philgen-convert__lead text-center">
          Phillip Kihara and Gideon Matito lead every engagement end-to-end —
          backed by {siteConfig.stats.specialists}+ on-call specialists.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Talk to a project lead
          </Link>
          <Link className="btn philgen-btn-secondary" href="/about">
            About Philgen
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Leads" title="Who runs your project">
        <p
          className="text-center mb-4"
          style={{ maxWidth: 720, margin: "0 auto 1.5rem" }}
        >
          Civil engineering diplomas (Class of 2022) and hands-on site
          experience — trades, drainage, maintenance, and related works deployed
          per job without bloating overhead.
        </p>
        <div className="row justify-content-center team">
          {teamMembers.map((member) => (
            <div className="col-lg-4 col-md-6" key={member.slug}>
              <Link
                href={`/team/${member.slug}`}
                className="d-block text-decoration-none philgen-team-card-link"
              >
                <div className="team-item">
                  <div className="team-img">
                    <TeamMemberPhoto
                      src={member.image}
                      fallback={member.imageFallback}
                      alt={member.name}
                    />
                  </div>
                  <div className="team-text">
                    <h2>{member.name}</h2>
                    <p>{member.role}</p>
                  </div>
                </div>
              </Link>
              <p className="text-center mt-3 px-3">{member.bio}</p>
              <p className="text-center">
                <Link href={`/team/${member.slug}`} className="philgen-team-view-profile">
                  View profile <i className="fas fa-arrow-right" />
                </Link>
              </p>
            </div>
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Ground team" title="How specialists plug in">
        <ul className="philgen-convert__list">
          <li>Named project lead on every supervision or PM package</li>
          <li>Licensed trades for MEP, steel, drainage, and finishing when needed</li>
          <li>Weekly reporting and snag tracking through handover</li>
        </ul>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Proof" title="See how we work">
        <p className="text-center mb-0">
          <Link href="/process">Our process</Link> ·{" "}
          <Link href="/projects/site-reports">Site reports</Link> ·{" "}
          <Link href="/guarantee">Guarantee</Link> ·{" "}
          <Link href="/careers">Careers</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Talk to a project lead"
        body="Share location, scope, and timing — we reply with clear next steps."
      />
    </>
  );
}
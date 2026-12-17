import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { SocialLinks } from "@/components/marketing/social-links";
import { TeamMemberPhoto } from "@/components/marketing/team-member-photo";
import { siteConfig } from "@/lib/site";
import { getTeamMembersView } from "@/lib/team";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet Philgen’s project leads and learn how our specialist ground team supports every build.",
};

export default async function TeamPage() {
  const members = await getTeamMembersView();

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
          Practicing civil &amp; structural engineering leadership with hands-on site
          experience — trades, drainage, maintenance, surveys, BQs, and related works
          deployed per job without bloating overhead.
        </p>
        <div className="row justify-content-center team">
          {members.map((member) => (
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
                    {member.title &&
                    !member.role
                      .toLowerCase()
                      .startsWith(member.title.trim().toLowerCase()) ? (
                      <p className="philgen-team-card__title">{member.title}</p>
                    ) : null}
                    <p>{member.role}</p>
                  </div>
                </div>
              </Link>
              <div className="text-center mt-3">
                <SocialLinks className="philgen-team-socials" social={member.social} />
              </div>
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
          <li>Specialists engaged by skill for the active phase only</li>
          <li>Weekly photo reports and clear escalation paths</li>
          <li>Quality and safety checkpoints before handover</li>
        </ul>
      </ConvertSection>

      <ConvertCloseCta
        title="Want to meet a lead before you commit?"
        body="Book a short call — we’ll map scope, timeline, and the right engineer for your site."
      />
    </>
  );
}

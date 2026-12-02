import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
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

      <div className="team">
        <div className="container">
          <div className="section-header text-center">
            <p>Our Team</p>
            <h2>Project leads</h2>
          </div>
          <p
            className="text-center mb-5"
            style={{ maxWidth: 720, margin: "0 auto 2rem" }}
          >
            Phillip Kihara and Gideon Matito (civil engineering diplomas, Class
            of 2022) lead every Philgen engagement end-to-end. On site we deploy
            from a network of {siteConfig.stats.specialists}+ specialists —
            trades, drainage, maintenance, and related works — so each job gets
            the right skills without bloating overhead.
          </p>
          <div className="row justify-content-center">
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
          <div className="text-center mt-5">
            <Link className="btn" href="/contact">
              Talk to a project lead
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

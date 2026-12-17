import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { SocialLinks } from "@/components/marketing/social-links";
import { TeamMemberPhoto } from "@/components/marketing/team-member-photo";
import { siteConfig, teamMembers } from "@/lib/site";
import { getTeamMemberViewBySlug, getTeamMembersView } from "@/lib/team";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return teamMembers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = await getTeamMemberViewBySlug(slug);
  if (!member) {
    return { title: "Team member" };
  }
  return {
    title: `${member.name} · ${member.title || member.role}`,
    description: `${member.headline} ${member.bio}`,
    alternates: { canonical: `/team/${slug}` },
    openGraph: {
      title: `${member.name} · ${siteConfig.name}`,
      description: member.bio,
      images: [member.image],
    },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  const { slug } = await params;
  const member = await getTeamMemberViewBySlug(slug);
  if (!member) notFound();
  const others = (await getTeamMembersView()).filter((m) => m.slug !== slug);

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.title || member.role,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
    knowsLanguage: member.languages,
    sameAs: Object.values(member.social).filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />
      <PageHeader title={member.name} crumb="Team" />

      <div className="about philgen-service-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="about-img philgen-service-hero__media">
                <TeamMemberPhoto
                  src={member.image}
                  fallback={member.imageFallback}
                  alt={`${member.name} — ${member.role} at Philgen`}
                  className="philgen-service-hero__img"
                  priority
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="section-header text-left">
                <p>Project lead</p>
                <h2>{member.name}</h2>
              </div>
              <div className="about-text">
                {member.title &&
                !member.role
                  .toLowerCase()
                  .startsWith(member.title.trim().toLowerCase()) ? (
                  <p className="philgen-team-title">{member.title}</p>
                ) : null}
                <p
                  style={{
                    color: "#fdbe33",
                    fontWeight: 600,
                    fontSize: "1.05rem",
                    marginBottom: 8,
                  }}
                >
                  <i className="fas fa-hard-hat" style={{ marginRight: 8 }} />
                  {member.role}
                </p>
                <p>
                  <strong>{member.headline}</strong>
                </p>
                <p>{member.bio}</p>
                <p className="philgen-team-focus">
                  <i className="flaticon-worker" style={{ marginRight: 8 }} />
                  <strong>Engineering focus:</strong> {member.engineeringFocus}
                </p>
                <div className="philgen-team-social-block">
                  <p className="philgen-team-social-block__label">Connect with {member.name.split(" ")[0]}</p>
                  <SocialLinks className="philgen-team-socials" social={member.social} />
                </div>
                <p className="philgen-service-trust">
                  <i className="fas fa-clock" style={{ marginRight: 6 }} />
                  {siteConfig.responseTime}
                </p>
                <div className="philgen-service-cta-row">
                  <Link
                    className="btn"
                    href={`/contact?lead=${encodeURIComponent(member.slug)}`}
                  >
                    Work with {member.name.split(" ")[0]}
                  </Link>
                  <Link className="btn philgen-btn-secondary" href="/team">
                    All team leads
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="service philgen-team-section">
        <div className="container">
          <div className="section-header text-center">
            <p>
              <i className="fas fa-tools" /> Capabilities
            </p>
            <h2>Engineering expertise</h2>
          </div>
          <div className="row">
            {member.capabilities.map((cap) => (
              <div className="col-lg-4 col-md-6 mb-4" key={cap}>
                <div className="philgen-team-cap-card">
                  <i className="fas fa-check-circle philgen-team-cap-card__icon" />
                  <span>{cap}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about philgen-team-section philgen-team-section--navy">
        <div className="container">
          <div className="section-header text-center">
            <p>
              <i className="flaticon-building" /> Delivery record
            </p>
            <h2>Past project highlights</h2>
          </div>
          <div className="row justify-content-center">
            {member.pastProjects.map((project) => (
              <div className="col-lg-4 col-md-6 mb-4" key={project.title}>
                <div className="philgen-team-project-card">
                  <div className="philgen-team-project-card__meta">
                    <i className="fas fa-map-marker-alt" /> {project.location} ·{" "}
                    {project.year}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link className="btn" href="/portfolio">
              View full portfolio
            </Link>
          </div>
        </div>
      </div>

      <div className="feature philgen-team-section">
        <div className="container-fluid">
          <div className="section-header text-center" style={{ padding: "0 15px" }}>
            <p>
              <i className="fas fa-clipboard-list" /> Approach
            </p>
            <h2>How {member.name.split(" ")[0]} works</h2>
          </div>
          <div className="row align-items-stretch">
            {member.approach.map((point, i) => (
              <div className="col-lg-3 col-md-6" key={point}>
                <div className="feature-item philgen-team-approach-item">
                  <div className="feature-icon">
                    <span className="philgen-team-step">{i + 1}</span>
                  </div>
                  <div className="feature-text">
                    <p style={{ margin: 0 }}>{point}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="team philgen-team-section">
        <div className="container">
          <div className="section-header text-center">
            <p>
              <i className="fas fa-heart" /> Personal
            </p>
            <h2>Beyond the site</h2>
          </div>
          <div className="row">
            <div className="col-md-4 mb-4">
              <MotionlessList
                title="Hobbies"
                iconClass="fas fa-futbol"
                items={member.hobbies}
              />
            </div>
            <div className="col-md-4 mb-4">
              <MotionlessList
                title="Talents"
                iconClass="fas fa-star"
                items={member.talents}
              />
            </div>
            <div className="col-md-4 mb-4">
              <MotionlessList
                title="Service locations"
                iconClass="fas fa-map-marked-alt"
                items={member.locations}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="about philgen-team-section philgen-team-credentials">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4">
              <div className="section-header text-left">
                <p>
                  <i className="fas fa-graduation-cap" /> Credentials
                </p>
                <h2>Education & languages</h2>
              </div>
              <p>{member.education}</p>
              <p>
                <strong>Languages:</strong> {member.languages.join(" · ")}
              </p>
            </div>
            <div className="col-lg-6 mb-4">
              <blockquote className="philgen-team-quote">
                <i className="fas fa-quote-left philgen-team-quote__icon" />
                <p>{member.quote}</p>
                <footer>— {member.name}</footer>
              </blockquote>
            </div>
          </div>
          {others.length > 0 ? (
            <div className="philgen-team-others">
              <h3>Also on the delivery team</h3>
              <div className="philgen-team-others__row">
                {others.map((o) => (
                  <Link key={o.slug} href={`/team/${o.slug}`} className="philgen-team-others__card">
                    <TeamMemberPhoto
                      src={o.image}
                      fallback={o.imageFallback}
                      alt={o.name}
                    />
                    <span>{o.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
          <div className="text-center philgen-service-cta-row justify-content-center">
            <Link
              className="btn"
              href={`/contact?lead=${encodeURIComponent(member.slug)}`}
            >
              Start a conversation
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function MotionlessList({
  title,
  iconClass,
  items,
}: {
  title: string;
  iconClass: string;
  items: readonly string[];
}) {
  return (
    <div className="philgen-team-personal-card">
      <h3>
        <i className={iconClass} style={{ marginRight: 8, color: "#fdbe33" }} />
        {title}
      </h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

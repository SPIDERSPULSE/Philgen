import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { FactCounters } from "@/components/marketing/fact-counters";
import { HeroCarousel } from "@/components/marketing/hero-carousel";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { HomeLeadForm } from "@/components/marketing/home-lead-form";
import { PillCta } from "@/components/marketing/pill-cta";
import { SectionCarousel } from "@/components/marketing/section-carousel";
import { ServicesAccordion } from "@/components/marketing/services-accordion";
import { TeamMemberPhoto } from "@/components/marketing/team-member-photo";
import { TestimonialCarousel } from "@/components/marketing/testimonial-carousel";
import {
  homeAudiencePaths,
  homeBuildPillars,
  homeCapacity,
  homeEngagementExtras,
  homeSelectedProjects,
  homeTeamStrength,
  homeTransformations,
  homeTrustMarquee,
} from "@/lib/home-content";
import { resolveBlogCoverImage } from "@/lib/blog-images";
import { PLACEHOLDER_PATTERN } from "@/lib/blog-status";
import { getTeamMembersView } from "@/lib/team";
import { coreServices, siteConfig } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";

export const metadata = pageMeta("/");

const processSteps = [
  {
    step: "01",
    title: "Consultation",
    body: "We understand your goals, priorities, budget, and the space you’re starting with.",
  },
  {
    step: "02",
    title: "Design & pre-construction",
    body: "Plans, estimates, materials, and timelines are aligned before construction begins.",
  },
  {
    step: "03",
    title: "Build & supervise",
    body: "One accountable team manages trades, quality, safety, and weekly progress proof.",
  },
  {
    step: "04",
    title: "Handover & support",
    body: "Snag-free walkthrough, documentation, and workmanship accountability you can rely on.",
  },
];

const pillars = [
  {
    icon: "fa-clipboard-check",
    title: "Scope locked early",
    body: "Every quote is itemized before work starts — so what we promise is what gets built.",
  },
  {
    icon: "fa-camera",
    title: "Weekly site proof",
    body: "Photo reports and progress notes keep owners and developers aligned every week.",
  },
  {
    icon: "fa-hard-hat",
    title: "Engineer oversight",
    body: "Founding engineers own cost, quality, and safety — not a revolving site contact.",
  },
  {
    icon: "fa-handshake",
    title: "Long-term trust",
    body: "From homeowners to developers, we partner for delivery you can rely on again.",
  },
];

const featuredSlugs = new Set([
  "construction",
  "design",
  "drawings",
  "supervision",
  "project-management",
  "finishing",
  "civil",
]);

function showTitle(member: { title?: string | null; role: string }) {
  return Boolean(
    member.title && !member.role.toLowerCase().startsWith(member.title.trim().toLowerCase()),
  );
}

export default async function HomePage() {
  const supabase = createPublicClient();
  const [{ data: dbTestimonials }, { data: blogPosts }, teamMembers] = await Promise.all([
    supabase
      .from("philgen_testimonials")
      .select("id, client_name, quote")
      .eq("is_approved", true)
      .limit(6),
    supabase
      .from("philgen_blog_posts")
      .select("slug, title, excerpt, category, cover_image, published_at")
      .eq("status", "published")
      .not("content", "ilike", PLACEHOLDER_PATTERN)
      .order("published_at", { ascending: false })
      .limit(6),
    getTeamMembersView(),
  ]);

  const testimonials =
    dbTestimonials && dbTestimonials.length > 0
      ? dbTestimonials.map((t, i) => ({
          name: t.client_name,
          role: "Client",
          quote: t.quote,
          image: `/img/testimonial-${(i % 4) + 1}.jpg`,
        }))
      : [
          {
            name: "James Mwangi",
            role: "Homeowner, Nairobi",
            quote:
              "Clear updates every week. We finally had someone on site we could trust.",
            image: "/img/testimonial-1.jpg",
          },
          {
            name: "Wanjiru Kamau",
            role: "Real Estate Developer",
            quote:
              "Project management stayed honest on budget and timeline — rare in this market.",
            image: "/img/testimonial-2.jpg",
          },
          {
            name: "Peter Ochieng",
            role: "Business Owner",
            quote:
              "Office build finished with solid structure and finishing that still looks sharp.",
            image: "/img/testimonial-3.jpg",
          },
          {
            name: "Esther Njeri",
            role: "Property Manager",
            quote:
              "Drainage failures stopped after Philgen redesigned and supervised the runs.",
            image: "/img/testimonial-4.jpg",
          },
        ];

  const posts =
    blogPosts && blogPosts.length > 0
      ? blogPosts.map((p) => ({
          href: `/blog/${p.slug}`,
          img: resolveBlogCoverImage(p.cover_image, p.slug),
          title: p.title,
          body: p.excerpt || "",
          category: p.category || "Insights",
        }))
      : [
          {
            href: "/blog",
            img: "/img/blog-1.jpg",
            title: "Modern Construction Trends in Kenya",
            body: "What is changing on Kenyan sites — materials, sequencing, and client reporting.",
            category: "Trends",
          },
          {
            href: "/blog",
            img: "/img/blog-2.jpg",
            title: "How to Build Affordable Homes in Kenya",
            body: "Practical cost levers before you pour — without cutting safety or quality.",
            category: "Homeowners",
          },
          {
            href: "/blog",
            img: "/img/blog-3.jpg",
            title: "Understanding Building Permits & Regulations",
            body: "A clearer path through approvals so your programme does not stall.",
            category: "Compliance",
          },
        ];

  const founder = teamMembers[0];
  const moreServices = coreServices.filter((s) => !featuredSlugs.has(s.slug));

  return (
    <>
      <HeroCarousel />

      <div className="pg-marquee" data-header="dark" aria-label="Who we serve">
        <div className="pg-marquee__track">
          {[...homeTrustMarquee, ...homeTrustMarquee].map((item, i) => (
            <span key={`${item}-${i}`} aria-hidden={i >= homeTrustMarquee.length}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="pg-section" aria-labelledby="welcome-heading">
        <div className="pg-shell pg-about">
          <div className="pg-about__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/about.jpg"
              alt="Philgen construction team on a Nairobi project site"
              loading="lazy"
            />
          </div>
          <div className="pg-about__copy">
            <h2 id="welcome-heading" className="pg-h2">
              The accountability of a general contractor. The craft of a specialist team.
            </h2>
            <p className="pg-lead">
              Two founding engineers run every engagement end-to-end across Nairobi, Juja, and
              Greater Nairobi — with clear quotes, weekly photo proof, and one contact who owns the
              outcome.
            </p>
            <FactCounters />
            <div className="pg-actions">
              <PillCta href="/about">Discover our story</PillCta>
              <Link className="pg-textlink" href="/contact?intent=quote">
                Get a free quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--flush-top" aria-labelledby="services-heading">
        <div className="pg-shell">
          <div className="pg-head pg-head--center">
            <h2 id="services-heading" className="pg-h2">
              Construction and engineering services
            </h2>
            <p className="pg-lead">
              From the first drawing to the final finish, one accountable team covers every stage of
              your project.
            </p>
          </div>
          <ServicesAccordion />
          <div className="pg-more-services">
            <ul>
              {moreServices.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
            <PillCta href="/services">All {coreServices.length} services</PillCta>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--soft" aria-labelledby="audience-heading">
        <div className="pg-shell">
          <div className="pg-head pg-head--split">
            <h2 id="audience-heading" className="pg-h2">
              Built for homeowners, businesses, and developers
            </h2>
            <p className="pg-lead">
              Purpose-built delivery across homes and businesses, from first sketch to final
              walkthrough.
            </p>
          </div>
          <div className="pg-grid pg-grid--3">
            {homeAudiencePaths.map((path, i) => {
              const pillar = homeBuildPillars[i];
              return (
                <Link key={path.href} href={path.href} className="pg-card pg-card--white pg-audience">
                  <div className="pg-card__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={path.image} alt="" loading="lazy" />
                  </div>
                  <div className="pg-card__body">
                    <span className="pg-meta">{path.label}</span>
                    <h3>{path.title}</h3>
                    <p>{path.body}</p>
                    {pillar ? (
                      <ul className="pg-tags">
                        {pillar.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    ) : null}
                    <span className="pg-more">
                      Explore <i className="fas fa-arrow-right" aria-hidden />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="pg-extras">
            {homeEngagementExtras.map((item) => (
              <Link key={item.title} href={item.href} className="pg-extras__item">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
                <i className="fas fa-arrow-right" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="pg-section pg-section--dark"
        data-header="dark"
        aria-labelledby="projects-heading"
      >
        <div className="pg-shell">
          <div className="pg-head pg-head--split">
            <h2 id="projects-heading" className="pg-h2">
              Built to spec, with proof you can check
            </h2>
            <div className="pg-actions">
              <PillCta href="/projects" tone="light">
                Browse all projects
              </PillCta>
              <Link className="pg-textlink pg-textlink--light" href="/projects/case-studies">
                View case studies
              </Link>
            </div>
          </div>
          <div className="pg-grid pg-grid--3">
            {homeSelectedProjects.map((project) => (
              <Link key={project.href} href={project.href} className="pg-project">
                <div className="pg-project__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span className="pg-chip">{project.type}</span>
                </div>
                <div className="pg-project__body">
                  <h3>{project.title}</h3>
                  <p>
                    {project.location} · {project.meta}
                  </p>
                  <span className="pg-project__duration">{project.duration}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section" aria-labelledby="transform-heading">
        <div className="pg-shell">
          <div className="pg-head pg-head--center">
            <h2 id="transform-heading" className="pg-h2">
              From active site to confident handover
            </h2>
          </div>
          <div className="pg-grid pg-grid--3">
            {homeTransformations.map((item) => (
              <article className="pg-card pg-transform" key={item.title}>
                <div className="pg-transform__pair">
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.during} alt={`${item.title} — during works`} loading="lazy" />
                    <figcaption className="pg-chip">During works</figcaption>
                  </figure>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.after} alt={`${item.title} — after delivery`} loading="lazy" />
                    <figcaption className="pg-chip">Delivery</figcaption>
                  </figure>
                </div>
                <div className="pg-card__body">
                  <h3>{item.title}</h3>
                  <span className="pg-meta">{item.location}</span>
                  <p>{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--soft" aria-labelledby="process-heading">
        <div className="pg-shell">
          <div className="pg-head pg-head--center">
            <h2 id="process-heading" className="pg-h2">
              From first conversation to final walkthrough
            </h2>
          </div>
          <ol className="pg-process">
            {processSteps.map((item) => (
              <li className="pg-process__step" key={item.step}>
                <span className="pg-process__num" aria-hidden>
                  {item.step}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
          <div className="pg-band">
            <div>
              <h3>{homeCapacity.title}</h3>
              <p>{homeCapacity.body}</p>
            </div>
            <div className="pg-actions">
              <PillCta href="/contact?intent=site-visit" tone="accent">
                Reserve a site visit
              </PillCta>
              <Link className="pg-textlink pg-textlink--light" href={homeCapacity.guaranteeHref}>
                {homeCapacity.guaranteeLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-section" aria-labelledby="why-heading">
        <div className="pg-shell">
          <div className="pg-head pg-head--split">
            <h2 id="why-heading" className="pg-h2">
              Predictable construction from day one
            </h2>
            <p className="pg-lead">{siteConfig.mission}</p>
          </div>
          <div className="pg-grid pg-grid--4">
            {pillars.map((pillar) => (
              <article className="pg-card pg-pillar" key={pillar.title}>
                <span className="pg-icon" aria-hidden>
                  <i className={`fas ${pillar.icon}`} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>

          <div className="pg-values">
            <div className="pg-values__copy">
              <h3>Our vision</h3>
              <p>{siteConfig.vision}</p>
              <dl className="pg-values__list">
                {siteConfig.values.map((value) => (
                  <div key={value.title}>
                    <dt>{value.title}</dt>
                    <dd>{value.body}</dd>
                  </div>
                ))}
              </dl>
              <PillCta href="/why-philgen">Why Philgen</PillCta>
            </div>
            {founder ? (
              <figure className="pg-quote">
                <blockquote>
                  A project is only as good as the plan and the reporting behind it. We obsess over
                  both — so the build stays predictable.
                </blockquote>
                <figcaption>
                  <TeamMemberPhoto
                    src={founder.image}
                    fallback={founder.imageFallback}
                    alt={founder.name}
                  />
                  <div>
                    <strong>{founder.name}</strong>
                    {showTitle(founder) ? <span>{founder.title}</span> : null}
                    <span>{founder.role}</span>
                  </div>
                </figcaption>
                <Link className="pg-textlink pg-textlink--light" href={`/team/${founder.slug}`}>
                  Meet the leadership
                </Link>
              </figure>
            ) : null}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--soft" aria-labelledby="team-heading">
        <div className="pg-shell pg-team">
          <div className="pg-team__intro">
            <h2 id="team-heading" className="pg-h2">
              Founding engineers
            </h2>
            <p className="pg-lead">
              Backed by {siteConfig.stats.specialists}+ specialists on the ground.
            </p>
            <ul className="pg-checks">
              {homeTeamStrength.map((item) => (
                <li key={item}>
                  <i className="fas fa-check" aria-hidden /> {item}
                </li>
              ))}
            </ul>
            <PillCta href="/team">Meet the team</PillCta>
          </div>
          <div className="pg-grid pg-grid--2">
            {teamMembers.map((member) => (
              <Link key={member.slug} href={`/team/${member.slug}`} className="pg-card pg-card--white pg-person">
                <div className="pg-person__img">
                  <TeamMemberPhoto
                    src={member.image}
                    alt={member.name}
                    fallback={member.slug === "gideon-matito" ? "/img/team-4.jpg" : member.imageFallback}
                  />
                </div>
                <div className="pg-card__body">
                  <h3>{member.name}</h3>
                  {showTitle(member) ? <span className="pg-meta">{member.title}</span> : null}
                  <p>{member.role}</p>
                  <span className="pg-more">
                    View profile <i className="fas fa-arrow-right" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section" aria-labelledby="testimonials-heading">
        <div className="pg-shell">
          <div className="pg-head pg-head--center">
            <h2 id="testimonials-heading" className="pg-h2">
              What clients say
            </h2>
          </div>
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      <FaqAccordion />

      <section className="pg-section" aria-labelledby="blog-heading">
        <div className="pg-shell">
          <div className="pg-head pg-head--split">
            <h2 id="blog-heading" className="pg-h2">
              Latest from our blog
            </h2>
            <Link className="pg-textlink" href="/blog">
              View all articles
            </Link>
          </div>
          <SectionCarousel ariaLabel="Blog posts" perViewDesktop={3} perViewTablet={2}>
            {posts.map((post) => (
              <Link className="pg-card pg-post" href={post.href} key={post.title}>
                <div className="pg-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.img} alt="" loading="lazy" />
                </div>
                <div className="pg-card__body">
                  <span className="pg-meta">{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                  <span className="pg-more">
                    Read article <i className="fas fa-arrow-right" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </SectionCarousel>
        </div>
      </section>

      <section className="pg-section pg-section--flush-top" aria-labelledby="close-heading">
        <div className="pg-shell">
          <div className="pg-close">
            <div className="pg-close__info">
              <h2 id="close-heading" className="pg-h2">
                Your next project starts here
              </h2>
              <p className="pg-lead">
                Have a renovation, build, or site programme in mind? Tell us what you want to
                achieve — we’ll reply with clear next steps.
              </p>
              <ul className="pg-close__meta">
                <li>
                  <i className="fas fa-phone-alt" aria-hidden />
                  <a href={`tel:${siteConfig.phone.replace(/[\s-]/g, "")}`}>{siteConfig.phoneDisplay}</a>
                </li>
                <li>
                  <i className="fas fa-envelope" aria-hidden />
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
                <li>
                  <i className="fas fa-clock" aria-hidden />
                  {siteConfig.hours}
                </li>
                <li>
                  <i className="fas fa-map-marker-alt" aria-hidden />
                  {siteConfig.serviceArea}
                </li>
              </ul>
            </div>
            <HomeLeadForm />
          </div>
        </div>
      </section>
    </>
  );
}

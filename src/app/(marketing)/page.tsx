import Link from "next/link";
import { FactCounters } from "@/components/marketing/fact-counters";
import { HeroCarousel } from "@/components/marketing/hero-carousel";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { HomeLeadForm } from "@/components/marketing/home-lead-form";
import { SectionCarousel } from "@/components/marketing/section-carousel";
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
import { getTeamMembersView } from "@/lib/team";
import {
  showcaseServices,
  siteConfig,
} from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createClient();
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

  return (
    <>
      <HeroCarousel />

      <div className="philgen-trust-marquee" aria-label="Who we serve">
        <div className="philgen-trust-marquee__track">
          {[...homeTrustMarquee, ...homeTrustMarquee].map((item, i) => (
            <span key={`${item}-${i}`}>{item}</span>
          ))}
        </div>
      </div>

      <div className="feature wow fadeInUp">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-lg-4 col-md-12">
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="flaticon-worker" />
                </div>
                <div className="feature-text">
                  <h3>Construction & Renovation</h3>
                  <p>Residential, commercial, and industrial projects</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="flaticon-building" />
                </div>
                <div className="feature-text">
                  <h3>Architectural & Structural Design</h3>
                  <p>Modern, innovative, and sustainable designs.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="flaticon-call" />
                </div>
                <div className="feature-text">
                  <h3>Interior & Exterior Finishing</h3>
                  <p>High-end, elegant, and customized finishes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="philgen-welcome-section" aria-labelledby="welcome-heading">
        <div className="container">
          <div className="philgen-section-label">
            <span>01</span> Who we are
          </div>
          <div className="philgen-welcome-panel">
            <div className="philgen-welcome-panel__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/about.jpg"
                alt="Philgen construction team on a Nairobi project site"
                className="philgen-welcome-panel__img"
              />
              <div className="philgen-welcome-panel__badge">
                <strong>{siteConfig.stats.specialists}+</strong>
                <span>specialists on the ground</span>
              </div>
            </div>

            <div className="philgen-welcome-panel__copy">
              <p className="philgen-welcome-panel__eyebrow">About Philgen</p>
              <h2 id="welcome-heading">
                The accountability of a general contractor. The craft of a specialist team.
              </h2>
              <p className="philgen-welcome-panel__lead">
                Two founding engineers run every engagement end-to-end across Nairobi, Juja,
                and Greater Nairobi — with clear quotes, weekly photo proof, and one contact
                who owns the outcome.
              </p>

              <div className="philgen-welcome-panel__stats">
                <div>
                  <strong>{siteConfig.stats.completedProjects}+</strong>
                  <span>Projects delivered</span>
                </div>
                <div>
                  <strong>{siteConfig.stats.happyClients}+</strong>
                  <span>Happy clients</span>
                </div>
                <div>
                  <strong>24h</strong>
                  <span>Typical reply time</span>
                </div>
              </div>

              <ul className="philgen-welcome-panel__points">
                <li>
                  <i className="fas fa-check" aria-hidden />
                  Fixed-scope quotes before work starts
                </li>
                <li>
                  <i className="fas fa-check" aria-hidden />
                  Weekly site photos &amp; progress notes
                </li>
                <li>
                  <i className="fas fa-check" aria-hidden />
                  Engineer oversight on quality &amp; safety
                </li>
                <li>
                  <i className="fas fa-check" aria-hidden />
                  One accountable contact — always
                </li>
              </ul>

              <div className="philgen-welcome-panel__actions">
                <Link className="btn philgen-welcome-panel__btn philgen-welcome-panel__btn--primary" href="/contact">
                  Get a free quote
                </Link>
                <Link className="btn philgen-welcome-panel__btn philgen-welcome-panel__btn--ghost" href="/about">
                  Discover our story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="philgen-home-audience" aria-labelledby="audience-heading">
        <div className="container">
          <div className="philgen-section-label">
            <span>02</span> Who we serve
          </div>
          <div className="section-header text-center">
            <p>Choose your path</p>
            <h2 id="audience-heading">Built for homeowners, businesses, and developers</h2>
          </div>
          <div className="philgen-home-audience__grid">
            {homeAudiencePaths.map((path) => (
              <Link key={path.href} href={path.href} className="philgen-home-audience__card">
                <span className="philgen-home-audience__icon" aria-hidden>
                  <i className={`fas ${path.icon}`} />
                </span>
                <span className="philgen-home-audience__label">{path.label}</span>
                <h3>{path.title}</h3>
                <p>{path.body}</p>
                <span className="philgen-home-audience__more">
                  Explore <i className="fas fa-arrow-right" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FactCounters />

      <section className="philgen-home-build" aria-labelledby="build-heading">
        <div className="container">
          <div className="philgen-section-label">
            <span>03</span> What we build
          </div>
          <div className="section-header text-center">
            <p>From first sketch to final walkthrough</p>
            <h2 id="build-heading">Purpose-built delivery across homes and businesses</h2>
          </div>
          <div className="philgen-home-build__grid">
            {homeBuildPillars.map((pillar) => (
              <article className="philgen-home-build__card" key={pillar.num}>
                <span className="philgen-home-build__num">{pillar.num}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
                <ul className="philgen-home-build__tags">
                  {pillar.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <Link href={pillar.href}>
                  Explore <i className="fas fa-arrow-right" aria-hidden />
                </Link>
              </article>
            ))}
          </div>

          <div className="philgen-home-extras">
            <h3>Also part of every engagement</h3>
            <div className="philgen-home-extras__grid">
              {homeEngagementExtras.map((item) => (
                <Link key={item.title} href={item.href} className="philgen-home-extras__card">
                  <strong>{item.title}</strong>
                  <span>{item.body}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="philgen-home-process">
        <div className="container">
          <div className="philgen-section-label">
            <span>04</span> How we work
          </div>
          <div className="section-header text-center">
            <p>Simple process</p>
            <h2>From first conversation to final walkthrough</h2>
          </div>
          <div className="philgen-home-process__grid">
            {[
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
            ].map((item) => (
              <article className="philgen-home-process__card" key={item.step}>
                <span className="philgen-home-process__step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <p className="philgen-home-process__warranty">
            <i className="fas fa-shield-alt" aria-hidden /> Workmanship accountability backed by our{" "}
            <Link href="/guarantee">guarantee</Link>.
          </p>
        </div>
      </section>

      <section className="philgen-home-projects" aria-labelledby="projects-heading">
        <div className="container">
          <div className="philgen-section-label">
            <span>05</span> Selected projects
          </div>
          <div className="section-header text-center">
            <p>A track record across homes and businesses</p>
            <h2 id="projects-heading">Built to spec — with proof you can check</h2>
          </div>
          <div className="philgen-home-projects__grid">
            {homeSelectedProjects.map((project) => (
              <Link key={project.href} href={project.href} className="philgen-home-project-card">
                <div className="philgen-home-project-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt={project.title} />
                  <span>{project.type}</span>
                </div>
                <div className="philgen-home-project-card__body">
                  <h3>{project.title}</h3>
                  <p>
                    {project.location} · {project.meta}
                  </p>
                  <strong>{project.duration}</strong>
                </div>
              </Link>
            ))}
          </div>

          <div className="philgen-home-cta-inline">
            <div>
              <p className="philgen-home-cta-inline__eyebrow">Planning something similar?</p>
              <h3>We’ll start with a conversation — then a clear quote.</h3>
            </div>
            <div className="philgen-home-cta-inline__actions">
              <Link className="btn philgen-home-cta-band__primary" href="/contact?intent=quote">
                Start Your Project
              </Link>
              <Link className="btn philgen-home-cta-band__ghost" href="/projects/case-studies">
                View case studies
              </Link>
              <Link className="btn philgen-home-cta-band__ghost" href="/projects">
                Browse all projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="philgen-home-transform" aria-labelledby="transform-heading">
        <div className="container">
          <div className="section-header text-center">
            <p>Transformations</p>
            <h2 id="transform-heading">From active site to confident handover</h2>
          </div>
          <div className="philgen-home-transform__grid">
            {homeTransformations.map((item) => (
              <article className="philgen-home-transform__card" key={item.title}>
                <div className="philgen-home-transform__pair">
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.during} alt={`${item.title} — during works`} />
                    <figcaption>During works</figcaption>
                  </figure>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.after} alt={`${item.title} — after delivery`} />
                    <figcaption>Delivery</figcaption>
                  </figure>
                </div>
                <h3>{item.title}</h3>
                <p className="philgen-home-transform__loc">{item.location}</p>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="philgen-home-cta-band">
        <div className="container philgen-home-cta-band__inner">
          <div>
            <p className="philgen-home-cta-band__eyebrow">{homeCapacity.eyebrow}</p>
            <h2>{homeCapacity.title}</h2>
            <p>{homeCapacity.body}</p>
          </div>
          <div className="philgen-home-cta-band__actions">
            <Link className="btn philgen-home-cta-band__primary" href="/contact?intent=site-visit">
              Reserve a site visit
            </Link>
            <Link className="btn philgen-home-cta-band__ghost" href={homeCapacity.guaranteeHref}>
              {homeCapacity.guaranteeLabel}
            </Link>
          </div>
        </div>
      </section>

      <section className="philgen-home-pillars">
        <div className="container">
          <div className="section-header text-center">
            <p>Why Philgen</p>
            <h2>Predictable construction from day one</h2>
          </div>
          <div className="philgen-home-pillars__grid">
            {[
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
            ].map((pillar) => (
              <article className="philgen-home-pillars__card" key={pillar.title}>
                <span className="philgen-home-pillars__icon" aria-hidden>
                  <i className={`fas ${pillar.icon}`} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="philgen-home-values" aria-labelledby="values-heading">
        <div className="container">
          <div className="philgen-home-values__grid">
            <div>
              <div className="section-header text-left">
                <p>Mission · Vision · Values</p>
                <h2 id="values-heading">More than a contractor — a trusted partnership</h2>
              </div>
              <p className="philgen-home-values__mission">{siteConfig.mission}</p>
              <p className="philgen-home-values__vision">
                <strong>Vision.</strong> {siteConfig.vision}
              </p>
              <ul className="philgen-home-values__list">
                {siteConfig.values.slice(0, 4).map((value, i) => (
                  <li key={value.title}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{value.title}</strong>
                      <p>{value.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link className="btn" href="/why-philgen" style={{ background: "#030f27", color: "#fdbe33" }}>
                Why Philgen
              </Link>
            </div>
            {founder ? (
              <aside className="philgen-home-quote">
                <p className="philgen-home-quote__mark" aria-hidden>
                  “
                </p>
                <blockquote>
                  A project is only as good as the plan and the reporting behind it. We obsess
                  over both — so the build stays predictable.
                </blockquote>
                <div className="philgen-home-quote__person">
                  <TeamMemberPhoto
                    src={founder.image}
                    fallback={founder.imageFallback}
                    alt={founder.name}
                  />
                  <div>
                    <strong>{founder.name}</strong>
                    {founder.title &&
                    !founder.role
                      .toLowerCase()
                      .startsWith(founder.title.trim().toLowerCase()) ? (
                      <span>{founder.title}</span>
                    ) : null}
                    <span>{founder.role}</span>
                  </div>
                </div>
                <Link href={`/team/${founder.slug}`}>Meet the leadership</Link>
              </aside>
            ) : null}
          </div>
        </div>
      </section>

      <div className="service philgen-home-services">
        <div className="container">
          <div className="section-header text-center">
            <p>Full service catalog</p>
            <h2>Explore numbered solutions</h2>
          </div>
          <SectionCarousel ariaLabel="Services" perViewDesktop={3} perViewTablet={2}>
            {showcaseServices.map((service, index) => (
              <div className="philgen-service-card" key={service.title}>
                <div className="philgen-service-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={service.image} alt="" />
                  <span className="philgen-service-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="philgen-service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                  <p className="philgen-service-card__price">{service.priceNote}</p>
                  <Link className="btn" href={service.href}>
                    Explore service <i className="fas fa-arrow-right" aria-hidden />
                  </Link>
                </div>
              </div>
            ))}
          </SectionCarousel>
          <div className="text-center mt-4">
            <Link className="btn" href="/services" style={{ background: "#030f27", color: "#fdbe33" }}>
              Browse all services
            </Link>
          </div>
        </div>
      </div>

      <div className="team philgen-home-team">
        <div className="container">
          <div className="section-header text-center">
            <p>Our Team</p>
            <h2>Founding engineers</h2>
          </div>
          <ul className="philgen-home-team__strength">
            {homeTeamStrength.map((item) => (
              <li key={item}>
                <i className="fas fa-check" aria-hidden /> {item}
              </li>
            ))}
          </ul>
          <div className="row justify-content-center">
            {teamMembers.map((member) => (
              <div className="col-lg-5 col-md-6 mb-4" key={member.slug}>
                <Link href={`/team/${member.slug}`} className="philgen-team-card">
                  <div className="philgen-team-card__img">
                    <TeamMemberPhoto
                      src={member.image}
                      alt={member.name}
                      fallback={
                        member.slug === "gideon-matito" ? "/img/team-4.jpg" : undefined
                      }
                    />
                  </div>
                  <div className="philgen-team-card__body">
                    <h2>{member.name}</h2>
                    {"title" in member &&
                    member.title &&
                    !member.role
                      .toLowerCase()
                      .startsWith(String(member.title).trim().toLowerCase()) ? (
                      <p className="philgen-team-card__title">{member.title}</p>
                    ) : null}
                    <p>{member.role}</p>
                    <span className="philgen-team-card__cta">
                      View profile <i className="fas fa-arrow-right" aria-hidden />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center mt-2 mb-3">
            Backed by {siteConfig.stats.specialists}+ specialists on the ground.
          </p>
          <div className="text-center">
            <Link
              className="btn"
              href="/team"
              style={{
                background: "#030f27",
                color: "#fdbe33",
                borderRadius: 0,
                padding: "10px 25px",
              }}
            >
              Meet the team
            </Link>
          </div>
        </div>
      </div>

      <FaqAccordion />

      <div className="testimonial philgen-home-testimonials">
        <div className="container">
          <div className="section-header text-center">
            <p>Testimonials</p>
            <h2>What clients say</h2>
          </div>
          <TestimonialCarousel items={testimonials} />
        </div>
      </div>

      <div className="blog philgen-home-blog">
        <div className="container">
          <div className="section-header text-center">
            <p>Latest Blog</p>
            <h2>Latest From Our Blog</h2>
          </div>
          <SectionCarousel ariaLabel="Blog posts" perViewDesktop={3} perViewTablet={2}>
            {posts.map((post) => (
              <article className="philgen-blog-card" key={post.title}>
                <Link href={post.href} className="philgen-blog-card__link">
                  <div className="philgen-blog-card__img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.img} alt="" />
                  </div>
                  <div className="philgen-blog-card__body">
                    <span className="philgen-blog-card__cat">{post.category}</span>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <span className="philgen-blog-card__more">
                      Read article <i className="fas fa-arrow-right" aria-hidden />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </SectionCarousel>
          <div className="text-center mt-4">
            <Link className="btn" href="/blog">
              View all articles
            </Link>
          </div>
        </div>
      </div>

      <section className="philgen-home-close" aria-labelledby="close-heading">
        <div className="container philgen-home-close__inner">
          <div className="philgen-home-close__info">
            <div className="philgen-section-label philgen-section-label--light">
              <span>07</span> Next step
            </div>
            <h2 id="close-heading">Your next project starts here</h2>
            <p>
              Have a renovation, build, or site programme in mind? Tell us what you want to
              achieve — we’ll reply with clear next steps.
            </p>
            <ul className="philgen-home-close__meta">
              <li>
                <i className="fas fa-phone-alt" aria-hidden />
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phoneDisplay}</a>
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
      </section>
    </>
  );
}

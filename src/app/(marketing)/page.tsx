import Link from "next/link";
import { FactCounters } from "@/components/marketing/fact-counters";
import { HeroCarousel } from "@/components/marketing/hero-carousel";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { SectionCarousel } from "@/components/marketing/section-carousel";
import { TeamMemberPhoto } from "@/components/marketing/team-member-photo";
import { TestimonialCarousel } from "@/components/marketing/testimonial-carousel";
import {
  showcaseServices,
  siteConfig,
  teamMembers,
} from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createClient();
  const [{ data: dbTestimonials }, { data: blogPosts }] = await Promise.all([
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
          img: p.cover_image || "/img/blog-1.jpg",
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

  return (
    <>
      <HeroCarousel />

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

      <div className="about wow fadeInUp philgen-welcome-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-6">
              <div className="about-img philgen-welcome-visual">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/site/welcome-blend.png"
                  alt=""
                  className="philgen-welcome-visual__blend"
                />
              </div>
            </div>
            <div className="col-lg-7 col-md-6">
              <div className="section-header text-left">
                <p>Welcome to Philgen</p>
                <h2>Engineer-led builds with weekly proof — not guesswork.</h2>
              </div>
              <div className="about-text">
                <p>
                  Two founding engineers run every engagement end-to-end, backed by{" "}
                  {siteConfig.stats.specialists}+ specialists on site. You get clear
                  quotes, photo reports, and delivery accountability across Nairobi,
                  Juja, and Greater Nairobi.
                </p>
                <ul className="philgen-convert-points">
                  <li>
                    <i className="fas fa-check-circle" aria-hidden /> Fixed-scope quotes before
                    work starts
                  </li>
                  <li>
                    <i className="fas fa-camera" aria-hidden /> Weekly site photos &amp; progress
                    notes
                  </li>
                  <li>
                    <i className="fas fa-hard-hat" aria-hidden /> Engineer oversight on quality
                    &amp; safety
                  </li>
                  <li>
                    <i className="fas fa-comments" aria-hidden /> One accountable contact —
                    always
                  </li>
                </ul>
                <div className="philgen-convert-actions">
                  <Link className="btn philgen-convert-btn philgen-convert-btn--primary" href="/contact">
                    <i className="fas fa-file-invoice" aria-hidden /> Get a free quote
                  </Link>
                  <Link className="btn philgen-convert-btn philgen-convert-btn--ghost" href="/estimator">
                    <i className="fas fa-calculator" aria-hidden /> Estimate costs
                  </Link>
                  <Link className="btn philgen-convert-btn philgen-convert-btn--link" href="/projects/case-studies">
                    <i className="fas fa-folder-open" aria-hidden /> View case studies
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FactCounters />

      <div className="service philgen-home-services">
        <div className="container">
          <div className="section-header text-center">
            <p>Our Services</p>
            <h2>What We Offer</h2>
          </div>
          <SectionCarousel ariaLabel="Services" perViewDesktop={3} perViewTablet={2}>
            {showcaseServices.map((service) => (
              <div className="philgen-service-card" key={service.title}>
                <div className="philgen-service-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={service.image} alt="" />
                </div>
                <div className="philgen-service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                  <p className="philgen-service-card__price">{service.priceNote}</p>
                  <Link className="btn" href={service.href}>
                    Learn more <i className="fas fa-arrow-right" aria-hidden />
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
    </>
  );
}

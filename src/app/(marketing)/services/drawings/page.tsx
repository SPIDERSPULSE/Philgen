import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ConvertSection } from "@/components/marketing/convert-sections";
import { DrawingTemplateStudio } from "@/components/marketing/drawing-template-studio";
import { ServiceInquiryForm } from "@/components/marketing/service-inquiry-form";
import { JsonLd, businessId, faqJsonLd } from "@/components/seo/json-ld";
import {
  drawingFaqs,
  drawingPacks,
  drawingTypes,
} from "@/lib/drawings-content";
import { DrawingLibrary } from "@/components/marketing/drawing-library";
import { pageMeta } from "@/lib/seo";
import { ogImagePath } from "@/lib/seo-pages";
import { siteConfig } from "@/lib/site";

export const metadata = pageMeta("/services/drawings");

const path = "/services/drawings";

export default function ProjectDrawingsPage() {
  const faqs = drawingFaqs.map((item) => ({ q: item.q, a: item.a }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Project Drawings",
          description:
            "Architectural, structural, mechanical and electrical drawings for sites in Nairobi and nearby counties, with starter templates.",
          url: `${siteConfig.url}${path}`,
          image: `${siteConfig.url}${ogImagePath(path)}`,
          serviceType: "Construction drawings",
          provider: { "@id": businessId },
          areaServed: [
            { "@type": "City", name: "Nairobi" },
            { "@type": "AdministrativeArea", name: "Kiambu County" },
            { "@type": "Country", name: "Kenya" },
          ],
          offers: {
            "@type": "Offer",
            priceCurrency: "KES",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "KES",
              minPrice: 5000,
              description: "Starter drawing packs from KSh 5,000",
            },
            url: `${siteConfig.url}${path}`,
          },
        }}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHeader title="Project Drawings" crumb="Service" />

      <ConvertSection id="promise" className="philgen-service-hero" align="left">
        <div className="row align-items-center">
          <div className="col-lg-5 mb-4 mb-lg-0">
            <div className="about-img philgen-service-hero__media">
              <Image
                src="/img/pg/design.jpg"
                alt="Philgen project drawings for a Kenyan building site"
                width={800}
                height={600}
                className="philgen-service-hero__img"
                priority
              />
            </div>
          </div>
          <div className="col-lg-7">
            <p className="pg-meta">From KSh 5,000</p>
            <h2 id="heading-promise">Drawings the site team can build from</h2>
            <p>
              If the mason, the electrician and the county file are looking at different sketches,
              the job slows down and the quote drifts. Philgen prepares project drawings for
              homes, extensions, shops and compound works around Nairobi, Juja and Kiambu.
            </p>
            <p>
              We cover architectural, structural, mechanical, electrical, plumbing and drainage
              sheets. Browse our sample plans below, or start from a ready brief if all you have
              is a sketch and a few site photos.
            </p>
            <p className="pg-price-box">Starter packs from KSh 5,000. Larger sets are quoted after we read the brief.</p>
            <div className="philgen-service-cta-row">
              <Link className="btn" href="/contact?service=drawings&intent=quote">
                Request a drawing quote
              </Link>
              <a className="btn philgen-btn-secondary" href="#section-fit">
                Browse sample plans
              </a>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Fit" title="Sample plans and templates">
        <p className="philgen-convert__lead text-center">
          Open any drawing to see it up close and read what it covers. Download a free copy if you
          like it, or ask us to adapt it to your plot.
        </p>
        <DrawingLibrary />
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Delivery" title="What we draw and what it costs">
        <div className="pg-grid pg-grid--3">
          {drawingTypes.map((item) => (
            <div key={item.title} className="philgen-convert__card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>

        <div className="pg-draw-packs">
          {drawingPacks.map((pack) => (
            <div key={pack.name} className="pg-draw-packs__card">
              <p className="pg-meta">{pack.price}</p>
              <h3>{pack.name}</h3>
              <p>{pack.body}</p>
            </div>
          ))}
        </div>

        <h3 className="pg-draw-subhead">Who books drawings with us</h3>
        <div className="pg-grid pg-grid--3">
          <div className="philgen-convert__card">
            <h3>Owners ready to build</h3>
            <p>You have a plot or an existing house and need sheets a contractor can price without guessing.</p>
          </div>
          <div className="philgen-convert__card">
            <h3>People stuck at approvals</h3>
            <p>The county, a bank or a buyer asked for drawings and the last set is incomplete or out of date.</p>
          </div>
          <div className="philgen-convert__card">
            <h3>Contractors who need a clean set</h3>
            <p>Work is about to start, but structure, power or drainage was never drawn against the floor plan.</p>
          </div>
        </div>

        <h3 className="pg-draw-subhead">Write your own drawing brief</h3>
        <DrawingTemplateStudio />
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Proof" title="Straight answers before you pay">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {faqs.map((item) => (
              <div key={item.q} className="philgen-service-faq philgen-convert__card">
                <h3>{item.q}</h3>
                <p className="mb-0">{item.a}</p>
              </div>
            ))}
            <p className="text-center">
              Need the wider design package as well? See{" "}
              <Link href="/services/design">architectural and structural design</Link>.
            </p>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="close" eyebrow="Start here" title="Send the brief. We will price the sheets.">
        <div className="row align-items-start">
          <div className="col-lg-5 mb-4">
            <p className="philgen-convert__lead" style={{ marginLeft: 0, color: "#fff" }}>
              Tell us the plot, the building and which drawings you need. Starter packs begin at
              KSh 5,000. We reply with the sheet list and the next step, usually within 24 hours.
            </p>
            <div className="philgen-convert__cta-row" style={{ justifyContent: "flex-start" }}>
              <Link className="btn" href="/contact?service=drawings">
                Talk to Philgen
              </Link>
              <a className="btn philgen-btn-secondary" href={siteConfig.social.whatsapp}>
                WhatsApp the brief
              </a>
            </div>
          </div>
          <div className="col-lg-7 mb-4">
            <ServiceInquiryForm serviceSlug="drawings" serviceTitle="Project Drawings" />
          </div>
        </div>
      </ConvertSection>
    </>
  );
}

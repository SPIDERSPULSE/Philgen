import Link from "next/link";

export function AboveFoldCta({
  title,
  body,
  primaryHref = "/contact",
  primaryLabel = "Get A Quote",
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  body: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="feature wow fadeInUp" style={{ paddingTop: 28, paddingBottom: 28 }}>
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <span className="feature-item" style={{ background: "transparent" }}>
              <div className="feature-text">
                <h3 style={{ color: "#030f27", marginBottom: 8 }}>{title}</h3>
                <p className="mb-0">{body}</p>
              </div>
            </span>
          </div>
          <div className="col-lg-4 text-lg-right mt-3 mt-lg-0">
            <Link className="btn" href={primaryHref}>
              {primaryLabel}
            </Link>
            {secondaryHref && secondaryLabel ? (
              <>
                {" "}
                <Link className="btn" href={secondaryHref} style={{ marginLeft: 8 }}>
                  {secondaryLabel}
                </Link>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
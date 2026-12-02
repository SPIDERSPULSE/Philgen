import Link from "next/link";

export function ProjectsCtaBand({
  headline = "Ready to see this level of care on your site?",
  body = "Book a consultation or run a quick cost estimate — we respond within 24 hours across Nairobi and environs.",
}: {
  headline?: string;
  body?: string;
}) {
  return (
    <div className="about" style={{ paddingTop: 45, paddingBottom: 60 }}>
      <div className="container text-center">
        <MotionSafeSectionHeader headline={headline} body={body} />
        <Link className="btn" href="/contact">
          Book consultation
        </Link>{" "}
        <Link className="btn" href="/estimator" style={{ marginLeft: 8 }}>
          Cost estimator
        </Link>
      </div>
    </div>
  );
}

function MotionSafeSectionHeader({
  headline,
  body,
}: {
  headline: string;
  body: string;
}) {
  return (
    <>
      <h2 style={{ color: "#030f27", marginBottom: 12 }}>{headline}</h2>
      <p style={{ maxWidth: 640, margin: "0 auto 24px" }}>{body}</p>
    </>
  );
}
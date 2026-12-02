import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Redirecting to Philgen",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ to?: string }>;
};

const FALLBACK = "https://philgen.vercel.app/";

export default async function RedirectedWelcomePage({ searchParams }: Props) {
  const params = await searchParams;
  const target =
    params.to && params.to.startsWith("https://philgen.vercel.app")
      ? params.to
      : FALLBACK;

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        background:
          "radial-gradient(circle at top left, #1f3b2c 0%, #0b1510 55%, #070b09 100%)",
        color: "#f4f7f2",
        fontFamily:
          '"Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      <meta httpEquiv="refresh" content={`3;url=${target}`} />
      <div style={{ maxWidth: 520, textAlign: "center" }}>
        <p
          style={{
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontSize: 12,
            opacity: 0.75,
            marginBottom: 12,
          }}
        >
          Philgen Constructions
        </p>
        <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", margin: "0 0 12px" }}>
          You found our typo preview link
        </h1>
        <p style={{ opacity: 0.9, lineHeight: 1.55, marginBottom: 28 }}>
          The live site is now at <strong>philgen.vercel.app</strong> (one L).
          Sending you there in a moment.
        </p>
        <a
          href={target}
          style={{
            display: "inline-block",
            padding: "12px 22px",
            borderRadius: 999,
            background: "#c9a227",
            color: "#111",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Continue to Philgen
        </a>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `setTimeout(function(){window.location.replace(${JSON.stringify(target)});}, 2800);`,
        }}
      />
    </main>
  );
}

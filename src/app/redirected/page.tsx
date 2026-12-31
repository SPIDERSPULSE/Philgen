import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Redirecting to Philgen",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ to?: string }>;
};

const HOME = "https://philgen.vercel.app/";

/** Only ever sends people to our own site, whatever the link says. */
function safeTarget(to: string | undefined) {
  try {
    const url = new URL(to ?? HOME);
    return url.origin === new URL(HOME).origin ? url.href : HOME;
  } catch {
    return HOME;
  }
}

export default async function RedirectedWelcomePage({ searchParams }: Props) {
  const params = await searchParams;
  const target = safeTarget(params.to);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        background:
          "#0c0c0d",
        color: "#fbfaf8",
        fontFamily: "var(--font-sans), system-ui, sans-serif",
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
            background: "#d6a04a",
            color: "#111",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Continue to Philgen
        </a>
      </div>
    </main>
  );
}

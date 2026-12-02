import Link from "next/link";

const links = [
  {
    href: "/blog",
    title: "Blog",
    description: "Guides and updates on Kenyan construction project management.",
  },
  {
    href: "/toolkit",
    title: "Toolkit",
    description: "Checklists and templates you can use on your build.",
  },
  {
    href: "/faq",
    title: "FAQ",
    description: "Answers to common client questions about working with Philgen.",
  },
];

export default function PortalKnowledgePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Knowledge base</h1>
      <p className="mt-2 text-muted">Resources from the public site, linked for quick access.</p>

      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {links.map((item) => (
          <li key={item.href} className="rounded-2xl border border-line bg-white p-6">
            <h2 className="text-lg font-bold text-navy">{item.title}</h2>
            <p className="mt-2 text-sm text-muted">{item.description}</p>
            <Link
              href={item.href}
              className="mt-4 inline-block text-sm font-semibold text-orange"
            >
              Open {item.title.toLowerCase()} →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
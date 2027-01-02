"use client";

import { FormEvent, useMemo, useState } from "react";
import { whatsappHref } from "@/lib/whatsapp";

const kinds = [
  { id: "architectural", label: "Architectural" },
  { id: "structural", label: "Structural" },
  { id: "mechanical", label: "Mechanical" },
  { id: "electrical", label: "Electrical" },
] as const;

export function DrawingTemplateStudio() {
  const [kind, setKind] = useState<(typeof kinds)[number]["id"]>("architectural");
  const [project, setProject] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  function escapeHtml(value: string) {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const preview = useMemo(() => {
    const title = kinds.find((item) => item.id === kind)?.label ?? "Project";
    return {
      title: `${title} drawing brief`,
      project: project.trim() || "Your project name",
      location: location.trim() || "Plot location",
      notes: notes.trim() || "Add the rooms, services or constraints you already know.",
    };
  }, [kind, location, notes, project]);

  function download(e: FormEvent) {
    e.preventDefault();
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(preview.title)}</title>
  <style>
    body { font-family: Georgia, serif; margin: 40px; color: #0c0c0d; }
    h1 { margin-bottom: 8px; }
    p { line-height: 1.5; }
    .box { border: 1px solid #d6a04a; padding: 16px 18px; margin-top: 18px; }
  </style>
</head>
<body>
  <p>Philgen Constructions · drawing brief</p>
  <h1>${escapeHtml(preview.title)}</h1>
  <p><strong>Project:</strong> ${escapeHtml(preview.project)}</p>
  <p><strong>Location:</strong> ${escapeHtml(preview.location)}</p>
  <div class="box">
    <p><strong>What to show on the drawings</strong></p>
    <p>${escapeHtml(preview.notes).replace(/\n/g, "<br />")}</p>
  </div>
  <p>Send this brief to Philgen with any sketches or site photos. Starter packs begin at KSh 5,000.</p>
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `philgen-${kind}-drawing-brief.html`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="pg-draw-studio">
      <form className="pg-draw-studio__form" onSubmit={download}>
        <label>
          Drawing type
          <select value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}>
            {kinds.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Project name
          <input value={project} onChange={(e) => setProject(e.target.value)} placeholder="Juja bungalow extension" />
        </label>
        <label>
          Location
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Nairobi, Kiambu or Juja" />
        </label>
        <label>
          What should the drawings show?
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Three bedrooms, a shop front, new drainage line…"
          />
        </label>
        <button className="btn" type="submit">
          Save my brief
        </button>
      </form>
      <aside className="pg-draw-studio__preview" aria-live="polite">
        <p className="pg-meta">Your brief preview</p>
        <h3>{preview.title}</h3>
        <p>
          <strong>{preview.project}</strong>
          <br />
          {preview.location}
        </p>
        <p>{preview.notes}</p>
        <a href={whatsappHref(`Hi Philgen, I'd like a quote for drawings.\n${preview.title}\nProject: ${preview.project}\nLocation: ${preview.location}\n${preview.notes}`)} target="_blank" rel="noopener noreferrer">
          Send this brief on WhatsApp
        </a>
      </aside>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "philgen_font_size";
type Size = "sm" | "md" | "lg";

const SIZES: Size[] = ["sm", "md", "lg"];

function applySize(size: Size) {
  document.documentElement.dataset.philgenFontSize = size;
}

export function FontSizeToggle() {
  const [size, setSize] = useState<Size>("md");

  useEffect(() => {
    let initial: Size = "md";
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Size | null;
      if (saved && SIZES.includes(saved)) initial = saved;
    } catch {
      /* ignore */
    }
    setSize(initial);
    applySize(initial);
  }, []);

  function cycle() {
    const idx = SIZES.indexOf(size);
    const next = SIZES[(idx + 1) % SIZES.length]!;
    setSize(next);
    applySize(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }

  const labels: Record<Size, string> = { sm: "A−", md: "A", lg: "A+" };

  return (
    <button
      type="button"
      className="philgen-font-size-toggle"
      onClick={cycle}
      aria-label={`Text size: ${size}. Click to change.`}
      title="Text size"
    >
      {labels[size]}
    </button>
  );
}
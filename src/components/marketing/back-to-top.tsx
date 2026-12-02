"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollUp() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!show) return null;

  return (
    <button
      type="button"
      className="philgen-back-to-top"
      onClick={scrollUp}
      aria-label="Back to top"
    >
      <i className="fa fa-arrow-up" aria-hidden />
    </button>
  );
}
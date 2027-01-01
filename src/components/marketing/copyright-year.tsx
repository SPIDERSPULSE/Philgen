"use client";

import { useEffect, useState } from "react";
import { currentCopyrightYear } from "@/lib/copyright-year";

export function CopyrightYear() {
  const [year, setYear] = useState(currentCopyrightYear);

  useEffect(() => {
    const sync = () => setYear(currentCopyrightYear());
    sync();
    const timer = window.setInterval(sync, 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}

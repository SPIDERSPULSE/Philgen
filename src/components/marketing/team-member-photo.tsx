"use client";

import { useState } from "react";

type Props = {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function TeamMemberPhoto({ src, fallback, alt, className, priority }: Props) {
  const [url, setUrl] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt}
      className={className}
      fetchPriority={priority ? "high" : undefined}
      onError={() => {
        if (fallback && url !== fallback) setUrl(fallback);
      }}
      style={{ width: "100%", height: "auto", display: "block" }}
    />
  );
}

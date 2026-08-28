"use client";

import { useState } from "react";

export default function ImageSlot({
  src,
  alt,
  label,
  ratio = "16 / 10",
}: {
  src: string;
  alt: string;
  label: string;
  ratio?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="imgslot" style={{ aspectRatio: ratio }}>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-4.5-4.5L7 20" />
        </svg>
        <span>{label}</span>
      </div>
    );
  }

  return (
    <div className="imgwrap" style={{ aspectRatio: ratio }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
    </div>
  );
}

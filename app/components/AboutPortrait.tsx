"use client";

import { useEffect, useState } from "react";

interface AboutPortraitProps {
  src: string;
}

export function AboutPortrait({ src }: AboutPortraitProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsOpen(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <figure className={`about-character${isOpen ? " is-loaded" : ""}`}>
      <span className="about-character-orbit" aria-hidden="true" />
      <span className="about-character-line" aria-hidden="true" />
      <span className="about-character-glint" aria-hidden="true" />
      {isOpen && (
        // The portrait is intentionally client-only so social-link crawlers do not use it as a preview image.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt="Nipun wearing sunglasses and a glasses cord"
          width="1024"
          height="1536"
          loading="lazy"
          decoding="async"
        />
      )}
    </figure>
  );
}

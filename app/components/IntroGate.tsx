"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type IntroPhase = "identity" | "work" | "exit";

export function IntroGate() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(pathname === "/");
  const [phase, setPhase] = useState<IntroPhase>("identity");

  useEffect(() => {
    if (pathname !== "/" || !visible) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("intro-active");

    if (reduceMotion) {
      document.documentElement.classList.remove("intro-active");
      const reduceTimer = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(reduceTimer);
    }

    const timers = [
      window.setTimeout(() => setPhase("work"), 1180),
      window.setTimeout(() => setPhase("exit"), 3880),
      window.setTimeout(() => {
        setVisible(false);
        document.documentElement.classList.remove("intro-active");
      }, 4780),
    ];

    return () => {
      timers.forEach(window.clearTimeout);
      document.documentElement.classList.remove("intro-active");
    };
  }, [pathname, visible]);

  const finishIntro = () => {
    setPhase("exit");
    window.setTimeout(() => {
      setVisible(false);
      document.documentElement.classList.remove("intro-active");
    }, 720);
  };

  if (pathname !== "/" || !visible) return null;

  return (
    <div className={`intro-gate phase-${phase}`} role="dialog" aria-label="Portfolio introduction">
      <div className="intro-atmosphere" aria-hidden="true" />
      <div className="intro-frame">
        <div className="intro-topline">
          <span>Portfolio / 2026</span>
        </div>

        <div className="intro-identity" aria-label="Nipun Patel Thumu — software engineering portfolio">
          <span className="intro-name intro-name-first">NIPUN</span>
          <span className="intro-name intro-name-last">PATEL THUMU</span>
          <p>Engineering systems that hold their line.</p>
        </div>

        <div className="intro-work" aria-hidden="true">
          <span><small>01</small><strong>Backend systems</strong></span>
          <span><small>02</small><strong>Distributed systems</strong></span>
          <span><small>03</small><strong>Applied AI</strong></span>
        </div>

        <div className="intro-progress" aria-hidden="true">
          <span>Preparing the portfolio</span>
          <i><b /></i>
          <strong>100%</strong>
        </div>

        <button type="button" onClick={finishIntro}>Skip intro ↗</button>
      </div>
    </div>
  );
}

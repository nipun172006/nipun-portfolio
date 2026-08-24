"use client";

import { useEffect, useRef } from "react";

const motionSelectors = [
  ".section-heading",
  ".project-card",
  ".experience-institution",
  ".experience-role",
  ".capability-grid article",
  ".coursework-grid article",
  ".coursework-details",
  ".about-heading > *",
  ".about-copy > *",
  ".contact > .section-index",
  ".contact-copy > *",
  ".contact-orbit",
  ".projects-hero > *",
  ".featured-index-card",
  ".additional-grid article",
  ".foundation-heading > *",
  ".foundation-grid article",
  ".projects-closing > *",
  ".case-hero > *",
  ".case-architecture",
  ".case-section-label",
  ".case-two-column article",
  ".decision-grid article",
  ".case-list-columns article",
  ".case-honesty-grid article",
  ".case-navigation a",
  ".architecture-step",
  ".footer-top > *",
  ".footer-links a",
  ".footer-bottom > *",
].join(",");

export function SiteMotion() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observed = new WeakSet<Element>();
    const interactiveCards = new WeakSet<Element>();
    const cardCleanups: Array<() => void> = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in-view");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7%" },
    );

    const revealVisible = () => {
      document.querySelectorAll<HTMLElement>(".motion-target:not(.is-in-view)").forEach((element) => {
        const bounds = element.getBoundingClientRect();
        if (bounds.top >= window.innerHeight * 0.94 || bounds.bottom <= 0) return;
        element.classList.add("is-in-view");
        observer.unobserve(element);
      });
    };

    const scan = () => {
      document.querySelectorAll<HTMLElement>(motionSelectors).forEach((element, index) => {
        if (observed.has(element)) return;
        observed.add(element);
        element.classList.add("motion-target");
        element.style.setProperty("--motion-order", String(index % 6));
        if (reduceMotion) element.classList.add("is-in-view");
        else observer.observe(element);
      });

      const cards = document.querySelectorAll<HTMLElement>(
        ".project-card, .featured-index-card, .additional-grid article",
      );
      cards.forEach((card) => {
        if (interactiveCards.has(card)) return;
        interactiveCards.add(card);
        const onPointerMove = (event: PointerEvent) => {
          const bounds = card.getBoundingClientRect();
          const x = ((event.clientX - bounds.left) / Math.max(bounds.width, 1)) * 100;
          const y = ((event.clientY - bounds.top) / Math.max(bounds.height, 1)) * 100;
          card.style.setProperty("--pointer-x", `${x.toFixed(2)}%`);
          card.style.setProperty("--pointer-y", `${y.toFixed(2)}%`);
        };
        const resetPointer = () => {
          card.style.setProperty("--pointer-x", "50%");
          card.style.setProperty("--pointer-y", "50%");
        };
        card.addEventListener("pointermove", onPointerMove, { passive: true });
        card.addEventListener("pointerleave", resetPointer, { passive: true });
        cardCleanups.push(() => {
          card.removeEventListener("pointermove", onPointerMove);
          card.removeEventListener("pointerleave", resetPointer);
        });
      });

      document.querySelectorAll<HTMLElement>(".featured-index-card").forEach((card, index) => {
        card.style.setProperty("--stack-index", String(index));
      });
      revealVisible();
    };

    const updateProgress = () => {
      const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      document.querySelectorAll<HTMLElement>(".project-card, .featured-index-card").forEach((card) => {
        const bounds = card.getBoundingClientRect();
        const cardCenter = bounds.top + bounds.height / 2;
        const offset = Math.max(-1, Math.min(1, (cardCenter - window.innerHeight / 2) / window.innerHeight));
        card.style.setProperty("--scroll-offset", offset.toFixed(3));
      });
      revealVisible();
    };

    let scanFrame = 0;
    const mutationObserver = new MutationObserver(() => {
      window.cancelAnimationFrame(scanFrame);
      cardCleanups.forEach((cleanup) => cleanup());
      scanFrame = window.requestAnimationFrame(scan);
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    scan();
    updateProgress();
    window.requestAnimationFrame(revealVisible);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.cancelAnimationFrame(scanFrame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return <div className="site-progress" ref={progressRef} aria-hidden="true" />;
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";

const internalLinks = [
  { href: "/", label: "Home", match: "home" },
  { href: "/projects", label: "Projects", match: "projects" },
  { href: "/#coursework", label: "Coursework", match: "home" },
  { href: "/#about", label: "About", match: "home" },
  { href: "/#contact", label: "Contact", match: "home" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>("a");
    const focusTimer = window.setTimeout(() => firstLink?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (label: (typeof internalLinks)[number]["label"]) =>
    label === "Projects" ? pathname.startsWith("/projects") : label === "Home" && pathname === "/";

  return (
    <header className="site-header shell">
      <Link className="wordmark" href="/" aria-label={`${profile.fullName}, home`}>
        <span className="wordmark-mark" aria-hidden="true">
          {profile.profilePhotoPath ? (
            // The direct asset avoids the Vinext image-optimizer path, which is
            // not available in the local Cloudflare preview runtime.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.profilePhotoPath} alt="" />
          ) : (
            "NP"
          )}
        </span>
        <span>{profile.fullName}</span>
      </Link>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {internalLinks.map((link) => (
          <Link
            className={isActive(link.label) ? "nav-active" : undefined}
            href={link.href}
            key={link.label}
            aria-current={
              (link.label === "Home" && pathname === "/") ||
              (link.label === "Projects" && pathname.startsWith("/projects"))
                ? "page"
                : undefined
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="header-socials desktop-socials">
        {profile.professionalEmail && (
          <a className="text-link" href={`mailto:${profile.professionalEmail}`}>
            Email <span aria-hidden="true">↗</span>
          </a>
        )}
        {profile.linkedInUrl && (
          <a className="text-link" href={profile.linkedInUrl} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        )}
        <a className="text-link" href={profile.githubUrl} target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
        {profile.resumePath && (
          <a
            className="text-link"
            href={profile.resumePath}
            download="Nipun_Patel_Thumu_Resume.pdf"
          >
            Résumé <span aria-hidden="true">↓</span>
          </a>
        )}
      </div>

      <button
        ref={buttonRef}
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span>{open ? "Close" : "Menu"}</span>
        <i aria-hidden="true" />
      </button>

      <div
        ref={menuRef}
        className={`mobile-menu${open ? " is-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation">
          {internalLinks.map((link, index) => (
            <Link href={link.href} key={link.label} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>{link.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-socials">
          {profile.professionalEmail && (
            <a href={`mailto:${profile.professionalEmail}`} tabIndex={open ? 0 : -1}>Email ↗</a>
          )}
          {profile.linkedInUrl && (
            <a href={profile.linkedInUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>LinkedIn ↗</a>
          )}
          <a href={profile.githubUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>GitHub ↗</a>
          {profile.resumePath && (
            <a
              href={profile.resumePath}
              download="Nipun_Patel_Thumu_Resume.pdf"
              tabIndex={open ? 0 : -1}
            >
              Résumé ↓
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

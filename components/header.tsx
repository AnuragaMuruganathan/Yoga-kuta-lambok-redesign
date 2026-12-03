"use client";

import { useRef, useState, type MouseEvent } from "react";
import { bookingUrl } from "@/lib/links";

const navItems = [
  { label: "Stay", id: "stay" },
  { label: "Dining", id: "dining" },
  { label: "Wellness", id: "wellness" },
  { label: "Explore", id: "explore" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    setOpen(false);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;
        const headerHeight = headerRef.current?.offsetHeight ?? 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
        window.history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
      });
    });
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-row">
        <a className="wordmark" href="#home" onClick={(event) => scrollToSection(event, "home")}>
          RASCALS KUTA LOMBOK
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(event) => scrollToSection(event, item.id)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="button button-small header-book" href={bookingUrl} target="_blank" rel="noreferrer">
            Book your stay
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      {open ? (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(event) => scrollToSection(event, item.id)}>
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={(event) => scrollToSection(event, "contact")}>
            Contact
          </a>
        </nav>
      ) : null}
    </header>
  );
}

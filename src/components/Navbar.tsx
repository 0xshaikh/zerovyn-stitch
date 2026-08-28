"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#opportunity", label: "Opportunity" },
  { href: "#approach", label: "Approach" },
  { href: "#challenge", label: "Challenge" },
  { href: "#streams", label: "Streams" },
  { href: "#method", label: "Method" },
  { href: "#roadmap", label: "Roadmap" },
];

function LogoMark() {
  return (
    <svg width="24" height="24" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="zg-nav" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#16B84F" />
          <stop offset="100%" stopColor="#009A49" />
        </linearGradient>
        <clipPath id="zl">
          <rect x="0" y="0" width="47" height="100" />
        </clipPath>
        <clipPath id="zr">
          <rect x="53" y="0" width="47" height="100" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="35" fill="none" stroke="url(#zg-nav)" strokeWidth="14" clipPath="url(#zl)" />
      <circle cx="50" cy="50" r="35" fill="none" stroke="url(#zg-nav)" strokeWidth="14" clipPath="url(#zr)" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", "opportunity", "approach", "challenge", "streams", "method", "roadmap", "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="nav-wrap">
        <nav className={`nav ${scrolled ? "scrolled" : ""}`} aria-label="Main">
          <a href="#home" className="nav-logo" aria-label="Zerovyn home">
            <span className="mark">
              <LogoMark />
            </span>
            <span className="word">
              <b>ZEROVYN</b>
              <span>Greentech</span>
            </span>
          </a>

          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={active === l.href ? "active" : ""}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-cta">
            <a href="#contact" className="btn btn-primary btn-sm">
              Start Conversation <span className="arr">→</span>
            </a>
            <button
              className={`nav-burger ${open ? "open" : ""}`}
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <div>
                <span />
                <span />
                <span />
              </div>
            </button>
          </div>
        </nav>
      </div>

      <div className={`nav-mobile ${open ? "open" : ""}`}>
        {[...LINKS, { href: "#contact", label: "Contact" }].map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-primary"
          style={{ justifyContent: "center", marginTop: 10 }}
          onClick={() => setOpen(false)}
        >
          Start Conversation <span className="arr">→</span>
        </a>
      </div>
    </>
  );
}

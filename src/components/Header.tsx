"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteContent } from "@/content";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[var(--bg)] transition-[border-color] duration-200 ${
        scrolled ? "border-b border-[var(--line)]" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-[clamp(20px,5vw,64px)]">
        <Link
          href="/"
          className="font-mono-label text-xs font-medium uppercase tracking-[0.06em] text-[var(--text)] no-underline"
        >
          M. SARMAD KHAN
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-6">
          <a href="/#top" className="link-underline text-sm font-semibold text-[var(--text)]">
            Home
          </a>
          <a href="/#about" className="link-underline text-sm font-semibold text-[var(--text)]">
            About
          </a>
          <a href="/#experience" className="link-underline text-sm font-semibold text-[var(--text)]">
            Experience
          </a>
          <a href="/#projects" className="link-underline text-sm font-semibold text-[var(--text)]">
            Projects
          </a>
          <a href="/#contact" className="link-underline text-sm font-semibold text-[var(--text)]">
            Contact
          </a>
        </nav>

        <span className="font-mono-label hidden text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)] md:inline-block">
          OPEN TO OPPORTUNITIES
        </span>
      </div>
    </header>
  );
}

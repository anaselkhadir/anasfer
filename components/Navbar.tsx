"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { List, X } from "@phosphor-icons/react/dist/ssr";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Collections", href: "#collections" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/* I-beam cross-section mark */
function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 3h16v4h-5.5v10H20v4H4v-4h5.5V7H4V3Z"
        fill="var(--color-ember)"
      />
    </svg>
  );
}

export default function Navbar() {
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = nav.current;
    if (!el) return;
    const show = gsap.quickTo(el, "yPercent", { duration: 0.45, ease: "power3.out" });
    const st = ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (self.scroll() < 80) return show(0);
        show(self.direction === 1 ? -110 : 0);
      },
    });
    return () => st.kill();
  }, []);

  return (
    <>
      <header
        ref={nav}
        className="fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between border-b hairline bg-void/70 px-5 backdrop-blur-md md:px-10"
      >
        <a href="#top" className="flex items-center gap-3" aria-label="ANAS FER home">
          <Mark />
          <span className="text-[15px] font-extrabold uppercase tracking-[0.22em]">
            Anas&nbsp;Fer
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[12px] font-medium uppercase tracking-[0.16em] text-steel transition-colors duration-300 hover:text-bone"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-ember/60 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-ember transition-colors duration-300 hover:bg-ember hover:text-void"
          >
            Request a quotation
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="text-bone md:hidden"
        >
          {open ? <X size={26} /> : <List size={26} />}
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-void px-8 md:hidden">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="display border-b hairline py-5 text-4xl text-bone"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 inline-block bg-ember px-6 py-4 text-center text-[13px] font-semibold uppercase tracking-[0.16em] text-void"
          >
            Request a quotation
          </a>
        </div>
      )}
    </>
  );
}

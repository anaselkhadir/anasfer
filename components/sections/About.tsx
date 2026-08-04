"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  { year: "2004", note: "The first workshop opens in Casablanca, two welders and one bending brake." },
  { year: "2009", note: "First full industrial hall delivered, designed and erected in-house." },
  { year: "2015", note: "The second generation joins the floor. CNC cutting enters the workshop." },
  { year: "2020", note: "Architectural commissions become half the order book." },
  { year: "Today", note: "A family team engineering steel for factories, architects and homes." },
];

export default function About() {
  const wrap = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".about-row").forEach((row) => {
        gsap.from(row, {
          opacity: 0,
          y: 32,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 82%" },
        });
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} id="about" aria-label="About ANAS FER" className="px-5 py-28 md:px-12 md:py-40">
      <div className="grid gap-14 md:grid-cols-[1fr_1.15fr] md:gap-24">
        {/* Sticky manifesto */}
        <div className="md:sticky md:top-[120px] md:self-start">
          <h2 className="display text-5xl text-bone md:text-7xl">
            A family
            <br />
            of <span className="text-ember">makers</span>
          </h2>
          <p className="mt-8 max-w-[44ch] text-[15px] leading-relaxed text-steel">
            ANAS FER is a family business. The know-how moved from hand to hand
            at the workbench, then met modern engineering: 3D models, CNC
            cutting, certified welds. Tradition sets the standard. Technology
            holds it.
          </p>
          <div className="relative mt-12 aspect-[4/3] overflow-hidden border hairline">
            <Image
              src={IMG.blacksmith}
              alt="Craftsman working metal by hand in the workshop"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover opacity-85"
            />
          </div>
        </div>

        {/* Story + milestones */}
        <div>
          <div className="about-row relative aspect-[16/10] overflow-hidden border hairline">
            <Image
              src={IMG.drafting}
              alt="Engineer drafting a technical drawing by hand"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-85"
            />
          </div>
          <p className="about-row mt-10 max-w-[58ch] text-[16px] leading-relaxed text-fog">
            Every project still starts the same way it did twenty years ago:
            with a drawing, a conversation, and a promise about tolerances.
            What changed is everything after: structures are modeled before
            they are cut, every plate is numbered before it is welded, and
            every bolt is torqued to a value, not a feeling.
          </p>

          <div className="about-row mt-16">
            {MILESTONES.map((m) => (
              <div key={m.year} className="grid grid-cols-[86px_1fr] gap-6 py-5 md:grid-cols-[110px_1fr]">
                <span className="font-[family-name:var(--font-mono)] text-[14px] text-ember">
                  {m.year}
                </span>
                <p className="text-[15px] leading-relaxed text-steel">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

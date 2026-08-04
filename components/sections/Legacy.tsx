"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

const CRAFT = [
  { src: IMG.metalMacro, alt: "Machined steel assembly in close-up", caption: "Machined to fit" },
  { src: IMG.toolsWall, alt: "Wall of hand fabrication tools", caption: "The fabrication bench" },
  { src: IMG.blacksmith, alt: "Metalworker shaping steel in the workshop", caption: "Craft before code" },
];

export default function Legacy() {
  const wrap = useRef<HTMLElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      /* slow parallax drift on the full-bleed image */
      gsap.fromTo(
        img.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      /* headline rises as the section enters */
      gsap.from(".legacy-line", {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: wrap.current, start: "top 62%" },
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} aria-label="Twenty years of expertise" className="relative">
      {/* Full-bleed welding image with parallax */}
      <div className="relative h-[110dvh] overflow-hidden">
        <div ref={img} className="absolute inset-[-10%_0]">
          <Image
            src={IMG.welder}
            alt="Welder at work surrounded by sparks"
            fill
            sizes="100vw"
            className="object-cover opacity-70"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-void/60" />

        <div className="absolute inset-x-5 bottom-[10dvh] md:inset-x-12">
          <div className="overflow-hidden">
            <p className="legacy-line display text-[24vw] leading-[0.85] text-bone md:text-[17rem]">
              20
            </p>
          </div>
          <div className="overflow-hidden">
            <h2 className="legacy-line display text-4xl text-bone md:text-7xl">
              Years of <span className="text-ember">steel</span>
            </h2>
          </div>
          <p className="mt-8 max-w-[46ch] text-[15px] leading-relaxed text-fog">
            Since 2004, one workshop in Casablanca has cut, welded and raised
            steel for factories, architects and families. The tools changed.
            The standard never did.
          </p>
        </div>
      </div>

      {/* Craft tri-strip */}
      <div className="grid gap-px bg-iron/40 px-0 md:grid-cols-3">
        {CRAFT.map((c) => (
          <figure key={c.caption} className="group relative overflow-hidden bg-void">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={c.src}
                alt={c.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover opacity-80 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              />
            </div>
            <figcaption className="border-t hairline px-5 py-4 text-[12px] uppercase tracking-[0.14em] text-steel">
              {c.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X } from "@phosphor-icons/react/dist/ssr";
import { PROJECTS, type Project } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    if (reduce || !desktop || !wrap.current || !track.current) return;

    const ctx = gsap.context(() => {
      const distance = track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  /* pointer parallax inside each card, written straight to the DOM */
  const parallax = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const img = card.querySelector<HTMLElement>("[data-parallax]");
    if (!img) return;
    const r = card.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5;
    const dy = (e.clientY - r.top) / r.height - 0.5;
    img.style.transform = `scale(1.08) translate(${dx * -16}px, ${dy * -12}px)`;
  };
  const resetParallax = (e: MouseEvent<HTMLElement>) => {
    const img = e.currentTarget.querySelector<HTMLElement>("[data-parallax]");
    if (img) img.style.transform = "scale(1.08)";
  };

  return (
    <section ref={wrap} id="projects" aria-label="Selected projects" className="relative overflow-hidden">
      <div
        ref={track}
        className="flex flex-col gap-14 px-5 py-24 md:h-[100dvh] md:flex-row md:items-center md:gap-0 md:px-0 md:py-0"
      >
        {/* Intro panel */}
        <div className="shrink-0 md:flex md:w-[46vw] md:items-center md:pl-12">
          <div>
            <h2 className="display text-5xl text-bone md:text-8xl">
              Selected
              <br />
              <span className="display-outline">projects</span>
            </h2>
            <p className="mt-7 max-w-[38ch] text-[15px] leading-relaxed text-steel">
              Structures we drew, welded and raised. Open any project to read
              how it was built.
            </p>
          </div>
        </div>

        {PROJECTS.map((p, i) => (
          <article key={p.slug} className="shrink-0 md:w-[62vw] md:px-8">
            <button
              type="button"
              data-cursor="view"
              onClick={() => setOpen(p)}
              onMouseMove={parallax}
              onMouseLeave={resetParallax}
              aria-label={`Open case study: ${p.title}`}
              className="group block w-full text-left"
            >
              <div className="relative aspect-[16/10] overflow-hidden border hairline md:h-[62dvh] md:w-full">
                <div data-parallax className="absolute inset-0 transition-transform duration-300 ease-out" style={{ transform: "scale(1.08)" }}>
                  <Image
                    src={p.image}
                    alt={`${p.title}, ${p.category.toLowerCase()}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 62vw"
                    className="object-cover opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 md:p-8">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[12px] text-fog/80">
                      {String(i + 1).padStart(2, "0")} · {p.category}
                    </p>
                    <h3 className="display mt-2 text-3xl text-bone md:text-5xl">{p.title}</h3>
                  </div>
                  <ArrowUpRight
                    size={30}
                    className="mb-1 shrink-0 text-ember opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Case study overlay */}
      <AnimatePresence>
        {open && <CaseStudy project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[60] bg-void/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "6%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "4%", opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-0 bottom-0 top-[5dvh] overflow-y-auto border-t hairline bg-graphite md:inset-x-[6vw]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="fixed right-5 top-[7dvh] z-10 flex h-12 w-12 items-center justify-center border hairline bg-void/70 text-bone backdrop-blur transition-colors hover:border-ember/60 hover:text-ember md:right-[7.5vw]"
        >
          <X size={22} />
        </button>

        <div className="relative h-[46dvh] overflow-hidden">
          <Image
            src={project.image}
            alt={`${project.title} main view`}
            fill
            sizes="90vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite to-transparent" />
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-12">
            <p className="font-[family-name:var(--font-mono)] text-[12px] text-fog/80">
              {project.location} · {project.year}
            </p>
            <h3 className="display mt-2 text-4xl text-bone md:text-7xl">{project.title}</h3>
          </div>
        </div>

        <div className="grid gap-12 px-6 py-12 md:grid-cols-[1.2fr_1fr] md:gap-20 md:px-12 md:py-16">
          <div>
            <p className="max-w-[58ch] text-[16px] leading-relaxed text-fog">{project.summary}</p>

            <h4 className="display mt-12 text-xl text-bone">Construction timeline</h4>
            <ol className="mt-6">
              {project.timeline.map((t, i) => (
                <li key={t.phase} className="grid grid-cols-[44px_1fr] gap-4 py-4">
                  <span className="font-[family-name:var(--font-mono)] text-[13px] text-ember">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-bone">{t.phase}</p>
                    <p className="mt-1 text-[14px] text-steel">{t.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside>
            <div className="relative aspect-[4/3] overflow-hidden border hairline">
              <Image
                src={project.secondary}
                alt={`${project.title} detail view`}
                fill
                sizes="(max-width: 768px) 90vw, 36vw"
                className="object-cover"
              />
            </div>

            <h4 className="display mt-10 text-xl text-bone">Materials</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.materials.map((m) => (
                <li key={m} className="border hairline px-3 py-1.5 text-[12px] uppercase tracking-[0.1em] text-fog">
                  {m}
                </li>
              ))}
            </ul>

            <h4 className="display mt-10 text-xl text-bone">Dimensions</h4>
            <dl className="mt-4 grid grid-cols-3 gap-4">
              {project.dimensions.map((d) => (
                <div key={d.label}>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-steel/70">{d.label}</dt>
                  <dd className="mt-1 font-[family-name:var(--font-mono)] text-[15px] text-bone">
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}

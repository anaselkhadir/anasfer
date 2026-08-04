"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "@/lib/services";

const ExpertiseScene = dynamic(() => import("./ExpertiseScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

export default function Expertise() {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const explodeRef = useRef(0);

  const activate = (i: number, exploded: boolean) => {
    setActive(i);
    activeRef.current = i;
    explodeRef.current = exploded ? 1 : 0;
  };

  const service = SERVICES[active];

  return (
    <section id="expertise" aria-label="Our expertise" className="relative px-5 py-28 md:px-12 md:py-40">
      <h2 className="display max-w-[900px] text-5xl text-bone md:text-8xl">
        What we <span className="display-outline">build</span>
      </h2>

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-2 md:gap-16">
        {/* Service rows */}
        <ul className="flex flex-col">
          {SERVICES.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onMouseEnter={() => activate(i, true)}
                onMouseLeave={() => (explodeRef.current = 0)}
                onFocus={() => activate(i, true)}
                onClick={() => activate(i, explodeRef.current === 0)}
                aria-pressed={active === i}
                className={`group flex w-full items-baseline gap-5 border-b hairline py-6 text-left transition-colors duration-300 md:py-8 ${
                  active === i ? "text-bone" : "text-steel hover:text-fog"
                }`}
              >
                <span
                  className={`h-[2px] transition-all duration-500 ${
                    active === i ? "w-10 bg-ember" : "w-4 bg-iron group-hover:w-7"
                  }`}
                  aria-hidden
                />
                <span className="display text-2xl md:text-4xl">{s.title}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Sticky 3D viewport + specs */}
        <div className="md:sticky md:top-[88px] md:h-[calc(100dvh-120px)]">
          <div className="relative h-[340px] overflow-hidden border hairline bg-graphite/40 md:h-[56%]">
            <ExpertiseScene activeRef={activeRef} explodeRef={explodeRef} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8"
            >
              <p className="max-w-[52ch] text-[15px] leading-relaxed text-steel">
                {service.blurb}
              </p>
              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-3">
                {service.specs.map((sp) => (
                  <div key={sp.label}>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-steel/70">
                      {sp.label}
                    </dt>
                    <dd className="mt-1 font-[family-name:var(--font-mono)] text-[13px] text-fog">
                      {sp.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { COLLECTIONS } from "@/lib/collections";

/*
 * Three collections as a vertical accordion: each panel is a tall image
 * column that widens on hover, revealing the list of work types.
 * On mobile the panels stack, fully expanded.
 */
export default function Collections() {
  const [active, setActive] = useState(1);

  return (
    <section id="collections" aria-label="Our work in three collections" className="px-5 py-24 md:px-12 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="display text-5xl text-bone md:text-8xl">
          Three
          <br />
          <span className="display-outline">collections</span>
        </h2>
        <p className="max-w-[38ch] pb-2 text-[15px] leading-relaxed text-steel">
          Everything we build falls into three families. Pick yours, the
          workshop does the rest.
        </p>
      </div>

      <div className="mt-14 flex flex-col gap-3 md:h-[72dvh] md:flex-row">
        {COLLECTIONS.map((c, i) => {
          const isActive = active === i;
          return (
            <article
              key={c.slug}
              data-cursor="view"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
              aria-label={`${c.title} collection`}
              className="group relative min-h-[46dvh] overflow-hidden border hairline transition-[flex-grow] duration-700 [transition-timing-function:var(--ease-expo)] md:min-h-0"
              style={{ flexGrow: isActive ? 2.4 : 1, flexBasis: 0 }}
            >
              <Image
                src={c.cover}
                alt={`${c.title} collection cover`}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className={`object-cover transition-[opacity,transform] duration-700 ${
                  isActive
                    ? "scale-105 opacity-90"
                    : "scale-100 opacity-40 grayscale"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="font-[family-name:var(--font-mono)] text-[12px] text-fog/80">
                  {String(i + 1).padStart(2, "0")} · Collection
                </p>
                <h3 className="display mt-2 text-3xl text-bone md:text-5xl">
                  {c.title}
                </h3>

                <div
                  className={`grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-500 [transition-timing-function:var(--ease-expo)] ${
                    isActive
                      ? "md:grid-rows-[1fr] md:opacity-100"
                      : "md:grid-rows-[0fr] md:opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-3 text-[14px] text-steel">{c.tagline}</p>
                    <ul className="mt-5 max-w-md">
                      {c.works.map((w) => (
                        <li
                          key={w}
                          className="flex items-center gap-3 border-t hairline py-2.5 text-[13px] uppercase tracking-[0.1em] text-fog"
                        >
                          <ArrowRight size={13} className="shrink-0 text-ember" />
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import MagneticButton from "../MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const wrap = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        yPercent: 110,
        duration: 1,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: { trigger: wrap.current, start: "top 65%" },
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} id="contact" aria-label="Contact" className="border-t hairline px-5 py-28 md:px-12 md:py-36">
      <div className="overflow-hidden">
        <h2 className="contact-reveal display text-[16vw] leading-[0.9] text-bone md:text-[10rem]">
          Let&rsquo;s <span className="text-ember">build.</span>
        </h2>
      </div>

      <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-2 md:gap-20">
        <div>
          <p className="max-w-[46ch] text-[16px] leading-relaxed text-steel">
            Send us your drawings, your sketch, or just the idea. We answer
            with a technical opinion and a clear price.
          </p>

          <div className="mt-10">
            <MagneticButton href="mailto:contact@anasfer.ma?subject=Quotation%20request">
              Request a quotation
            </MagneticButton>
          </div>

          <address className="mt-14 flex flex-col gap-5 not-italic">
            <a href="mailto:contact@anasfer.ma" className="flex items-center gap-4 text-[15px] text-fog transition-colors hover:text-ember">
              <EnvelopeSimple size={20} className="text-steel" />
              contact@anasfer.ma
            </a>
            <a href="tel:+212600000000" className="flex items-center gap-4 text-[15px] text-fog transition-colors hover:text-ember">
              <Phone size={20} className="text-steel" />
              +212 6 00 00 00 00
            </a>
            <span className="flex items-center gap-4 text-[15px] text-fog">
              <MapPin size={20} className="text-steel" />
              Zone industrielle, Casablanca, Morocco
            </span>
          </address>
        </div>

        <div className="relative min-h-[360px] overflow-hidden border hairline">
          <iframe
            title="ANAS FER workshop location, Casablanca"
            src="https://maps.google.com/maps?q=Casablanca%2C%20Morocco&t=&z=11&ie=UTF8&iwloc=&output=embed"
            className="absolute inset-0 h-full w-full border-0"
            style={{ filter: "invert(88%) hue-rotate(180deg) grayscale(30%) contrast(0.92)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

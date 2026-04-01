"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { TrackedQuoteLink } from "@/components/analytics/TrackedQuoteLink";
import type { HeroBlock } from "@/lib/cms/types";

export function HeroSection({ content }: { content: HeroBlock }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setActive((prev) => (prev + 1) % content.sliderImages.length);
    }, 6000);
    return () => window.clearInterval(t);
  }, [content.sliderImages.length]);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border bg-slate-950"
    >
      <div className="absolute inset-0">
        {content.sliderImages.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover object-center transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/55 to-slate-950/70"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.18),transparent_50%)]"
        aria-hidden
      />

      <div className="relative min-h-[74vh] py-16 sm:min-h-[82vh] sm:py-20 lg:min-h-[86vh] lg:py-24">
        <div className="mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-10">
          <p className="animate-fade-in inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm sm:text-xs">
            {content.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="animate-fade-in animation-delay-100 mt-5 max-w-3xl text-balance text-[2rem] font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-6xl"
          >
            {content.headline}
          </h1>

          <p className="animate-fade-in animation-delay-200 mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
            {content.description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <div className="animate-fade-in animation-delay-300">
              <TrackedQuoteLink href={content.primaryCtaHref} variant="primary">
                {content.primaryCtaLabel}
              </TrackedQuoteLink>
            </div>

            <Link
              href={content.secondaryCtaHref}
              className="animate-fade-in animation-delay-400 inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white/95 shadow-sm backdrop-blur-sm transition-[background-color,border-color,transform,box-shadow] duration-200 hover:border-white/45 hover:bg-white/16 hover:text-white motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0"
            >
              {content.secondaryCtaLabel}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2.5">
        {content.sliderImages.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-2.5 rounded-full transition-all duration-200 ${
              i === active ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

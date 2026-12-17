"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

function AnimatedNumber({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!active) return;
    let rafId: number;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span dir="ltr" className="inline-block">
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="bg-surface-dark-card text-white py-14 lg:py-18 border-y border-white/10"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 divide-y sm:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-white/10">
          {t.stats.map((stat) => (
            <div
              key={stat.label}
              className="pt-6 sm:pt-0 lg:px-6 first:lg:ps-0 last:lg:pe-0 text-center lg:text-start"
            >
              <div className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-brand-gold">
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  active={hasEntered}
                />
              </div>
              <p className="mt-2 text-base font-semibold text-white">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-ink-300">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

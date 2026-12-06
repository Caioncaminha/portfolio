"use client";

import { useLanguage } from "@/context/language-context";
import { CountUp } from "@/components/motion/CountUp";

export function Impact() {
  const { dict } = useLanguage();

  return (
    <section id="impact" className="scroll-mt-14 border-t border-border bg-bg-deep">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
        <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">{dict.impact.title}</h2>
        <dl className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {dict.impact.items.map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end gap-3 border-t border-border pt-5">
              <dt className="max-w-[32ch] text-sm leading-relaxed text-text-2">{item.label}</dt>
              <dd>
                <CountUp text={item.value} className="font-mono text-4xl font-medium tracking-tight text-text md:text-5xl" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

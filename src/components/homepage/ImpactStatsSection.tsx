"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import { useDemoStats } from "@/hooks/useDemoStats";

export function ImpactStatsSection() {
  const [stats] = useDemoStats();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="impact-stats-heading" className="bg-slate-50 border-b border-slate-200 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#005596]">
              Measurable Reach &amp; Context
            </p>
            <h2 id="impact-stats-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Impact Across Zambia
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 font-medium text-amber-900">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
              Published figures marked for HFHZ verification
            </span>
            <Link
              href="/admin/"
              className="inline-flex items-center gap-1 font-semibold text-[#005596] hover:underline"
            >
              Manage in CMS Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stats.map((stat, idx) => (
            <motion.article
              key={stat.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-xl bg-white border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#005596]">
                    {stat.value}
                  </span>
                  {stat.unit && (
                    <span className="rounded-md bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-[#005596]">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-base font-bold text-slate-900">{stat.label}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{stat.context}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>Source: {stat.sourceLabel}</span>
                <span className="font-medium text-amber-700">{stat.verificationNote}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

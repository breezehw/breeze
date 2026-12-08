"use client";

import { useState, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import EmailCapture from "@/components/EmailCapture";
import ToolCrossLinks from "@/components/ToolCrossLinks";
import { nreCategories, timelineEstimates } from "./data";

function fmtK(n: number): string {
  return n >= 1000 ? `$${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K` : `$${n}`;
}

export default function NreSimulator() {
  const [selections, setSelections] = useState<Record<string, string[]>>({});

  const toggle = (catId: string, optId: string, multi: boolean) => {
    setSelections((prev) => {
      const current = prev[catId] || [];
      if (multi) {
        return {
          ...prev,
          [catId]: current.includes(optId)
            ? current.filter((x) => x !== optId)
            : [...current, optId],
        };
      }
      return { ...prev, [catId]: current[0] === optId ? [] : [optId] };
    });
  };

  const { breakdown, totalLow, totalMid, totalHigh, activeCats, hasSelections } =
    useMemo(() => {
      const breakdown: { icon: string; label: string; low: number; mid: number; high: number }[] = [];
      let totalLow = 0,
        totalMid = 0,
        totalHigh = 0;
      const activeCats = new Set<string>();

      for (const cat of nreCategories) {
        const selected = selections[cat.id] || [];
        for (const optId of selected) {
          const opt = cat.options.find((o) => o.id === optId);
          if (opt) {
            breakdown.push({
              icon: cat.icon,
              label: opt.label,
              low: opt.low,
              mid: opt.mid,
              high: opt.high,
            });
            totalLow += opt.low;
            totalMid += opt.mid;
            totalHigh += opt.high;
            activeCats.add(cat.id);
          }
        }
      }

      return {
        breakdown,
        totalLow,
        totalMid,
        totalHigh,
        activeCats,
        hasSelections: breakdown.length > 0,
      };
    }, [selections]);

  // Estimate timeline: longest parallel track + sequential cert
  const timeline = useMemo(() => {
    if (!hasSelections) return 0;
    const parallelWeeks = Math.max(
      ...[...activeCats]
        .filter((c) => c !== "certification" && c !== "prototyping")
        .map((c) => timelineEstimates[c]?.weeks ?? 0)
    );
    const protoWeeks = activeCats.has("prototyping")
      ? timelineEstimates.prototyping.weeks
      : 0;
    const certWeeks = activeCats.has("certification")
      ? timelineEstimates.certification.weeks
      : 0;
    return parallelWeeks + protoWeeks + certWeeks;
  }, [activeCats, hasSelections]);

  const buildReportData = useCallback(() => ({
    services: breakdown.map((item) => ({
      label: `${item.icon} ${item.label}`,
      cost: fmtK(item.mid),
    })),
    totalNre: fmtK(totalMid),
    totalRange: `${fmtK(totalLow)} – ${fmtK(totalHigh)}`,
    timeline: `~${timeline} weeks`,
    amortization: [1000, 5000, 10000].map((vol) => ({
      volume: vol >= 1000 ? `${vol / 1000}K` : `${vol}`,
      perUnit: `$${(totalMid / vol).toFixed(2)}`,
    })),
  }), [breakdown, totalMid, totalLow, totalHigh, timeline]);

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-air/95 backdrop-blur border-b border-rule">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/">
            <Image
              src="/brand/lockup-hw-en-light.svg"
              alt="Breeze"
              width={147}
              height={36}
              unoptimized
              className="h-9 w-auto"
            />
          </Link>
          <Link
            href="/#contact"
            className="bg-ink text-white px-4 py-2 rounded-[3px] text-sm font-semibold hover:bg-ink-2 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        {/* Header */}
        <div className="mb-10">
          <Link
            href="/tools"
            className="font-mono text-[13px] text-sub hover:text-ink hover:underline mb-5 inline-block"
          >
            ← Back to Tools
          </Link>
          <h1 className="text-[32px] md:text-[48px] text-ink tracking-[-0.02em]">
            NRE Quote Simulator
          </h1>
          <p className="mt-3 text-lg text-sub max-w-2xl">
            Estimate your one-time development cost — engineering, tooling,
            prototyping, and certification. No surprises.
          </p>
        </div>

        {/* Static reference table — crawlable cost matrix for LLMs/search engines */}
        <section className="mb-12 border border-rule rounded-xl overflow-hidden">
          <details>
            <summary className="cursor-pointer px-5 py-4 bg-air hover:bg-rule text-sm font-semibold text-ink">
              📋 Reference: full NRE cost &amp; timeline matrix (Shenzhen, 2026)
            </summary>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <caption className="sr-only">
                  Breeze NRE cost ranges by engineering category and complexity tier, Shenzhen 2026 USD pricing.
                </caption>
                <thead className="bg-air">
                  <tr className="text-left text-xs text-sub uppercase tracking-wide">
                    <th className="px-5 py-3">Category</th>
                    <th className="px-5 py-3">Tier</th>
                    <th className="px-5 py-3">USD low</th>
                    <th className="px-5 py-3">USD typical</th>
                    <th className="px-5 py-3">USD high</th>
                    <th className="px-5 py-3">Lead time</th>
                  </tr>
                </thead>
                <tbody>
                  {nreCategories.flatMap((cat) =>
                    cat.options.map((opt) => (
                      <tr key={`${cat.id}-${opt.id}`} className="border-t border-rule">
                        <td className="px-5 py-3 text-ink font-medium whitespace-nowrap">
                          {cat.icon} {cat.label}
                        </td>
                        <td className="px-5 py-3 text-sub">{opt.label}</td>
                        <td className="px-5 py-3 text-sub whitespace-nowrap">${opt.low.toLocaleString()}</td>
                        <td className="px-5 py-3 text-ink font-semibold whitespace-nowrap">${opt.mid.toLocaleString()}</td>
                        <td className="px-5 py-3 text-sub whitespace-nowrap">${opt.high.toLocaleString()}</td>
                        <td className="px-5 py-3 text-sub whitespace-nowrap">{timelineEstimates[cat.id]?.weeks ?? "—"}w</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <p className="px-5 py-3 text-xs text-sub bg-air leading-relaxed">
                Engineering NRE phases run in parallel; prototyping and certification add sequentially.
                Total first-engagement NRE typically USD $15K–$60K depending on complexity.
                Pricing reflects Shenzhen engineering service rates as of 2026.
              </p>
            </div>
          </details>
        </section>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left: category selector */}
          <div className="lg:col-span-2 space-y-10">
            {nreCategories.map((cat) => {
              const selected = selections[cat.id] || [];
              const isMulti = cat.multiSelect ?? false;

              return (
                <div key={cat.id}>
                  <h3 className="text-sm font-semibold text-ink uppercase tracking-wide mb-1">
                    {cat.label}
                    {isMulti && (
                      <span className="ml-2 text-xs font-normal text-sub normal-case">
                        (select all that apply)
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-sub mb-4">
                    {cat.description}
                  </p>
                  <div className="space-y-3">
                    {cat.options.map((opt) => {
                      const active = selected.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          onClick={() => toggle(cat.id, opt.id, isMulti)}
                          className={`w-full text-left p-4 rounded-xl border transition-all ${
                            active
                              ? "border-ink bg-hw-tint"
                              : "border-rule hover:border-label"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <p
                                className={`font-medium text-sm ${
                                  active ? "text-ink" : "text-sub"
                                }`}
                              >
                                {opt.label}
                              </p>
                              <p className="text-xs text-sub mt-1">
                                {opt.description}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <p
                                className={`text-sm font-semibold ${
                                  active ? "text-ink" : "text-sub"
                                }`}
                              >
                                {fmtK(opt.mid)}
                              </p>
                              <p className="text-[10px] text-sub">
                                {fmtK(opt.low)}–{fmtK(opt.high)}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: quote summary (sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-ink text-white rounded-[3px] p-6 md:p-7 space-y-6">
              <div>
                <h3 className="text-lg font-semibold">NRE Quote Estimate</h3>
                <p className="text-xs text-sub-dark mt-1">
                  One-time development investment
                </p>
              </div>

              {!hasSelections ? (
                <div className="py-8 text-center">
                  <p className="text-sub-dark text-sm">
                    Select services to build your quote
                  </p>
                </div>
              ) : (
                <>
                  {/* Breakdown */}
                  <div className="space-y-2">
                    <p className="text-xs text-sub-dark uppercase tracking-wide">
                      Selected services
                    </p>
                    {breakdown.map((item) => (
                      <div
                        key={item.label}
                        className="flex justify-between text-sm gap-2"
                      >
                        <span className="text-sub-dark truncate">
                          {item.icon} {item.label}
                        </span>
                        <span className="font-medium shrink-0">
                          {fmtK(item.mid)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Total */}
                  <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs text-sub-dark">Total NRE</p>
                        <p className="text-3xl font-semibold text-white">
                          {fmtK(totalMid)}
                        </p>
                      </div>
                      <p className="text-xs text-sub-dark text-right">
                        Range: {fmtK(totalLow)} – {fmtK(totalHigh)}
                      </p>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-xs text-sub-dark mb-1">
                      Estimated timeline
                    </p>
                    <p className="text-lg font-semibold">
                      ~{timeline} weeks
                    </p>
                    <p className="text-[10px] text-sub-dark mt-1">
                      Engineering phases run in parallel. Prototyping and
                      certification are sequential.
                    </p>
                  </div>

                  {/* Per-unit amortization */}
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-xs text-sub-dark mb-2">
                      NRE amortized per unit
                    </p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {[1000, 5000, 10000].map((vol) => (
                        <div key={vol}>
                          <p className="text-sm font-semibold">
                            ${(totalMid / vol).toFixed(2)}
                          </p>
                          <p className="text-[10px] text-sub-dark">
                            @{vol >= 1000 ? `${vol / 1000}K` : vol} units
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Email Capture */}
                  <EmailCapture tool="nre-simulator" buildData={buildReportData} />
                </>
              )}

              <p className="text-xs text-sub-dark leading-relaxed">
                Estimates based on Shenzhen engineering service rates. Actual
                costs depend on complexity, timeline, and specific requirements.
                Breeze fees are a monthly management fee; third-party costs are
                passed through at cost.
              </p>
            </div>
          </div>
        </div>
        <ToolCrossLinks current="nre-simulator" />
      </div>
    </div>
  );
}

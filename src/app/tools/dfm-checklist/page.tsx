"use client";

import { useState, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import EmailCapture from "@/components/EmailCapture";
import ToolCrossLinks from "@/components/ToolCrossLinks";
import { checkCategories, severityConfig, type Severity } from "./data";

function Badge({ severity }: { severity: Severity }) {
  const cfg = severityConfig[severity];
  return (
    <span
      className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded"
      style={{ color: cfg.color, backgroundColor: `${cfg.color}15` }}
    >
      {cfg.label}
    </span>
  );
}

export default function DfmChecklist() {
  const [checked, setChecked] = useState<Record<string, "pass" | "fail" | "na">>({});

  const toggle = (id: string, value: "pass" | "fail" | "na") => {
    setChecked((prev) => ({ ...prev, [id]: prev[id] === value ? undefined! : value }));
  };

  const allItems = useMemo(
    () => checkCategories.flatMap((cat) => cat.items),
    []
  );

  const stats = useMemo(() => {
    let total = allItems.length;
    let passed = 0;
    let failed = 0;
    let skipped = 0;
    let answered = 0;
    let maxScore = 0;
    let earnedScore = 0;

    for (const item of allItems) {
      const weight = severityConfig[item.severity].weight;
      const state = checked[item.id];
      maxScore += weight;
      if (state === "pass") {
        passed++;
        answered++;
        earnedScore += weight;
      } else if (state === "fail") {
        failed++;
        answered++;
      } else if (state === "na") {
        skipped++;
        answered++;
        maxScore -= weight; // N/A items don't count against score
        total--;
      }
    }

    const adjustedMax = maxScore > 0 ? maxScore : 1;
    const score = answered > 0 ? Math.round((earnedScore / adjustedMax) * 100) : 0;
    const grade =
      score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F";
    const gradeColor =
      score >= 90
        ? "#C6F135"
        : score >= 75
        ? "#C6F135"
        : score >= 60
        ? "#FDB022"
        : "#F97066";
    // The grade ring sits on the ink panel: graphic keeps the accent, the letter is white (hw is never text).
    const gradeTextColor = score >= 75 ? "#FFFFFF" : gradeColor;

    return { total, passed, failed, skipped, answered, score, grade, gradeColor, gradeTextColor };
  }, [checked, allItems]);

  const criticalFails = useMemo(
    () =>
      allItems.filter(
        (item) => item.severity === "critical" && checked[item.id] === "fail"
      ),
    [checked, allItems]
  );

  const buildReportData = useCallback(() => ({
    score: stats.score,
    grade: stats.grade,
    passed: stats.passed,
    failed: stats.failed,
    skipped: stats.skipped,
    total: stats.total,
    criticalFails: criticalFails.map((item) => item.question),
    failedItems: allItems
      .filter((item) => checked[item.id] === "fail")
      .map((item) => item.question),
  }), [stats, criticalFails, allItems, checked]);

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
            DFM Checklist for AI Hardware
          </h1>
          <p className="mt-3 text-lg text-sub max-w-2xl">
            29 design-for-manufacturability checks specific to AI devices.
            Catch problems before they cost you a mold revision.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left: checklist */}
          <div className="lg:col-span-2 space-y-10">
            {checkCategories.map((cat) => (
              <section key={cat.id} id={cat.id}>
                <h3 className="wide text-lg font-semibold text-ink pb-2.5 mb-4 border-b-[1.5px] border-ink">
                  {cat.label}
                  <span className="ml-2 text-xs font-normal text-sub normal-case">
                    ({cat.items.length} checks)
                  </span>
                </h3>
                <div className="space-y-3">
                  {cat.items.map((item) => {
                    const state = checked[item.id];
                    return (
                      <div
                        key={item.id}
                        className={`border bg-white transition-colors ${
                          state === "pass"
                            ? "border-ink bg-hw-tint"
                            : state === "fail"
                            ? "border-danger bg-white"
                            : "border-rule"
                        }`}
                      >
                        <div className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge severity={item.severity} />
                              </div>
                              <p className="text-sm font-medium text-ink leading-relaxed">
                                {item.question}
                              </p>
                            </div>
                            <div className="flex gap-1.5 shrink-0">
                              <button
                                onClick={() => toggle(item.id, "pass")}
                                className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${
                                  state === "pass"
                                    ? "bg-hw text-ink"
                                    : "bg-white text-sub border border-rule hover:bg-hw-tint"
                                }`}
                                title="Pass"
                              >
                                ✓
                              </button>
                              <button
                                onClick={() => toggle(item.id, "fail")}
                                className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${
                                  state === "fail"
                                    ? "bg-danger text-white"
                                    : "bg-white text-sub border border-rule hover:bg-hw-tint"
                                }`}
                                title="Fail"
                              >
                                ✕
                              </button>
                              <button
                                onClick={() => toggle(item.id, "na")}
                                className={`w-9 h-9 rounded-lg text-xs font-semibold transition-colors ${
                                  state === "na"
                                    ? "bg-sub text-white"
                                    : "bg-white text-sub border border-rule hover:bg-hw-tint"
                                }`}
                                title="Not applicable"
                              >
                                N/A
                              </button>
                            </div>
                          </div>
                          {/* Native <details>: content stays in DOM for crawlers; user toggles visually. */}
                          <details className="mt-2">
                            <summary className="text-xs text-ink font-medium cursor-pointer underline decoration-hw decoration-2 underline-offset-4 list-none">
                              Why this matters ↓
                            </summary>
                            <div className="space-y-2 border-t border-rule pt-3 mt-3">
                              <div>
                                <p className="text-xs font-semibold text-ink mb-0.5">
                                  Why it matters
                                </p>
                                <p className="text-xs text-sub leading-relaxed">
                                  {item.why}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-ink mb-0.5">
                                  How to fix
                                </p>
                                <p className="text-xs text-sub leading-relaxed">
                                  {item.fix}
                                </p>
                              </div>
                            </div>
                          </details>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {/* Right: score panel (sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-ink text-white rounded-[3px] p-6 md:p-7 space-y-6">
              <div>
                <h3 className="text-lg font-semibold">DFM Readiness Score</h3>
                <p className="text-xs text-sub-dark mt-1">
                  {stats.answered} of {allItems.length} checks completed
                </p>
              </div>

              {stats.answered === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sub-dark text-sm">
                    Start checking items to see your score
                  </p>
                </div>
              ) : (
                <>
                  {/* Score circle */}
                  <div className="flex items-center gap-6">
                    <div className="relative w-24 h-24">
                      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="#2B3959"
                          strokeWidth="8"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke={stats.gradeColor}
                          strokeWidth="8"
                          strokeDasharray={`${stats.score * 2.64} 264`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span
                          className="text-2xl font-semibold"
                          style={{ color: stats.gradeTextColor }}
                        >
                          {stats.grade}
                        </span>
                        <span className="text-xs text-sub-dark">
                          {stats.score}%
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1.5 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-[2px] bg-hw" />
                        <span className="text-sub-dark">
                          {stats.passed} passed
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-[2px] bg-danger-dark" />
                        <span className="text-sub-dark">
                          {stats.failed} failed
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-[2px] bg-sub" />
                        <span className="text-sub-dark">
                          {stats.skipped} N/A
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Critical failures alert */}
                  {criticalFails.length > 0 && (
                    <div className="bg-danger-dark/10 border border-danger-dark/20 rounded-lg p-4">
                      <p className="text-xs font-semibold text-danger-dark mb-2">
                        ⚠ {criticalFails.length} Critical Issue
                        {criticalFails.length > 1 ? "s" : ""}
                      </p>
                      <ul className="space-y-1">
                        {criticalFails.map((item) => (
                          <li
                            key={item.id}
                            className="text-xs text-danger-dark leading-relaxed"
                          >
                            • {item.question.slice(0, 60)}...
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Interpretation */}
                  <div className="text-sm text-sub-dark leading-relaxed">
                    {stats.score >= 90 ? (
                      <p>
                        Your design is production-ready. Minor optimizations may
                        still reduce cost or improve yield.
                      </p>
                    ) : stats.score >= 75 ? (
                      <p>
                        Good foundation, but address the failed items before
                        tooling. Each fix now saves 10× the cost in production.
                      </p>
                    ) : stats.score >= 60 ? (
                      <p>
                        Several issues need attention. We recommend a DFM review
                        session before committing to mold tooling.
                      </p>
                    ) : (
                      <p>
                        Significant DFM risks detected. A thorough design review
                        is strongly recommended before proceeding to prototyping.
                      </p>
                    )}
                  </div>

                  {/* Email Capture */}
                  <EmailCapture tool="dfm-checklist" buildData={buildReportData} />
                </>
              )}

              <p className="text-[10px] text-sub-dark leading-relaxed">
                This checklist covers common AI hardware DFM issues. Your
                specific design may have additional requirements. Contact us for
                a comprehensive review.
              </p>
            </div>
          </div>
        </div>
        <ToolCrossLinks current="dfm-checklist" />
      </div>
    </div>
  );
}

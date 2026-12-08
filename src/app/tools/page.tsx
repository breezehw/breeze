import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "../components/nav";
import { links } from "@/components/ToolCrossLinks";

export const metadata: Metadata = {
  title: "Free AI Hardware Tools — BOM, NRE, DFM, Certification | Breeze",
  description:
    "Four free tools for AI hardware founders: BOM cost per unit, one-time NRE cost, a DFM checklist, and the certifications your product needs by market.",
  alternates: { canonical: "https://breezehw.com/tools" },
  openGraph: {
    title: "Free AI Hardware Tools — Breeze",
    description:
      "BOM cost, NRE cost, DFM checklist and certification paths for AI hardware, with the data open on GitHub.",
    url: "https://breezehw.com/tools",
    type: "website",
  },
};

export default function ToolsIndex() {
  const tools = links.filter((l) => l.slug !== "faq");

  return (
    <>
      <Nav />
      <main className="max-w-5xl mx-auto px-6 py-12 md:py-20">
        <header className="mb-10 md:mb-14 max-w-3xl">
          <p className="eyebrow mb-3">
            Tools
          </p>
          <h1 className="text-[32px] sm:text-[44px] text-ink tracking-[-0.02em]">
            Free tools for AI hardware founders
          </h1>
          <p className="mt-5 text-lg text-sub leading-relaxed">
            Four free tools, no sign-up. The reference data behind them (component prices,
            engineering rates, certification costs and timelines) is open on{" "}
            <a
              href="https://github.com/jianjettfu-oss/ai-hardware-toolkit"
              className="text-ink underline decoration-hw decoration-[3px] underline-offset-4 font-semibold hover:bg-hw"
            >
              GitHub
            </a>
            , so you can check them before you rely on them.
          </p>
        </header>

        <ul className="border-t-[1.5px] border-ink">
          {tools.map((t, i) => (
            <li key={t.slug}>
              <Link
                href={t.href}
                className="grid grid-cols-[30px_1fr] md:grid-cols-[56px_1.1fr_1.4fr] gap-x-3 gap-y-1.5 md:gap-6 items-baseline py-[22px] md:py-7 border-b border-rule hover:bg-hw-tint transition-colors"
              >
                <span aria-hidden="true" className="font-mono text-[13px] text-label">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-[22px] md:text-[26px] text-ink">{t.title} →</h2>
                <p className="col-start-2 md:col-start-3 text-sub leading-relaxed">{t.desc}</p>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-base text-sub leading-relaxed max-w-3xl">
          Want the numbers worked through for three example devices? Read{" "}
          <Link href="/ai-hardware-cost" className="text-ink underline decoration-hw decoration-[3px] underline-offset-4 font-semibold hover:bg-hw">
            what an AI hardware device costs to build
          </Link>
          . Planning prototype builds? See{" "}
          <Link href="/evt-dvt-pvt" className="text-ink underline decoration-hw decoration-[3px] underline-offset-4 font-semibold hover:bg-hw">
            what EVT, DVT and PVT must each prove
          </Link>
          . Drew your design with AI tools? Read{" "}
          <Link href="/ai-design-to-factory" className="text-ink underline decoration-hw decoration-[3px] underline-offset-4 font-semibold hover:bg-hw">
            what to check before it goes to a factory
          </Link>
          . Questions about fees, timelines or minimum runs? See the{" "}
          <Link href="/faq" className="text-ink underline decoration-hw decoration-[3px] underline-offset-4 font-semibold hover:bg-hw">
            FAQ
          </Link>
          , or{" "}
          <Link href="/#contact" className="text-ink underline decoration-hw decoration-[3px] underline-offset-4 font-semibold hover:bg-hw">
            tell us what you&apos;re building
          </Link>
          .
        </p>
      </main>
    </>
  );
}

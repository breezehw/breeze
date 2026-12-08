import Link from "next/link";

export type ToolSlug = "bom-estimator" | "nre-simulator" | "dfm-checklist" | "cert-navigator";

export const links: { slug: ToolSlug | "faq"; href: string; title: string; desc: string }[] = [
  {
    slug: "bom-estimator",
    href: "/tools/bom-estimator",
    title: "BOM Cost Estimator",
    desc: "Pick your components and a volume; get a per-unit cost range.",
  },
  {
    slug: "nre-simulator",
    href: "/tools/nre-simulator",
    title: "NRE Quote Simulator",
    desc: "One-time cost: engineering, tooling, prototypes, certification.",
  },
  {
    slug: "dfm-checklist",
    href: "/tools/dfm-checklist",
    title: "DFM Checklist",
    desc: "29 checks to run before your files go to a factory.",
  },
  {
    slug: "cert-navigator",
    href: "/tools/cert-navigator",
    title: "Certification Navigator",
    desc: "Which certifications your product needs, by market, with cost and time.",
  },
  {
    slug: "faq",
    href: "/faq",
    title: "Hardware FAQ",
    desc: "Fees, timelines, minimum runs, tariffs, IP.",
  },
];

export const guides = [
  {
    href: "/ai-hardware-cost",
    title: "Guide: what an AI device costs",
    desc: "Per-unit cost for three example builds, one-time costs, and the 2026 memory jump.",
  },
  {
    href: "/evt-dvt-pvt",
    title: "Guide: EVT, DVT and PVT",
    desc: "What each stage must prove, units and weeks, and when to stop instead of moving on.",
  },
  {
    href: "/ai-design-to-factory",
    title: "Guide: AI-made design to factory",
    desc: "What AI design tools miss, and a checklist before you pay for tooling.",
  },
];

export default function ToolCrossLinks({ current }: { current: ToolSlug }) {
  return (
    <section className="mt-16 pt-8 border-t-[1.5px] border-ink" aria-labelledby="more-tools">
      <h2 id="more-tools" className="text-[22px] text-ink mb-5">
        Free tools and guides
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links
          .filter((l) => l.slug !== current)
          .map((l) => (
            <li key={l.slug}>
              <Link
                href={l.href}
                className="block h-full bg-white border border-rule p-4 hover:bg-hw-tint transition-colors"
              >
                <span className="block text-sm font-semibold text-ink">{l.title} →</span>
                <span className="mt-1 block text-[13px] text-sub leading-relaxed">{l.desc}</span>
              </Link>
            </li>
          ))}
        {guides.map((g) => (
          <li key={g.href}>
            <Link
              href={g.href}
              className="block h-full bg-white border border-rule p-4 hover:bg-hw-tint transition-colors"
            >
              <span className="block text-sm font-semibold text-ink">{g.title} →</span>
              <span className="mt-1 block text-[13px] text-sub leading-relaxed">{g.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

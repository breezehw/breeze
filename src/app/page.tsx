import { Nav } from "./components/nav";
import { ContactForm } from "./components/contact-form";
import { BUILDS, atVolume } from "./ai-hardware-cost/builds";

// Per-unit examples at 5K units, from the same builds as the cost guide.
const [VOICE_5K, CAMERA_5K, SCREEN_5K] = BUILDS.map((b) => `$${Math.round(atVolume(b.unit, "5000").mid)}`);

/* ─── Icon components ─── */

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/* ─── Data ─── */

const painPoints = [
  {
    title: "Factories won't take your 1K MOQ",
    desc: "Most factories want 10K+ units. We start at 1,000.",
  },
  {
    title: "Unpredictable NRE costs",
    desc: "You see the price up front. After scoping, we can quote a fixed total for the project.",
  },
  {
    title: "IP leaks and design theft",
    desc: "NDA + IP assignment standard on every engagement. Your designs stay yours.",
  },
  {
    title: "Language and timezone barriers",
    desc: "Native English + Mandarin team. We work your hours.",
  },
  {
    title: "No DFM feedback until late",
    desc: "We run DFM checks at the design stage, not after you've committed to tooling.",
  },
  {
    title: "Certification maze",
    desc: "FCC, CE, UL, SRRC — we handle the paperwork, testing, and timeline.",
  },
];

const steps = [
  {
    num: "01",
    title: "Scoping",
    desc: "Share your concept. We assess feasibility, BOM, and ballpark cost.",
  },
  {
    num: "02",
    title: "Engineering Design",
    desc: "Schematic, PCB layout, mechanical design, firmware architecture.",
  },
  {
    num: "03",
    title: "DFM & Prototyping",
    desc: "Optimize for manufacturability. 3–5 functional prototypes.",
  },
  {
    num: "04",
    title: "Tooling & Sourcing",
    desc: "Injection molds, jigs, fixtures. Component sourcing from 3,000+ local suppliers.",
  },
  {
    num: "05",
    title: "Pilot Run",
    desc: "50–500 units. Test assembly line, QC process, packaging.",
  },
  {
    num: "06",
    title: "Mass Production",
    desc: "Scale to 1K, 10K, 100K+. Ongoing QC, logistics, fulfillment.",
  },
];

const tools = [
  {
    title: "BOM Cost Estimator",
    desc: "Input your specs, get a manufacturing cost ballpark in 60 seconds.",
    cta: "Try it",
    href: "/tools/bom-estimator",
  },
  {
    title: "DFM Checklist",
    desc: "29-point check for AI hardware design pitfalls.",
    cta: "Start check",
    href: "/tools/dfm-checklist",
  },
  {
    title: "NRE Quote Simulator",
    desc: "Estimate development cost: engineering, tooling, prototyping.",
    cta: "Estimate",
    href: "/tools/nre-simulator",
  },
  {
    title: "Certification Navigator",
    desc: "FCC, CE, UL, SRRC — which do you need? Timeline + cost.",
    cta: "Navigate",
    href: "/tools/cert-navigator",
  },
];

const differentiators = [
  {
    title: "Whole Product",
    desc: "Not just parts. We build the full device — electronics, enclosure, firmware, packaging.",
  },
  {
    title: "No Equity",
    desc: "Cash only: a fixed sprint fee, then a monthly management fee. We don't take a piece of your company.",
  },
  {
    title: "Your IP Stays Yours",
    desc: "NDA + IP assignment standard on every engagement. Full source files delivered.",
  },
  {
    title: "AI Hardware Native",
    desc: "We understand edge AI thermal management, antenna design, and battery optimization.",
  },
];

const stats = [
  { value: "3,000+", label: "Component suppliers in our network" },
  { value: "12 wk", label: "Average concept-to-prototype" },
  { value: "1K", label: "Production from 1,000 units. Pilots of 50–500 first" },
];

const team = [
  {
    name: "Jett Fu",
    role: "Founder & CEO",
    bio: "15+ years cross-border operator. Founded AirPop — smart air wearable launched at CES 2021, covered by Tom's Guide, Wired, and Digital Trends. US (Delaware) + HK + Singapore entities. Native English and Chinese. Based in Shenzhen.",
    avatar: "https://api.dicebear.com/9.x/personas/svg?seed=Jett",
  },
  {
    name: "Jank Liu",
    role: "Supply Chain + Quality Lead",
    bio: "30 years across industrial valves, PCB, wire harness connectors, smart masks, and rail transit. GE Six Sigma Black Belt — led HX-5 rail NPI. Amphenol Medical cross-border supplier development and compliance lead. Alumni: Tyco, Amphenol, General Electric.",
    avatar: "https://api.dicebear.com/9.x/personas/svg?seed=Jank",
  },
  {
    name: "Sky",
    role: "Engineering Lead",
    bio: "10+ years in Shenzhen consumer electronics supply chain. Prototype to mass production for wearables, IoT devices, and audio products. Ground-truth knowledge of the supplier network within 50 km of our office.",
    avatar: "https://api.dicebear.com/9.x/personas/svg?seed=Sky",
  },
  {
    name: "Arting Chen",
    role: "Partnerships & Deal Flow",
    bio: "AI hardware incubator and investor network. Qualifies deal flow and connects AI hardware founders with Breeze. Direct relationships with YC/HAX-adjacent teams building their first physical product.",
    avatar: "https://api.dicebear.com/9.x/personas/svg?seed=ArtingChen&hair=fade&facialHair=shadow&facialHairProbability=100",
  },
];

const trackRecord = [
  {
    title: "AirPop Active+ Halo",
    subtitle: "World's first smart air wearable — CES 2021",
    desc: "Bluetooth respiratory sensor + iOS/Android app + certified mask manufacturing. Global retail launch via AirPopHealth direct and national retailers.",
    coverage: "Tom's Guide · Hypebeast · Digital Trends · Wired · ComputerWeekly",
  },
  {
    title: "Cross-Border Supply Chain Execution",
    subtitle: "Customs, logistics, international delivery",
    desc: "Deep fluency in import/export customs clearance, HS-code classification, commercial invoicing, multi-modal freight (ocean, air, rail), bonded warehouse coordination, and destination-country fulfillment into US, EU, LATAM, and APAC markets.",
    coverage: null,
  },
  {
    title: "EU Medical Packaging",
    subtitle: "Hospital surgical tray systems",
    desc: "Regulated medical device packaging — material sourcing, sterility validation, third-party lab testing, and full compliance documentation for EU hospital systems.",
    coverage: null,
  },
];

const comparisonRows = [
  { feature: "Scope", breeze: "Whole product", fictiv: "Parts only", hax: "Accelerator + parts", titoma: "Whole product", trading: "Sourcing only" },
  { feature: "Equity taken", breeze: "None", fictiv: "None", hax: "6–10%", titoma: "None", trading: "None" },
  { feature: "Minimum order", breeze: "1,000 units (50–500 pilot first)", fictiv: "1 unit (parts)", hax: "Varies", titoma: "~1,000", trading: "10,000+" },
  { feature: "Location", breeze: "Shenzhen", fictiv: "SF + global", hax: "SF + Shenzhen", titoma: "Taiwan", trading: "Shenzhen / Yiwu" },
  { feature: "AI hardware focus", breeze: "Yes", fictiv: "No", hax: "Some", titoma: "Generalist", trading: "No" },
  { feature: "Price transparency", breeze: "Tools upfront", fictiv: "Instant quote", hax: "Opaque", titoma: "Quote-based", trading: "Opaque" },
  { feature: "Language", breeze: "Native EN + ZH", fictiv: "EN", hax: "EN", titoma: "EN", trading: "Broken EN" },
  { feature: "IP policy", breeze: "Assignment standard", fictiv: "Assignment", hax: "Varies", titoma: "Case-by-case", trading: "Often unclear" },
  { feature: "Open-source toolkit", breeze: "Yes (4 tools)", fictiv: "No", hax: "No", titoma: "No", trading: "No" },
];

const pricingTiers = [
  {
    name: "Feasibility and sourcing sprint",
    price: "$3K – $5K",
    description: "Fixed fee, 2–3 weeks. We check your concept before you commit to a build.",
    items: [
      "BOM cost estimate",
      "Shortlisted factories with NRE, tooling and MOQ quotes",
      "Certification path (FCC, UL, CE)",
      "Written risk list and the route we'd take",
    ],
    featured: false,
  },
  {
    name: "Prototype to pilot",
    price: "$4K – $8K / month",
    description: "Monthly fee, usually 3–6 months. Engineering to working prototype and pilot batch, with one project manager accountable.",
    items: [
      "Schematic, PCB, mechanical, firmware: run by us, engineering hours at cost",
      "3–5 functional prototypes (EVT / DVT)",
      "Tooling, jigs, fixtures, owned by you",
      "50–500 unit pilot run",
      "NNN agreements, full source files, written status every week",
    ],
    featured: true,
  },
  {
    name: "Production management",
    price: "$3K – $6K / month",
    description: "Monthly fee per product, ongoing. The same project manager runs your production once the pilot passes.",
    items: [
      "1K – 100K+ unit runs",
      "Inspection planning, QC and yield",
      "Freight, logistics and replenishment planning",
      "Production outside China if you need it",
    ],
    featured: false,
  },
];

const timeline = [
  { week: "Week 1–3", phase: "Feasibility Sprint", desc: "Sign NDA. BOM estimate, factory shortlist with NRE and MOQ quotes, certification path." },
  { week: "Week 4–8", phase: "Engineering Design", desc: "Schematic, PCB layout, mechanical CAD, firmware architecture. Weekly sync." },
  { week: "Week 8–12", phase: "Prototypes (EVT)", desc: "3–5 functional prototypes. DFM checks. EVT gate." },
  { week: "Week 13–20", phase: "Tooling + DVT", desc: "Injection molds, jigs, fixtures. Components from 3,000+ suppliers. DVT units go to certification." },
  { week: "Week 20–26", phase: "Pilot Run (PVT)", desc: "50–500 units. Test assembly line, QC process, packaging." },
  { week: "Month 6–12", phase: "Production", desc: "First production run from 1,000 units, then 10K, 100K+. QC, logistics, fulfillment." },
];

const faqs = [
  {
    q: "How do you protect my IP?",
    a: "NDA + IP assignment is standard on every engagement — signed before any technical discussion. You receive full source files (schematics, PCB files, firmware, mechanical CAD, BOM) at the end of engineering. No hidden clauses, no exclusivity locks.",
  },
  {
    q: "What does it cost to take an AI wearable to production?",
    a: `For most AI wearables and connected devices, total NRE (engineering, tooling, samples, certification) runs $50K–$150K. Per-unit cost depends mostly on the chip and the memory: at 5K units our November 2026 estimates run from about ${VOICE_5K} for an MCU-class voice pendant to about ${CAMERA_5K} for a camera device on a Linux SoC and ${SCREEN_5K} with a screen and a local model. Sensors, radios, battery chemistry and certifications move it further. The cost guide (breezehw.com/ai-hardware-cost) shows the parts behind each figure, and the NRE Simulator gives a tailored ballpark in 60 seconds.`,
  },
  {
    q: "What does Breeze charge?",
    a: "Feasibility and sourcing sprint: $3–5K, fixed, 2–3 weeks. Prototype to pilot: $4–8K per month, usually 3–6 months. Production management: $3–6K per month per product. Cash only. Third-party costs (parts, tooling, samples, test labs, specialist engineering) are passed through at cost. After scoping, we can quote a fixed total for the project.",
  },
  {
    q: "How long from signed contract to first prototype?",
    a: "8–12 weeks for most AI wearables, reaching a functional EVT prototype. Faster paths exist if you have a working PoC — we've turned around a DVT-ready design in under 6 weeks for projects with mature schematics.",
  },
  {
    q: "What if I need fewer than 1,000 units?",
    a: "Production runs start at 1,000 units. Before that, every project runs a pilot of 50–500 units. Under 100 units, we decide case by case. Small runs are hand-assembled rather than built on a full SMT line, so each unit costs more: expect $30–$120 per unit at 200–500 units. For a 100-unit dev run, the run cost is a third-party cost, passed through at cost.",
  },
  {
    q: "Can you work with my existing contractor or PCB house?",
    a: "Yes. We can join mid-stream, integrate your existing BOM, or coordinate with a fab you've already selected. We've also rescued stalled projects — if your current partner isn't delivering, tell us what's broken.",
  },
  {
    q: "Do you only work on AI hardware?",
    a: "AI hardware is our focus and default. We accept adjacent projects (consumer IoT, wearables, connected health devices) case-by-case. Pure mechanical products or under-500-unit hobby runs are usually a better fit elsewhere.",
  },
  {
    q: "What certifications do you handle?",
    a: "We run FCC Part 15 and CE RED pre-scans with partner labs. Formal testing, including UN38.3 for batteries, goes to accredited labs: SGS, TÜV, ETL. Cert timeline and cost are budgeted up front, so certification doesn't surprise you at DVT.",
  },
  {
    q: "What are your payment terms?",
    a: "Cash only. We don't take equity or defer fees. The sprint is paid in full upfront. Prototype-to-pilot and production management are billed monthly, in advance. Supplier costs (tooling, samples, lab fees, production units, freight) are prepaid by you at the supplier's price, with receipts; we don't front supplier money. If we quote a fixed project total after the sprint, a scope change is a change order, not a surprise invoice.",
  },
];

/* ─── Shared pieces ─── */

const MARK = "M9 4H23A12 12 0 0 1 33.90 21.02L9 25ZM9 28L37.99 23.36A12.5 12.5 0 0 1 28.5 44H9Z";

const btn =
  "wide inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[3px] text-[15px] font-semibold border-[1.5px] transition-colors";
const btnLift = `${btn} bg-hw border-hw text-ink hover:bg-white hover:border-white`;
const btnGhostDark = `${btn} border-rule-dark text-white hover:bg-ink-2`;
const textLink = "text-ink font-semibold underline decoration-hw decoration-[3px] underline-offset-4 hover:bg-hw";

function SecHead({ title, lede, className = "" }: { title: string; lede?: string; className?: string }) {
  return (
    <div className={`max-w-3xl mb-10 md:mb-14 ${className}`}>
      <h2 className="text-[28px] md:text-[40px] text-ink">{title}</h2>
      {lede && <p className="mt-4 text-lg md:text-xl text-sub max-w-[60ch]">{lede}</p>}
    </div>
  );
}

const num = (i: number) => String(i + 1).padStart(2, "0");

/* ─── Page ─── */

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ── Nav ── */}
      <Nav />

      {/* ── Section 1: Hero ── */}
      <section className="bg-ink text-white relative overflow-hidden">
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="absolute text-ink-2 pointer-events-none w-[420px] h-[420px] -right-[170px] top-[140px] md:w-[760px] md:h-[760px] md:-right-[90px] md:-top-[40px]"
        >
          <path fill="currentColor" d={MARK} />
        </svg>
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-28 md:pb-32">
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="block w-7 h-0.5 bg-hw -rotate-[9.1deg]" />
            Breeze
          </p>
          <h1 className="mt-6 text-[36px] sm:text-5xl lg:text-[76px] leading-[1.02] tracking-[-0.02em] max-w-[14em]">
            Know if your AI hardware can be{" "}
            <span className="accent-mark">built</span> before you talk
            to a factory.
          </h1>
          <p className="mt-7 text-lg md:text-[21px] text-sub-dark max-w-[52ch] leading-relaxed">
            Get a BOM range, NRE estimate, DFM blockers, certification path,
            and first-run plan in 10 minutes.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3.5">
            <a href="#tools" className={btnLift}>
              Estimate Your Product Cost
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a href="#contact" className={btnGhostDark}>
              Talk to Our Team
            </a>
          </div>
          <p className="mt-6 font-mono text-[13px] text-sub-dark tracking-[0.02em]">
            No equity. No MOQ surprises. Just engineering.
          </p>
        </div>
      </section>

      {/* ── Section 2: Pain Points ── */}
      <section className="py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6">
          <SecHead
            title="Building AI hardware is hard."
            lede="Finding the right manufacturing partner shouldn't be."
          />
          <div className="border-t-[1.5px] border-ink">
            {painPoints.map((point, i) => (
              <div
                key={point.title}
                className="grid grid-cols-[30px_1fr] md:grid-cols-[44px_1fr_1.15fr] gap-x-3 gap-y-1.5 md:gap-6 py-[18px] md:py-[22px] border-b border-rule items-baseline"
              >
                <span aria-hidden="true" className="font-mono text-[13px] text-label">{num(i)}</span>
                <h3 className="wide text-[19px] md:text-[21px] font-semibold text-ink leading-snug">
                  {point.title}
                </h3>
                <p className="col-start-2 md:col-start-3 text-sub">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 3: Process ── */}
      <section id="process" className="bg-white border-y border-rule py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6">
          <SecHead
            title="Concept to Production in 6 Steps"
            lede="A clear, predictable path from your idea to manufactured product."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t-[1.5px] border-ink border-l border-l-rule">
            {steps.map((step) => (
              <div key={step.num} className="p-6 md:p-7 border-r border-b border-rule">
                <span className="font-mono text-[13px] text-label">
                  {step.num}
                </span>
                <h3 className="wide mt-2 text-[19px] font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] text-sub leading-normal">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 4: Free Tools ── */}
      <section id="tools" className="py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6">
          <SecHead
            title="Free Tools for AI Hardware Founders"
            lede="Plan your product before your first factory visit."
          />
          <div className="grid md:grid-cols-2 border-t-[1.5px] border-ink border-l border-l-rule">
            {tools.map((tool, i) => (
              <a
                key={tool.title}
                href={tool.href}
                className="group grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_auto] gap-x-[18px] gap-y-3 items-start p-5 md:p-7 border-r border-b border-rule bg-white hover:bg-hw-tint transition-colors"
              >
                <span aria-hidden="true" className="font-mono text-[13px] text-label pt-1">{num(i)}</span>
                <span>
                  <h3 className="wide text-[22px] font-semibold text-ink leading-tight">
                    {tool.title}
                  </h3>
                  <p className="mt-1.5 text-sub">
                    {tool.desc}
                  </p>
                </span>
                <span className="col-start-2 md:col-start-3 justify-self-start inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-ink border-b-[3px] border-hw pb-0.5 whitespace-nowrap mt-1">
                  {tool.cta}
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
          <p className="mt-5 font-mono text-[13px] text-label">
            All tools are free to use. No sign-up required.
          </p>
        </div>
      </section>

      {/* ── Section 5: Open-Source Toolkit ── */}
      <section id="opensource" className="bg-ink text-white py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.25fr_1fr] gap-6 lg:gap-16 items-end">
          <div>
            <span className="eyebrow">
              OPEN SOURCE
            </span>
            <h2 className="mt-[18px] text-[26px] md:text-[40px] leading-[1.12]">
              We&apos;ve built AI devices in Shenzhen for 10+ years.
              <span className="block accent-mark mt-2">
                We open-sourced our cost data.
              </span>
            </h2>
          </div>
          <div>
            <p className="text-lg text-sub-dark leading-relaxed">
              BOM cost references, DFM checklists, NRE guidelines, certification
              playbooks — the same data we use every day, free on GitHub. No
              signup, no email gate.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
              <a
                href="https://github.com/jianjettfu-oss/ai-hardware-toolkit"
                target="_blank"
                rel="noopener noreferrer"
                className={btnLift}
              >
                View on GitHub
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <a href="#tools" className={btnGhostDark}>
                Try the interactive tools
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 6: Why Breeze ── */}
      <section id="why" className="py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6">
          <SecHead title="Why founders choose Breeze" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7 border-t-[1.5px] border-ink pt-7">
            {differentiators.map((diff) => (
              <div key={diff.title}>
                <h3 className="text-[19px] font-semibold text-ink leading-snug">{diff.title}</h3>
                <p className="mt-2.5 text-sub">
                  {diff.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-11 md:mt-[72px] grid sm:grid-cols-3 border-t border-rule">
            {stats.map((stat) => (
              <div key={stat.label} className="py-6 sm:pt-[30px] sm:pb-0 sm:pr-7 border-b border-rule sm:border-b-0">
                <p className="font-bold text-[44px] md:text-[68px] leading-none tracking-[-0.02em] text-ink [font-stretch:125%] [font-variation-settings:'wdth'_125]">
                  {stat.value}
                </p>
                <p className="mt-3 text-sub max-w-[26ch]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 7: Comparison Table ── */}
      <section id="compare" className="pb-16 md:pb-26">
        <div className="max-w-6xl mx-auto px-6">
          <SecHead
            title="How we compare"
            lede="Honest differences, not marketing fluff."
          />
          <div className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label="Comparison table">
            <table className="w-full text-[15.5px] min-w-[760px] bg-white border-collapse">
              <thead>
                <tr className="border-b-[1.5px] border-ink font-mono text-xs uppercase tracking-[0.08em] text-label">
                  <th className="text-left py-3.5 px-4 font-medium">
                    Feature
                  </th>
                  <th className="text-left py-3.5 px-4 font-medium text-ink bg-hw">
                    Breeze
                  </th>
                  <th className="text-left py-3.5 px-4 font-medium">
                    Fictiv / Xometry
                  </th>
                  <th className="text-left py-3.5 px-4 font-medium">
                    HAX / SOSV
                  </th>
                  <th className="text-left py-3.5 px-4 font-medium">
                    Titoma
                  </th>
                  <th className="text-left py-3.5 px-4 font-medium">
                    Trading Company
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="border-b border-rule align-top">
                    <td className="py-3.5 px-4 font-medium text-sub w-[17%]">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-4 bg-hw-tint font-semibold text-ink w-[21%]">
                      {row.breeze}
                    </td>
                    <td className="py-3.5 px-4 text-sub">{row.fictiv}</td>
                    <td className="py-3.5 px-4 text-sub">{row.hax}</td>
                    <td className="py-3.5 px-4 text-sub">{row.titoma}</td>
                    <td className="py-3.5 px-4 text-sub">{row.trading}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Section 8: Pricing Bands ── */}
      <section id="pricing" className="bg-white border-y border-rule py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6">
          <SecHead
            title="What It Costs"
            lede="Cash only. A fixed fee for the sprint, then a monthly fee. Third-party costs are passed through at cost. After scoping, we can quote a fixed total for the project."
          />
          <div className="grid md:grid-cols-3 border border-rule">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className="relative px-[22px] py-[30px] md:px-[30px] md:pt-8 md:pb-[34px] border-b md:border-b-0 md:border-r border-rule last:border-0"
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-[22px] md:left-[30px] font-mono text-[11.5px] font-medium tracking-[0.12em] bg-hw text-ink px-2 py-1">
                    MOST ENGAGEMENTS
                  </span>
                )}
                <h3 className="text-[17px] font-medium text-sub">
                  {tier.name}
                </h3>
                <p className="mt-3.5 font-mono font-medium text-[26px] lg:text-[32px] leading-[1.1] tracking-[-0.02em] text-ink">
                  {tier.price}
                </p>
                <p className="mt-3 text-[15.5px] text-sub">
                  {tier.description}
                </p>
                <ul className="mt-[22px] border-t border-rule">
                  {tier.items.map((item) => (
                    <li
                      key={item}
                      className="py-[11px] border-b border-hairline text-[15px] text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[15.5px] text-sub max-w-[86ch]">
            Third-party costs (parts, tooling, samples, test labs, specialist
            engineering) are billed at cost. Complexity (sensors, radios,
            battery chemistry, certifications) drives what they add up to. Try
            the{" "}
            <a href="/tools/nre-simulator" className={textLink}>
              NRE Simulator
            </a>{" "}
            for a ballpark of your product&apos;s development cost in 60 seconds.
          </p>
        </div>
      </section>

      {/* ── Section 9: Engagement Timeline ── */}
      <section id="timeline" className="py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6">
          <SecHead
            title="What happens after you sign"
            lede="Working prototype in 8–12 weeks, pilot batch in 3–6 months, production in 6–12 months. Weekly sync throughout."
          />
          <ol className="grid md:grid-cols-6 border-l-[1.5px] border-ink ml-[5px] md:ml-0 md:border-l-0 md:border-t-[1.5px]">
            {timeline.map((t, idx) => (
              <li key={idx} className="relative pl-[22px] pb-[26px] md:pl-0 md:pb-0 md:pt-5 md:pr-[18px]">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[6px] top-1.5 md:left-0 md:-top-[6px] w-2.5 h-2.5 ${
                    idx === timeline.length - 1 ? "bg-hw outline-[1.5px] outline-ink" : "bg-ink"
                  }`}
                />
                <p className="font-mono text-[12.5px] text-label uppercase tracking-[0.04em]">
                  {t.week}
                </p>
                <h3 className="mt-2.5 text-lg font-semibold text-ink leading-snug">
                  {t.phase}
                </h3>
                <p className="mt-2 text-[15px] text-sub leading-normal">
                  {t.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Section 10: Team + Track Record ── */}
      <section id="team" className="bg-white border-y border-rule py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6">
          <SecHead
            title="Who's behind Breeze"
            lede="Four operators with 60+ combined years in Shenzhen supply chain, smart hardware, and cross-border delivery."
          />
          <div className="grid md:grid-cols-2 border-t-[1.5px] border-ink">
            {team.map((m) => (
              <div
                key={m.name}
                className="py-6 md:py-7 md:odd:pr-9 md:even:pl-9 border-b border-rule md:odd:border-r"
              >
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.avatar}
                    alt={m.name}
                    className="w-14 h-14 rounded-[2px] bg-air border border-rule"
                  />
                  <div>
                    <h3 className="wide text-2xl font-semibold text-ink leading-tight">
                      {m.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-[12.5px] uppercase tracking-[0.06em] text-label">{m.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sub">
                  {m.bio}
                </p>
              </div>
            ))}
          </div>

          {/* Track Record subsection */}
          <div className="mt-14 md:mt-[72px]">
            <div className="max-w-3xl">
              <h3 className="text-[22px] md:text-[30px] font-bold text-ink leading-tight [font-stretch:118%] [font-variation-settings:'wdth'_118]">
                10+ Years. Not a New Company.
              </h3>
              <p className="mt-2.5 text-lg text-sub">
                Before Breeze Hardware, our team shipped production at scale:
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-x-8 gap-y-7 mt-7">
              {trackRecord.map((p) => (
                <div key={p.title}>
                  <h4 className="font-semibold text-ink text-lg">
                    {p.title}
                  </h4>
                  <p className="mt-1 font-mono text-[12.5px] text-label">
                    {p.subtitle}
                  </p>
                  <p className="mt-2.5 text-[15.5px] text-sub">
                    {p.desc}
                  </p>
                  {p.coverage && (
                    <p className="mt-2.5 font-mono text-xs text-label">
                      <span className="text-ink">
                        Press:
                      </span>{" "}
                      {p.coverage}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-7 text-[15.5px] text-sub max-w-[86ch]">
              Breeze&apos;s co-founder Jett Fu is AirPop&apos;s founder &amp;
              CEO. AirPop Halo was delivered by the same supply-chain and
              engineering team now powering Breeze.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 11: FAQ ── */}
      <section id="faq" className="py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6">
          <SecHead
            title="Frequently asked"
            lede="Real questions from founders we've talked with."
          />
          <div className="max-w-[900px] border-t-[1.5px] border-ink">
            {faqs.map((f, i) => (
              <div key={i} className="border-b border-rule py-5">
                <h3 className="text-[17px] md:text-[19px] font-semibold text-ink leading-snug">
                  {f.q}
                </h3>
                <p className="mt-2.5 text-sub leading-relaxed max-w-[72ch]">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 12: Contact ── */}
      <section id="contact" className="bg-ink text-white py-16 md:py-26">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-[72px]">
          <div>
            <h2 className="text-[34px] md:text-[64px]">
              Ready to build?
            </h2>
            <p className="mt-5 text-lg md:text-xl text-sub-dark max-w-[40ch]">
              Tell us about your project. We&apos;ll respond within 2 business days
              with a preliminary assessment.
            </p>
          </div>
          <div>
            <ContactForm />
            <p className="mt-6 text-[15px] text-sub-dark">
              Or email us directly at{" "}
              <a
                href="mailto:hello@breezehw.com"
                className="text-white font-medium underline decoration-hw decoration-2 underline-offset-4"
              >
                hello@breezehw.com
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-ink text-sub-dark border-t border-rule-dark pt-16 pb-10 text-[15px]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-[1.6fr_1fr_1fr_1fr] gap-x-6 gap-y-9 sm:gap-10">
            <div className="col-span-2 sm:col-span-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/lockup-hw-en-dark.svg" alt="BREEZE" width={172} height={42} className="on-ink h-[42px] w-auto" />
              <p className="mt-[18px] max-w-[26ch]">
                Hardware engineering, globally delivered.
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-label-dark mb-4">Tools</h4>
              <ul className="space-y-2">
                <li>
                  <a href="/tools/bom-estimator" className="text-white lift-hover transition-colors">
                    BOM Estimator
                  </a>
                </li>
                <li>
                  <a href="/tools/dfm-checklist" className="text-white lift-hover transition-colors">
                    DFM Checklist
                  </a>
                </li>
                <li>
                  <a href="/tools/nre-simulator" className="text-white lift-hover transition-colors">
                    NRE Simulator
                  </a>
                </li>
                <li>
                  <a href="/tools/cert-navigator" className="text-white lift-hover transition-colors">
                    Cert Navigator
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-label-dark mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#process" className="text-white lift-hover transition-colors">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-white lift-hover transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#team" className="text-white lift-hover transition-colors">
                    Team
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-white lift-hover transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/jianjettfu-oss/ai-hardware-toolkit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white lift-hover transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-white lift-hover transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-label-dark mb-4">Connect</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="mailto:hello@breezehw.com"
                    className="text-white lift-hover transition-colors"
                  >
                    hello@breezehw.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-14 pt-[22px] border-t border-rule-dark font-mono text-xs text-label-dark">
            © 2026 Breeze. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

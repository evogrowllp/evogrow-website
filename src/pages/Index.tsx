import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Smartphone,
  Globe,
  Database,
  Film,
  Cpu,
  CircuitBoard,
  Check,
  Plus,
  Minus,
} from "lucide-react";

type DivisionKey = "apps" | "web" | "erp" | "media" | "hardware";

const divisionTabs: {
  key: DivisionKey;
  label: string;
  tag: string;
  status: string;
  icon: typeof Smartphone;
  title: string;
  summary: string;
  deliverables: string[];
  specTitle: string;
  specs: { label: string; value: string }[];
}[] = [
  {
    key: "apps",
    label: "App Development",
    tag: "Software Division",
    status: "Active Focus",
    icon: Smartphone,
    title: "Production mobile apps built for scale.",
    summary:
      "We architect and ship native and cross-platform iOS and Android applications engineered for low latency, offline resilience, and seamless cloud synchronization.",
    deliverables: [
      "iOS, Android & cross-platform builds",
      "Real-time APIs & cloud backends",
      "Clean, human-centered product UI",
      "App Store & enterprise deployment",
    ],
    specTitle: "Mobile Engineering Stack",
    specs: [
      { label: "Targets", value: "iOS · Android · Cross-Platform" },
      { label: "Architecture", value: "Offline-First · Real-Time Sync" },
      { label: "Release Cadence", value: "CI/CD Automated Pipelines" },
      { label: "Division Status", value: "Commercial · Active" },
    ],
  },
  {
    key: "web",
    label: "Website Development",
    tag: "Software Division",
    status: "Active Focus",
    icon: Globe,
    title: "High-converting web platforms and SaaS portals.",
    summary:
      "From responsive marketing flagship sites to multi-tenant SaaS dashboards, we engineer fast, accessible web software built on modern TypeScript stacks.",
    deliverables: [
      "Custom SaaS web applications",
      "High-speed corporate & startup sites",
      "E-commerce & payment integrations",
      "SEO, analytics & performance optimization",
    ],
    specTitle: "Web Platform Profile",
    specs: [
      { label: "Stack", value: "React · TypeScript · Modern Cloud" },
      { label: "Performance", value: "Sub-Second Paint · Edge Ready" },
      { label: "Integrations", value: "Auth · Billing · Headless CMS" },
      { label: "Division Status", value: "Commercial · Active" },
    ],
  },
  {
    key: "erp",
    label: "ERP Systems",
    tag: "Software Division",
    status: "Active Focus",
    icon: Database,
    title: "Custom enterprise resource planning, unified.",
    summary:
      "We replace fragmented spreadsheets with tailored ERP software that connects inventory, finance, HR, procurement, and executive reporting in one source of truth.",
    deliverables: [
      "Custom workflow & approval automation",
      "Role-based access control & audit logs",
      "Live financial & operational dashboards",
      "Legacy database & API migration",
    ],
    specTitle: "ERP Architecture",
    specs: [
      { label: "Modules", value: "Finance · Inventory · Ops · HR" },
      { label: "Security", value: "RBAC · Encrypted Audit Trails" },
      { label: "Deployment", value: "Dedicated Cloud or On-Prem" },
      { label: "Division Status", value: "Commercial · Active" },
    ],
  },
  {
    key: "media",
    label: "Media Production",
    tag: "Media Division",
    status: "Active Focus",
    icon: Film,
    title: "Production and content development that builds authority.",
    summary:
      "Our integrated media production team crafts commercial video, brand storytelling, and digital content ecosystems designed to amplify product launches and investor trust.",
    deliverables: [
      "Commercial & product video production",
      "End-to-end content development",
      "Launch campaigns & brand narratives",
      "Multi-channel distribution assets",
    ],
    specTitle: "Media Studio Operations",
    specs: [
      { label: "Core Focus", value: "Production & Content Dev" },
      { label: "Team", value: "Media Production Team (incl. Daiwik)" },
      { label: "Formats", value: "Film · Digital · Brand Systems" },
      { label: "Division Status", value: "Commercial · Active" },
    ],
  },
  {
    key: "hardware",
    label: "Hardware R&D",
    tag: "Future Development",
    status: "Phase 2 Roadmap",
    icon: Cpu,
    title: "Motherboards and semiconductors for tomorrow's compute.",
    summary:
      "While our commercial engine executes in software and media today, EvoGrow is laying the R&D groundwork for custom motherboards and specialized semiconductor architectures.",
    deliverables: [
      "Custom multi-layer motherboard architecture",
      "Thermal & power delivery engineering",
      "Semiconductor & SoC feasibility R&D",
      "Hardware-software co-design roadmap",
    ],
    specTitle: "Phase 2 R&D Horizon",
    specs: [
      { label: "Track A", value: "Motherboard & PCB Architecture" },
      { label: "Track B", value: "Semiconductors & Silicon R&D" },
      { label: "Funding Engine", value: "Software & Media Revenue" },
      { label: "Division Status", value: "Future R&D Pipeline" },
    ],
  },
];

const faqs = [
  {
    q: "What is EvoGrow focusing on right now?",
    a: "Right now, EvoGrow is actively executing across two commercial pillars: Software Engineering (App Development, Website Development, and Enterprise ERP Systems) and Media (Media Production and Content Development).",
  },
  {
    q: "Where do Motherboards and Semiconductors fit into EvoGrow?",
    a: "Motherboards and semiconductors are our Phase 2 future development projects. Our near-term software and media divisions generate commercial momentum and operational scale while we build toward deep-tech hardware R&D.",
  },
  {
    q: "Who is behind EvoGrow?",
    a: "EvoGrow was founded by Maha Akshay, who leads company vision and software/hardware strategy, alongside Daiwik on the Media Production Team driving production and content development.",
  },
  {
    q: "How can enterprises or investors work with EvoGrow?",
    a: "Companies looking for custom apps, web platforms, ERP systems, or media production—as well as investors interested in our multi-phase roadmap—can reach out directly through our Contact page.",
  },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState<DivisionKey>("apps");
  const [heroFilter, setHeroFilter] = useState<"all" | "active" | "future">("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentDivision =
    divisionTabs.find((t) => t.key === activeTab) ?? divisionTabs[0];

  const heroMatrix = [
    { name: "App Development", pillar: "Software", status: "Active", phase: "active" },
    { name: "Website Platforms", pillar: "Software", status: "Active", phase: "active" },
    { name: "Enterprise ERP Systems", pillar: "Software", status: "Active", phase: "active" },
    { name: "Media Production & Content", pillar: "Media", status: "Active", phase: "active" },
    { name: "Motherboards", pillar: "Hardware", status: "Future R&D", phase: "future" },
    { name: "Semiconductors", pillar: "Hardware", status: "Future R&D", phase: "future" },
  ].filter((item) => heroFilter === "all" || item.phase === heroFilter);

  return (
    <div className="bg-[#f5f5f2] text-[#121212]">
      {/* Hero Section */}
      <section className="border-b border-[#dcdcda]">
        <div className="gutter-container px-6 md:px-12 py-14 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="synnax-eyebrow">
                <span className="inline-block w-2 h-2 rounded-full bg-[#16a34a]" />
                <strong className="text-[#121212] font-semibold">EvoGrow</strong>
                <span className="text-[#737373]">Software · Media · Future Silicon</span>
              </span>

              <h1 className="font-serif-display text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.06] tracking-[-0.02em] text-[#121212]">
                Engineering Software &amp; Media.{" "}
                <span className="text-[#16a34a] italic">Building Silicon</span> For Tomorrow.
              </h1>

              <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#525252] max-w-xl">
                EvoGrow is a technology startup delivering production apps, web
                platforms, enterprise ERP systems, and media production today — while
                developing a long-term R&amp;D roadmap in motherboards and semiconductors.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/contact"
                  className="synnax-btn-primary inline-flex items-center justify-center gap-2 h-[46px] px-6 rounded-[12px] text-[15px] font-semibold text-white transition-all active:scale-[0.98]"
                >
                  Partner With Us
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 h-[46px] px-6 rounded-[12px] border border-[#dcdcda] bg-white text-[15px] font-medium text-[#121212] hover:bg-[#fafaf8] transition-colors"
                >
                  Explore Divisions
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Clean Interactive Architecture Matrix */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="bg-white border border-[#dcdcda] rounded-2xl shadow-[0_12px_36px_rgba(18,18,18,0.06)] overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[#e5e5e5] bg-[#fafaf8] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a]" />
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#525252]">
                      EvoGrow Operations Matrix
                    </span>
                  </div>
                  <div className="inline-flex rounded-lg border border-[#dcdcda] bg-white p-0.5 text-[11px] font-medium">
                    {(["all", "active", "future"] as const).map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setHeroFilter(filter)}
                        className={`px-2.5 py-1 rounded-md capitalize transition-colors ${
                          heroFilter === filter
                            ? "bg-[#121212] text-white"
                            : "text-[#737373] hover:text-[#121212]"
                        }`}
                      >
                        {filter === "all" ? "All" : filter === "active" ? "Current" : "Future R&D"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-[#efefef]">
                  {heroMatrix.map((row) => (
                    <div
                      key={row.name}
                      className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-[#fafaf8] transition-colors"
                    >
                      <div>
                        <p className="text-[14px] font-medium text-[#121212]">{row.name}</p>
                        <p className="text-[12px] text-[#737373]">{row.pillar} Division</p>
                      </div>
                      <span
                        className={`font-mono-tech text-[11px] px-2.5 py-1 rounded-full border ${
                          row.phase === "active"
                            ? "bg-[#f0fdf4] text-[#15803d] border-[#bbf7d0]"
                            : "bg-[#f5f5f2] text-[#525252] border-[#dcdcda]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="px-5 py-3 bg-[#fafaf8] border-t border-[#e5e5e5] flex items-center justify-between text-[12px] text-[#737373]">
                  <span>Founder: Maha Akshay</span>
                  <span>Media Production: Daiwik</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Divisions Showcase (Synnax-style tabbed explorer) */}
      <section className="border-b border-[#dcdcda]">
        <div className="gutter-container px-6 md:px-12 py-16 md:py-24">
          <div className="max-w-2xl mb-10">
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#16a34a] mb-3">
              Capabilities &amp; Roadmap
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl leading-[1.08] tracking-[-0.02em] text-[#121212] mb-4">
              Execution today. Deep-tech tomorrow.
            </h2>
            <p className="text-[#525252] text-[15px] leading-relaxed">
              Explore how EvoGrow operates across software engineering and media
              production today while building toward hardware innovation.
            </p>
          </div>

          {/* Horizontal Tab Nav */}
          <div
            role="tablist"
            aria-label="EvoGrow Divisions"
            className="flex flex-wrap gap-2 pb-8 border-b border-[#dcdcda]"
          >
            {divisionTabs.map((tab) => {
              const selected = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium border transition-all ${
                    selected
                      ? "bg-[#121212] text-white border-[#121212]"
                      : "bg-white text-[#525252] border-[#dcdcda] hover:text-[#121212] hover:border-[#b5b5b0]"
                  }`}
                >
                  <tab.icon size={14} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Selected Division Panel */}
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white border border-[#dcdcda] rounded-2xl p-8 md:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#f5f5f2] border border-[#dcdcda] text-[#525252]">
                    {currentDivision.tag}
                  </span>
                  <span
                    className={`font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md ${
                      currentDivision.key === "hardware"
                        ? "bg-[#f5f5f2] text-[#525252] border border-[#dcdcda]"
                        : "bg-[#f0fdf4] text-[#15803d] border border-[#bbf7d0]"
                    }`}
                  >
                    {currentDivision.status}
                  </span>
                </div>

                <h3 className="font-serif-display text-3xl sm:text-4xl text-[#121212] leading-[1.12] mb-4">
                  {currentDivision.title}
                </h3>
                <p className="text-[#525252] text-[15px] leading-relaxed mb-8">
                  {currentDivision.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {currentDivision.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-[14px] text-[#262626]">
                      <Check size={16} className="text-[#16a34a] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#121212] hover:text-[#16a34a] transition-colors"
                >
                  View full division breakdown <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#dcdcda] rounded-2xl p-8 md:p-10 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#f5f5f2] border border-[#dcdcda] flex items-center justify-center mb-5">
                  <currentDivision.icon size={20} className="text-[#121212]" />
                </div>
                <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#737373] mb-1">
                  Specification
                </p>
                <h4 className="text-lg font-semibold text-[#121212] mb-6">
                  {currentDivision.specTitle}
                </h4>

                <div className="divide-y divide-[#efefef] border-y border-[#efefef]">
                  {currentDivision.specs.map((spec) => (
                    <div key={spec.label} className="py-3.5 flex items-center justify-between gap-4">
                      <span className="text-[13px] text-[#737373]">{spec.label}</span>
                      <span className="text-[13px] font-medium text-[#121212] text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-[10px] border border-[#dcdcda] bg-[#fafaf8] hover:bg-[#f0f0ec] text-[14px] font-medium text-[#121212] transition-colors"
                >
                  Inquire About {currentDivision.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Phase Business Model (Hairline Split Grid) */}
      <section className="border-b border-[#dcdcda]">
        <div className="gutter-container grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#dcdcda]">
          <div className="p-8 md:p-14">
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#16a34a] mb-3">
              Phase 01 · Active Commercial Focus
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#121212] mb-4">
              Software Engineering &amp; Media Production
            </h2>
            <p className="text-[#525252] text-[15px] leading-relaxed mb-6">
              Today, EvoGrow generates immediate value by building custom mobile
              apps, high-performance websites, and enterprise ERP systems — paired
              with in-house media production and content development.
            </p>
            <div className="flex flex-wrap gap-2">
              {["App Development", "Website Development", "ERP Systems", "Media Production", "Content Development"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white border border-[#dcdcda] text-[12px] font-medium text-[#262626]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="p-8 md:p-14 bg-[#fafaf8]">
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#0f766e] mb-3">
              Phase 02 · Future R&amp;D Roadmap
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#121212] mb-4">
              Motherboards &amp; Semiconductors
            </h2>
            <p className="text-[#525252] text-[15px] leading-relaxed mb-6">
              Our long-term engineering trajectory expands into physical compute:
              custom motherboard architectures and semiconductor R&amp;D, creating
              vertical alignment between EvoGrow software and hardware.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { icon: CircuitBoard, label: "Motherboards" },
                { icon: Cpu, label: "Semiconductors" },
              ].map((hw) => (
                <span
                  key={hw.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#dcdcda] text-[12px] font-medium text-[#262626]"
                >
                  <hw.icon size={13} className="text-[#0f766e]" />
                  {hw.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Investor Thesis (3-Column Architectural Grid) */}
      <section className="border-b border-[#dcdcda]">
        <div className="gutter-container">
          <div className="px-6 md:px-12 pt-16 pb-10 border-b border-[#dcdcda]">
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#737373] mb-2">
              Why EvoGrow
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl text-[#121212]">
              Built for disciplined startup scale.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#dcdcda]">
            {[
              {
                num: "01",
                title: "Revenue-First Execution",
                desc: "Commercial demand in app development, web platforms, and enterprise ERP systems funds growth without speculative burn.",
              },
              {
                num: "02",
                title: "Integrated Media Arm",
                desc: "With Daiwik on the Media Production Team, EvoGrow controls both engineering delivery and the content engine that scales brands.",
              },
              {
                num: "03",
                title: "Deep-Tech Trajectory",
                desc: "Our Phase 2 R&D roadmap in motherboards and semiconductors creates long-term intellectual property and vertical moat.",
              },
            ].map((item) => (
              <div key={item.num} className="p-8 md:p-12">
                <span className="font-mono-tech text-xs text-[#16a34a] font-medium block mb-4">
                  {item.num}
                </span>
                <h3 className="text-lg font-semibold text-[#121212] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#525252] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions, Answered */}
      <section className="border-b border-[#dcdcda]">
        <div className="gutter-container px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#737373] mb-3">
                FAQ
              </p>
              <h2 className="font-serif-display text-4xl text-[#121212] mb-3">
                Questions, answered.
              </h2>
              <p className="text-[14px] text-[#525252] leading-relaxed">
                Key details on EvoGrow&apos;s current commercial focus, leadership,
                and future hardware roadmap.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#dcdcda] border-y border-[#dcdcda] bg-white rounded-2xl px-6 md:px-8 border-x">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[15px] font-semibold text-[#121212]">
                        {item.q}
                      </span>
                      <span className="w-7 h-7 rounded-full border border-[#dcdcda] flex items-center justify-center shrink-0 text-[#525252]">
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-[14px] text-[#525252] leading-relaxed pr-8">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

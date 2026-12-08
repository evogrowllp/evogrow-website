import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Smartphone,
  Globe,
  Database,
  Film,
  CircuitBoard,
  Cpu,
  ArrowRight,
  Check,
} from "lucide-react";

const activeDivisions = [
  {
    id: "software",
    icon: Smartphone,
    badge: "Active · Software Division",
    title: "App Development",
    desc: "End-to-end mobile application engineering for iOS, Android, and cross-platform ecosystems with resilient cloud backends.",
    features: ["iOS & Android", "Cross-Platform Apps", "Cloud-Native APIs", "Real-Time Sync"],
  },
  {
    id: "web-development",
    icon: Globe,
    badge: "Active · Software Division",
    title: "Website & Platform Development",
    desc: "High-performance web applications, SaaS portals, and enterprise digital experiences engineered for speed and conversion.",
    features: ["SaaS Platforms", "Enterprise Web Apps", "E-Commerce Systems", "Headless Architecture"],
  },
  {
    id: "erp-systems",
    icon: Database,
    badge: "Active · Software Division",
    title: "Enterprise ERP Systems",
    desc: "Tailored ERP software that unifies inventory, finance, HR, supply chain, and executive analytics in one secure platform.",
    features: ["Workflow Automation", "Role-Based Access", "Real-Time Analytics", "Legacy Integration"],
  },
  {
    id: "media",
    icon: Film,
    badge: "Active · Media Division",
    title: "Media Production & Content Development",
    desc: "Driven by our Media Production Team (including Daiwik), we craft commercial video, brand storytelling, and digital content ecosystems.",
    features: ["Video Production", "Content Strategy", "Brand Storytelling", "Campaign Creative"],
  },
];

const futureHardware = [
  {
    icon: CircuitBoard,
    badge: "Future R&D Roadmap",
    title: "Motherboards",
    desc: "Custom-engineered system board architectures designed for high-throughput compute, thermal efficiency, and industrial reliability.",
    features: ["Multi-Layer PCB R&D", "Power Delivery Architecture", "Thermal Optimization", "Modular I/O"],
  },
  {
    icon: Cpu,
    badge: "Future R&D Roadmap",
    title: "Semiconductors",
    desc: "Long-term semiconductor and silicon design initiatives focused on next-generation processing efficiency and specialized workloads.",
    features: ["Silicon Architecture", "SoC Prototyping", "Edge Compute R&D", "Hardware-Software Co-Design"],
  },
];

const Services = () => (
  <div className="bg-[#f5f5f2] text-[#121212]">
    <section className="border-b border-[#dcdcda]">
      <div className="gutter-container px-6 md:px-12 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#16a34a] mb-3">
            Divisions &amp; Capabilities
          </p>
          <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.06] tracking-[-0.02em] text-[#121212] mb-5">
            Execution today.{" "}
            <span className="text-[#16a34a] italic">Hardware tomorrow.</span>
          </h1>
          <p className="text-[#525252] text-[16px] md:text-[17px] leading-relaxed">
            EvoGrow currently focuses on delivering enterprise software and
            integrated media production, while investing in a long-term R&amp;D
            roadmap for motherboards and semiconductors.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Active Divisions */}
    <section className="border-b border-[#dcdcda]">
      <div className="gutter-container px-6 md:px-12 py-16 md:py-20">
        <div className="mb-10">
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#16a34a] mb-2">
            Phase 01 · Current Commercial Focus
          </p>
          <h2 className="font-serif-display text-3xl md:text-4xl text-[#121212]">
            Active Divisions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeDivisions.map((s) => (
            <div
              id={s.id}
              key={s.title}
              className="bg-white border border-[#dcdcda] rounded-2xl p-8 flex flex-col justify-between scroll-mt-24 hover:border-[#b5b5b0] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#f5f5f2] border border-[#dcdcda] flex items-center justify-center">
                    <s.icon className="text-[#121212]" size={20} />
                  </div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d]">
                    {s.badge}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[#121212] mb-2.5">
                  {s.title}
                </h3>
                <p className="text-[#525252] leading-relaxed text-[14px] mb-6">
                  {s.desc}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-5 border-t border-[#efefef]">
                {s.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-[13px] text-[#262626]">
                    <Check size={14} className="text-[#16a34a] shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Future Hardware R&D */}
    <section id="hardware-roadmap" className="border-b border-[#dcdcda] bg-[#fafaf8] scroll-mt-24">
      <div className="gutter-container px-6 md:px-12 py-16 md:py-20">
        <div className="mb-10">
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#0f766e] mb-2">
            Phase 02 · Long-Term R&amp;D Pipeline
          </p>
          <h2 className="font-serif-display text-3xl md:text-4xl text-[#121212]">
            Future Hardware &amp; Silicon
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {futureHardware.map((s) => (
            <div
              key={s.title}
              className="bg-white border border-[#dcdcda] rounded-2xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#f5f5f2] border border-[#dcdcda] flex items-center justify-center">
                    <s.icon className="text-[#0f766e]" size={20} />
                  </div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#f5f5f2] border border-[#dcdcda] text-[#525252]">
                    {s.badge}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[#121212] mb-2.5">
                  {s.title}
                </h3>
                <p className="text-[#525252] leading-relaxed text-[14px] mb-6">
                  {s.desc}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-5 border-t border-[#efefef]">
                {s.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-[13px] text-[#262626]">
                    <Check size={14} className="text-[#0f766e] shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white border border-[#dcdcda] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif-display text-3xl text-[#121212] mb-1">
              Ready to build with EvoGrow?
            </h3>
            <p className="text-sm text-[#525252]">
              Discuss enterprise software, media production, or strategic partnership.
            </p>
          </div>
          <Link
            to="/contact"
            className="synnax-btn-primary inline-flex items-center gap-2 h-11 px-6 rounded-[10px] text-sm font-semibold text-white shrink-0"
          >
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default Services;

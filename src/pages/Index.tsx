import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, CheckCircle2 } from "lucide-react";
import { DottedGlobe } from "@/components/ui/dotted-globe";
import TeamGrid from "@/components/TeamGrid";
import { Reveal } from "@/components/ui/reveal";
import {
  completedProjects,
  achievements,
  capitalBridge,
  pilotSteps,
  investorSnapshot,
  investorFaqs,
} from "@/data/evogrowData";

const divisions = [
  {
    title: "App Development",
    tag: "Active · Software",
    desc: "Native and cross-platform mobile apps engineered for speed and scale.",
    img: "/divisions/app-dev.png",
    active: true,
    href: "/services/app-development",
  },
  {
    title: "Website Development",
    tag: "Active · Software",
    desc: "High-converting web platforms, SaaS dashboards, and digital flagships.",
    img: "/divisions/web-dev.png",
    active: true,
    href: "/services/website-development",
  },
  {
    title: "ERP Systems",
    tag: "Active · Software",
    desc: "Custom resource planning uniting operations, finance, and workflows.",
    img: "/divisions/erp.png",
    active: true,
    href: "/services/erp-systems",
  },
  {
    title: "Media Production",
    tag: "Active · Content",
    desc: "Commercial production and content development by our media team.",
    img: "/divisions/media.png",
    active: true,
    href: "/services/media-production",
  },
  {
    title: "Motherboards & Semiconductors",
    tag: "Future R&D",
    desc: "Phase 2 deep-tech roadmap in custom system boards and silicon engineering.",
    img: "/divisions/hardware.png",
    active: false,
    href: "/services#hardware-roadmap",
  },
];

const Index = () => {
  return (
    <div className="bg-white text-[#1e293b] overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-14 sm:py-16 lg:py-0 lg:min-h-[calc(100vh-4rem)] flex items-center">
        <div className="max-w-[1380px] w-full mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <Reveal immediate y={14} className="lg:col-span-6 relative z-10 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] px-3.5 py-1 text-xs font-semibold text-[#15803d]">
              <span className="w-2 h-2 rounded-full bg-[#16a34a]" />
              One Ecosystem · Software, Media &amp; Future Silicon
            </span>

            <h1 className="font-bold text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.06] tracking-[-0.03em] text-[#0f172a] [text-wrap:balance]">
              Engineering Software &amp; Media.{" "}
              <span className="text-[#16a34a]">Building Silicon</span> Tomorrow.
            </h1>

            <p className="text-[16px] leading-[1.65] text-[#526071] max-w-lg">
              Delivering enterprise ERP systems, websites, apps, and media
              production today — while advancing our R&amp;D roadmap in
              motherboards and semiconductors.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact?intent=pilot"
                className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors shadow-[0_8px_24px_rgba(22,163,74,0.24)]"
              >
                Contact for Pilot
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center h-11 px-7 rounded-full border border-[#cbd5e1] bg-white hover:bg-[#f8fafc] text-[#0f172a] text-sm font-semibold transition-colors"
              >
                Explore Drishti
              </Link>
            </div>
          </Reveal>

          {/* 3D Interactive Dotted Globe */}
          <div className="lg:col-span-6 relative h-[320px] sm:h-[440px] lg:h-[540px] w-full">
            <DottedGlobe />
          </div>
        </div>
      </section>

      {/* Achievements & Milestones */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#f0fdf4]/60 to-white border-t border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                <Award size={14} /> Achievements &amp; Traction
              </span>
              <h2 className="font-bold text-[30px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] [text-wrap:balance]">
                Proven delivery across software and media.
              </h2>
            </div>
            <p className="text-[15px] text-[#526071] max-w-md leading-relaxed">
              Every milestone builds commercial momentum for our Phase 2
              hardware roadmap in motherboards and semiconductors.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {achievements.map((item, idx) => (
              <Reveal
                key={item.label}
                delay={idx * 0.06}
                className="h-full rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:border-[#86efac] hover:shadow-[0_6px_20px_rgba(15,23,42,0.05)] transition-[border-color,box-shadow] duration-200 flex flex-col justify-between"
              >
                <div>
                  <p className="font-bold text-[26px] sm:text-[28px] xl:text-[32px] leading-none text-[#16a34a] mb-2.5 tabular-nums whitespace-nowrap">
                    {item.metric}
                  </p>
                  <h3 className="font-semibold text-[16px] text-[#0f172a] mb-1.5">
                    {item.label}
                  </h3>
                </div>
                <p className="text-[13px] text-[#526071] leading-relaxed">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions Showcase */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-y border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                Our Divisions
              </p>
              <h2 className="font-bold text-[30px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] [text-wrap:balance]">
                Active execution and future hardware.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] hover:text-[#16a34a] transition-colors"
            >
              Explore All Divisions <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((d, idx) => (
              <Link
                key={d.title}
                to={d.href}
                className={`group relative overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white hover:border-[#86efac] hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow] duration-200 ${
                  idx === 4 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.title}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/35 to-transparent" />

                  <span
                    className={`absolute top-4 left-4 text-[11px] font-semibold px-3 py-1 rounded-full ${
                      d.active
                        ? "bg-[#16a34a] text-white"
                        : "bg-white/95 text-[#0f172a]"
                    }`}
                  >
                    {d.tag}
                  </span>

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-[22px] leading-snug text-white mb-1">
                        {d.title}
                      </h3>
                      <p className="text-[13px] text-white/85 line-clamp-2">
                        {d.desc}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center shrink-0 group-hover:bg-[#16a34a] transition-colors">
                      <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project: Drishti */}
      <section className="py-16 md:py-24 bg-white border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                Featured Project
              </p>
              <h2 className="font-bold text-[30px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] [text-wrap:balance]">
                Drishti — Clinical AI Screening App.
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] hover:text-[#16a34a] transition-colors"
            >
              View Project Details <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5 sm:p-8">
            {completedProjects.map((project) => (
              <div key={project.id} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white aspect-[16/10] lg:aspect-auto lg:h-[360px]">
                  <img
                    src={project.img}
                    alt={project.title}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d]">
                      {project.stack}
                    </span>
                    <span className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-[#0f172a] text-white">
                      {project.stage}
                    </span>
                  </div>
                  <h3 className="font-bold text-[26px] sm:text-[32px] leading-tight text-[#0f172a]">
                    {project.title}
                  </h3>
                  <p className="text-[15px] text-[#526071] leading-relaxed">
                    {project.summary}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] text-[#334155]"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#16a34a] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      to="/contact?intent=pilot"
                      className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors"
                    >
                      Contact for Pilot <ArrowUpRight size={15} />
                    </Link>
                    <Link
                      to="/contact?intent=investor"
                      className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[#cbd5e1] bg-white hover:bg-[#f8fafc] text-[#0f172a] text-sm font-semibold transition-colors"
                    >
                      Request Investor Brief
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Stage Capital & Tech Bridge */}
      <section className="py-16 md:py-24 bg-white border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                Strategic Thesis
              </p>
              <h2 className="font-bold text-[30px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] [text-wrap:balance]">
                How software &amp; media fund future silicon.
              </h2>
            </div>
            <Link
              to="/contact?intent=investor"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] hover:text-[#16a34a] transition-colors shrink-0"
            >
              Request Investor Brief <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:block absolute top-[45px] left-[12%] right-[12%] h-[1.5px] bg-gradient-to-r from-[#16a34a]/20 via-[#16a34a]/50 to-[#16a34a]/20 origin-left pointer-events-none"
            />
            {capitalBridge.map((stage, idx) => (
              <Reveal
                key={stage.step}
                delay={idx * 0.08}
                className="h-full relative z-10 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-7 flex flex-col justify-between hover:border-[#86efac] hover:bg-white hover:shadow-[0_6px_20px_rgba(15,23,42,0.04)] transition-[border-color,background-color,box-shadow] duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] text-xs font-bold text-[#16a34a]">
                      {stage.step}
                    </span>
                    <span className="text-[11px] font-semibold text-[#526071]">
                      {stage.tag}
                    </span>
                  </div>
                  <h3 className="font-bold text-[19px] text-[#0f172a] mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-[14px] text-[#526071] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pilot Engagement */}
      <section className="py-16 md:py-24 bg-[#f0fdf4]/60 border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                Pilot Program
              </p>
              <h2 className="font-bold text-[30px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] [text-wrap:balance]">
                Validate a working pilot in two weeks.
              </h2>
            </div>
            <Link
              to="/contact?intent=pilot"
              className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors shrink-0"
            >
              Contact for Pilot <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#bbf7d0] bg-white divide-y md:divide-y-0 md:divide-x divide-[#e2e8f0] grid grid-cols-1 md:grid-cols-3">
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#16a34a] via-[#4ade80] to-[#16a34a] origin-left pointer-events-none"
            />
            {pilotSteps.map((p) => (
              <div key={p.step} className="p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-[#16a34a] tracking-wider uppercase block mb-3">
                    Step {p.step}
                  </span>
                  <h3 className="font-bold text-[19px] text-[#0f172a] mb-2">
                    {p.title}
                  </h3>
                  <p className="text-[14px] text-[#526071] leading-relaxed">
                    {p.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Snapshot & Investor FAQ */}
      <section className="py-16 md:py-24 bg-white border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-7 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                Investor Snapshot
              </p>
              <h2 className="font-bold text-[28px] leading-[1.15] text-[#0f172a]">
                Company overview &amp; thesis.
              </h2>
            </div>

            <dl className="space-y-4">
              {investorSnapshot.map((row) => (
                <div
                  key={row.label}
                  className="border-b border-[#e2e8f0] pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-xs font-semibold text-[#64748b]">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-semibold text-[#0f172a] mt-0.5">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              to="/contact?intent=investor"
              className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#0f172a] hover:bg-[#16a34a] text-white text-sm font-semibold transition-colors"
            >
              Request Pitch Deck &amp; Brief <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a]">
              Investor FAQ
            </p>
            <h2 className="font-bold text-[30px] sm:text-[38px] leading-[1.1] text-[#0f172a] mb-4">
              Key questions answered.
            </h2>

            <div className="space-y-4">
              {investorFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#e2e8f0] bg-white p-6"
                >
                  <h3 className="font-bold text-[16px] text-[#0f172a] mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-[14px] text-[#526071] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Visual Strip */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                Leadership &amp; Team
              </p>
              <h2 className="font-bold text-[30px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] [text-wrap:balance]">
                Built by builders.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] hover:text-[#16a34a] transition-colors"
            >
              About EvoGrow <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <TeamGrid />
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Index;

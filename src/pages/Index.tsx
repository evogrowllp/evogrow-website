import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Star, Award } from "lucide-react";
import { DottedGlobe } from "@/components/ui/dotted-globe";
import {
  completedProjects,
  achievements,
  testimonials,
  type ProjectCategory,
} from "@/data/evogrowData";

const divisions = [
  {
    title: "App Development",
    tag: "Active · Software",
    desc: "Native and cross-platform mobile apps engineered for speed and scale.",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&h=650&fit=crop",
    active: true,
    href: "/services#software",
  },
  {
    title: "Website Development",
    tag: "Active · Software",
    desc: "High-converting web platforms, SaaS dashboards, and digital flagships.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=650&fit=crop",
    active: true,
    href: "/services#web-development",
  },
  {
    title: "ERP Systems",
    tag: "Active · Software",
    desc: "Custom resource planning uniting operations, finance, and workflows.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=650&fit=crop",
    active: true,
    href: "/services#erp-systems",
  },
  {
    title: "Media Production",
    tag: "Active · Content",
    desc: "Commercial production and content development by our media team.",
    img: "https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?w=900&h=650&fit=crop",
    active: true,
    href: "/services#media",
  },
  {
    title: "Motherboards & Semiconductors",
    tag: "Future R&D",
    desc: "Phase 2 deep-tech roadmap in custom system boards and silicon engineering.",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=650&fit=crop",
    active: false,
    href: "/services#hardware-roadmap",
  },
];

const leadership = [
  {
    name: "Maha Akshay",
    role: "Founder",
    img: "/team-member-1.jpg",
    link: "/team/maha-akshay",
  },
  {
    name: "Daiwik",
    role: "Media Production Team",
    img: "/daiwik.jpg",
    link: "/team/daiwik",
  },
];

type FilterTab = "All" | ProjectCategory;
const filterTabs: FilterTab[] = ["All", "ERP Systems", "Websites", "Apps"];

const Index = () => {
  const [projectFilter, setProjectFilter] = useState<FilterTab>("All");

  const visibleProjects =
    projectFilter === "All"
      ? completedProjects
      : completedProjects.filter((p) => p.category === projectFilter);

  return (
    <div className="bg-white text-[#1e293b] overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center py-12 md:py-16">
        <div className="max-w-[1380px] w-full mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 relative z-10 space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] px-3.5 py-1 text-xs font-semibold text-[#15803d]">
              <span className="w-2 h-2 rounded-full bg-[#16a34a]" />
              One Ecosystem · Software, Media &amp; Future Silicon
            </span>

            <h1 className="font-bold text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.06] tracking-[-0.03em] text-[#0f172a]">
              Engineering Software &amp; Media.{" "}
              <span className="text-[#16a34a]">Building Silicon</span> Tomorrow.
            </h1>

            <p className="text-[16px] leading-[1.65] text-[#526071] max-w-md">
              Delivering enterprise ERP systems, websites, apps, and media
              production today — while advancing our R&amp;D roadmap in
              motherboards and semiconductors.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors shadow-[0_8px_24px_rgba(22,163,74,0.24)]"
              >
                Partner With Us
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center h-11 px-7 rounded-full border border-[#cbd5e1] bg-white hover:bg-[#f8fafc] text-[#0f172a] text-sm font-semibold transition-colors"
              >
                View 10+ Projects
              </Link>
            </div>
          </motion.div>

          {/* 3D Interactive Dotted Globe */}
          <div className="lg:col-span-7 relative h-[360px] sm:h-[480px] lg:h-[580px] lg:-mr-20">
            <DottedGlobe />
          </div>
        </div>
      </section>

      {/* Achievements & Milestones */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#f0fdf4]/60 to-white border-t border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                <Award size={14} /> Achievements &amp; Traction
              </span>
              <h2 className="font-bold text-[34px] sm:text-[44px] leading-[1.1] text-[#0f172a]">
                Proven delivery across software and media.
              </h2>
            </div>
            <p className="text-[15px] text-[#526071] max-w-md leading-relaxed">
              Every milestone builds commercial momentum for our Phase 2
              hardware roadmap in motherboards and semiconductors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {achievements.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
              >
                <p className="font-bold text-[38px] leading-none text-[#16a34a] mb-2">
                  {item.metric}
                </p>
                <h3 className="font-semibold text-[16px] text-[#0f172a] mb-1.5">
                  {item.label}
                </h3>
                <p className="text-[13px] text-[#526071] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions Showcase */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-y border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                Our Divisions
              </p>
              <h2 className="font-bold text-[34px] sm:text-[44px] leading-[1.1] text-[#0f172a]">
                Active execution and future hardware.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] hover:text-[#16a34a] transition-colors"
            >
              Explore All Divisions <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((d, idx) => (
              <Link
                key={d.title}
                to={d.href}
                className={`group relative overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)] transition-all duration-300 ${
                  idx === 4 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Completed Projects (10 Projects: 4 ERP, 3 Websites, 3 Apps) */}
      <section className="py-16 md:py-24 bg-white border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                Completed Projects
              </p>
              <h2 className="font-bold text-[34px] sm:text-[44px] leading-[1.1] text-[#0f172a]">
                10 systems shipped across ERP, web &amp; mobile.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => {
                const count =
                  tab === "All"
                    ? completedProjects.length
                    : completedProjects.filter((p) => p.category === tab).length;
                const active = projectFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setProjectFilter(tab)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                      active
                        ? "bg-[#16a34a] text-white border-[#16a34a]"
                        : "bg-white text-[#526071] border-[#e2e8f0] hover:border-[#cbd5e1] hover:text-[#0f172a]"
                    }`}
                  >
                    {tab} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <div
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all"
              >
                <div className="relative h-48 overflow-hidden bg-[#f1f5f9]">
                  <img
                    src={project.img}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-white/95 text-[#0f172a] shadow-sm">
                    {project.category}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold text-[#16a34a] mb-1">
                    {project.stack}
                  </p>
                  <h3 className="font-bold text-[17px] text-[#0f172a] mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-[13px] text-[#526071] leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
              Testimonials
            </p>
            <h2 className="font-bold text-[34px] sm:text-[44px] leading-[1.1] text-[#0f172a]">
              Trusted by growing enterprises and founders.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-[#e2e8f0] bg-white p-7 flex flex-col justify-between shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className="fill-[#16a34a] text-[#16a34a]"
                      />
                    ))}
                  </div>
                  <p className="text-[14px] text-[#334155] leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-[#f1f5f9]">
                  <p className="font-semibold text-[14px] text-[#0f172a]">
                    {t.name}
                  </p>
                  <p className="text-[12px] text-[#64748b]">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Visual Strip */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                Leadership &amp; Team
              </p>
              <h2 className="font-bold text-[34px] sm:text-[44px] leading-[1.1] text-[#0f172a]">
                Built by builders.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] hover:text-[#16a34a] transition-colors"
            >
              About EvoGrow <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
            {leadership.map((person) => (
              <Link
                key={person.name}
                to={person.link}
                className="group relative overflow-hidden rounded-2xl border border-[#e2e8f0] aspect-[4/3] bg-[#f1f5f9]"
              >
                <img
                  src={person.img}
                  alt={person.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[75%_25%] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <h3 className="font-bold text-[22px] leading-snug text-white">
                      {person.name}
                    </h3>
                    <p className="text-xs font-medium text-[#86efac] mt-0.5">
                      {person.role}
                    </p>
                  </div>
                  <ArrowUpRight size={18} className="text-white/80 group-hover:text-white" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DottedGlobe } from "@/components/ui/dotted-globe";

const divisions = [
  {
    title: "APP DEVELOPMENT",
    tag: "ACTIVE · SOFTWARE",
    desc: "Native and cross-platform mobile apps engineered for speed and scale.",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&h=650&fit=crop",
    active: true,
    href: "/services#software",
  },
  {
    title: "WEBSITE DEVELOPMENT",
    tag: "ACTIVE · SOFTWARE",
    desc: "High-converting web platforms, SaaS dashboards, and modern digital flagships.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=650&fit=crop",
    active: true,
    href: "/services#web-development",
  },
  {
    title: "ERP SYSTEMS",
    tag: "ACTIVE · SOFTWARE",
    desc: "Custom resource planning uniting operations, finance, and workflows.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=650&fit=crop",
    active: true,
    href: "/services#erp-systems",
  },
  {
    title: "MEDIA PRODUCTION",
    tag: "ACTIVE · CONTENT",
    desc: "Commercial production and content development that command attention.",
    img: "https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?w=900&h=650&fit=crop",
    active: true,
    href: "/services#media",
  },
  {
    title: "MOTHERBOARDS & SEMICONDUCTORS",
    tag: "FUTURE R&D",
    desc: "Phase 2 deep-tech roadmap in custom system boards and silicon engineering.",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=650&fit=crop",
    active: false,
    href: "/services#hardware-roadmap",
  },
];

const stats = [
  { value: "03", label: "CORE PILLARS" },
  { value: "NOW", label: "SOFTWARE & MEDIA" },
  { value: "NEXT", label: "SILICON & BOARDS" },
];

const leadership = [
  {
    name: "MAHA AKSHAY",
    role: "Founder",
    img: "/team-member-1.jpg",
    link: "/team/maha-akshay",
  },
  {
    name: "DAIWIK",
    role: "Media Production Team",
    img: "/daiwik.jpg",
    link: "/team/daiwik",
  },
];

const Index = () => {
  return (
    <div className="bg-white text-[#111317] overflow-x-hidden">
      {/* Hero Section — KV Freight style */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center py-12 md:py-16">
        <div className="max-w-[1380px] w-full mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative z-10 space-y-6"
          >
            <p className="font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#16a34a]">
              ONE ECOSYSTEM
            </p>

            <h1 className="font-condensed font-extrabold uppercase text-[64px] sm:text-[82px] lg:text-[96px] leading-[0.88] tracking-[-0.02em] text-[#111317]">
              SOFTWARE.
              <br />
              MEDIA.
              <br />
              SILICON.
            </h1>

            <p className="text-[16px] leading-[1.6] text-[#5d6270] max-w-md">
              Apps, websites, ERP systems and media production today — scaling
              toward motherboards and semiconductors.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] transition-colors shadow-[0_8px_24px_rgba(22,163,74,0.28)]"
              >
                PARTNER WITH US
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center h-11 px-7 rounded-full border border-[#16a34a]/40 bg-white hover:bg-[#f0fdf4] text-[#16a34a] font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] transition-colors"
              >
                OUR DIVISIONS
              </Link>
            </div>
          </motion.div>

          {/* 3D Interactive Dotted Globe */}
          <div className="lg:col-span-7 relative h-[380px] sm:h-[500px] lg:h-[620px] lg:-mr-24">
            <DottedGlobe />
          </div>
        </div>
      </section>

      {/* Horizon Glow Statement + Stat Row */}
      <section className="relative py-20 md:py-28 bg-gradient-to-b from-white via-[#f0fdf4]/70 to-white border-t border-[#eceef2]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#16a34a] mb-3">
                EVOGROW
              </p>
              <h2 className="font-condensed font-extrabold uppercase text-[44px] sm:text-[58px] lg:text-[68px] leading-[0.92] text-[#111317]">
                WE BUILD THE SOFTWARE.
                <br />
                WE OWN THE OUTCOME.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] text-[#5d6270] leading-relaxed">
                Execution today in apps, web platforms, ERP systems and media
                production. R&amp;D tomorrow in motherboards and semiconductors.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14 pt-10 border-t border-[#e5e7eb]">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-condensed font-extrabold text-[48px] sm:text-[56px] leading-none text-[#111317]">
                  {s.value}
                </p>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#16a34a] mt-2">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Divisions Grid (Photo-first, 1 line per card) */}
      <section className="py-20 md:py-24 bg-[#f8faf9] border-y border-[#eceef2]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#16a34a] mb-2">
                WHAT WE BUILD
              </p>
              <h2 className="font-condensed font-extrabold uppercase text-[42px] sm:text-[54px] leading-[0.94] text-[#111317]">
                EVERY LAYER. UNDER ONE GROUP.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#111317] hover:text-[#16a34a] transition-colors"
            >
              ALL DIVISIONS <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((d, idx) => (
              <Link
                key={d.title}
                to={d.href}
                className={`group relative overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white hover:shadow-[0_16px_40px_rgba(17,19,23,0.08)] transition-all duration-300 ${
                  idx === 4 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/90 via-[#0b0f17]/35 to-transparent" />

                  <span
                    className={`absolute top-4 left-4 font-mono-tech text-[10px] font-medium uppercase tracking-[0.12em] px-3 py-1 rounded-full ${
                      d.active
                        ? "bg-[#16a34a] text-white"
                        : "bg-white/90 text-[#111317]"
                    }`}
                  >
                    {d.tag}
                  </span>

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-condensed font-extrabold uppercase text-[28px] leading-none text-white mb-1.5">
                        {d.title}
                      </h3>
                      <p className="text-[13px] text-white/80 line-clamp-2">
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

      {/* Leadership Visual Strip */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#16a34a] mb-2">
                THE TEAM
              </p>
              <h2 className="font-condensed font-extrabold uppercase text-[42px] sm:text-[52px] leading-[0.94] text-[#111317]">
                BUILT BY BUILDERS.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#111317] hover:text-[#16a34a] transition-colors"
            >
              ABOUT EVOGROW <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
            {leadership.map((person) => (
              <Link
                key={person.name}
                to={person.link}
                className="group relative overflow-hidden rounded-2xl border border-[#e5e7eb] aspect-[4/3] bg-[#f3f4f6]"
              >
                <img
                  src={person.img}
                  alt={person.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[75%_25%] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <h3 className="font-condensed font-extrabold uppercase text-[26px] leading-none text-white">
                      {person.name}
                    </h3>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#86efac] mt-1">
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

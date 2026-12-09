import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const activeDivisions = [
  {
    id: "software",
    href: "/services/app-development",
    badge: "Active · Software",
    title: "App Development",
    desc: "Native and cross-platform iOS & Android apps engineered for speed.",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&h=600&fit=crop",
    tags: ["iOS & Android", "Cross-Platform", "Cloud APIs"],
  },
  {
    id: "web-development",
    href: "/services/website-development",
    badge: "Active · Software",
    title: "Website Development",
    desc: "High-converting corporate sites, SaaS portals, and modern web apps.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=600&fit=crop",
    tags: ["SaaS Portals", "E-Commerce", "Performance"],
  },
  {
    id: "erp-systems",
    href: "/services/erp-systems",
    badge: "Active · Software",
    title: "ERP Systems",
    desc: "Unified enterprise resource planning for operations, finance, and teams.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=600&fit=crop",
    tags: ["Workflows", "RBAC", "Live Analytics"],
  },
  {
    id: "media",
    href: "/services/media-production",
    badge: "Active · Media",
    title: "Media Production",
    desc: "Commercial video production and content development by our media team.",
    img: "https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?w=900&h=600&fit=crop",
    tags: ["Video Production", "Content Dev", "Brand Film"],
  },
];

const futureHardware = [
  {
    badge: "Future R&D",
    title: "Motherboards",
    desc: "Custom multi-layer system boards engineered for high-efficiency compute.",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=600&fit=crop",
  },
  {
    badge: "Future R&D",
    title: "Semiconductors",
    desc: "Phase 2 silicon architecture research for next-generation workloads.",
    img: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=900&h=600&fit=crop",
  },
];

const Services = () => (
  <div className="bg-white text-[#1e293b]">
    <section className="py-16 md:py-24 border-b border-[#e2e8f0]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-3">
          Divisions &amp; Roadmap
        </p>
        <h1 className="font-bold text-[40px] sm:text-[56px] leading-[1.08] tracking-[-0.03em] text-[#0f172a] mb-4">
          Software &amp; media today.
          <br />
          Hardware tomorrow.
        </h1>
        <p className="text-[#526071] text-[16px] max-w-xl">
          Active commercial execution in software and media production, backed by
          our Phase 2 R&amp;D roadmap in motherboards and semiconductors.
        </p>
      </div>
    </section>

    <section className="py-16 md:py-20 border-b border-[#e2e8f0]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-6">
          Phase 01 · Active Focus
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeDivisions.map((s) => (
            <Link
              id={s.id}
              key={s.title}
              to={s.href}
              className="group block overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white scroll-mt-24 hover:shadow-[0_14px_34px_rgba(15,23,42,0.07)] transition-all"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/85 via-[#0f172a]/25 to-transparent" />
                <span className="absolute top-4 left-4 text-[11px] font-semibold px-3 py-1 rounded-full bg-[#16a34a] text-white">
                  {s.badge}
                </span>
                <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center group-hover:bg-[#16a34a] transition-colors">
                  <ArrowUpRight size={16} />
                </span>
                <h2 className="absolute bottom-4 left-5 font-bold text-[24px] leading-snug text-white">
                  {s.title}
                </h2>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#526071]">{s.desc}</p>
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#f1f5f9] text-[#0f172a]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section id="hardware-roadmap" className="py-16 md:py-20 bg-[#f8fafc] scroll-mt-24">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0f766e] mb-2">
              Phase 02 · Future R&amp;D
            </p>
            <h2 className="font-bold text-[34px] sm:text-[44px] leading-[1.1] text-[#0f172a]">
              Motherboards &amp; Semiconductors
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 h-10 px-6 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-semibold transition-colors shrink-0"
          >
            Investor Inquiry <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {futureHardware.map((h) => (
            <div
              key={h.title}
              className="group relative overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white h-72"
            >
              <img
                src={h.img}
                alt={h.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/35 to-transparent" />
              <span className="absolute top-4 left-4 text-[11px] font-semibold px-3 py-1 rounded-full bg-white/95 text-[#0f172a]">
                {h.badge}
              </span>
              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="font-bold text-[24px] leading-snug text-white mb-1">
                  {h.title}
                </h3>
                <p className="text-sm text-white/85">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Services;

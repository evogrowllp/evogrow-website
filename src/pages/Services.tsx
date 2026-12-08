import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const activeDivisions = [
  {
    id: "software",
    badge: "ACTIVE · SOFTWARE",
    title: "APP DEVELOPMENT",
    desc: "Native and cross-platform iOS & Android apps engineered for speed.",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&h=600&fit=crop",
    tags: ["iOS & Android", "Cross-Platform", "Cloud APIs"],
  },
  {
    id: "web-development",
    badge: "ACTIVE · SOFTWARE",
    title: "WEBSITE DEVELOPMENT",
    desc: "High-converting corporate sites, SaaS portals, and modern web apps.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=600&fit=crop",
    tags: ["SaaS Portals", "E-Commerce", "Performance"],
  },
  {
    id: "erp-systems",
    badge: "ACTIVE · SOFTWARE",
    title: "ERP SYSTEMS",
    desc: "Unified enterprise resource planning for operations, finance, and teams.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=600&fit=crop",
    tags: ["Workflows", "RBAC", "Live Analytics"],
  },
  {
    id: "media",
    badge: "ACTIVE · MEDIA",
    title: "MEDIA PRODUCTION",
    desc: "Commercial video production and content development by our media team.",
    img: "https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?w=900&h=600&fit=crop",
    tags: ["Video Production", "Content Dev", "Brand Film"],
  },
];

const futureHardware = [
  {
    badge: "FUTURE R&D",
    title: "MOTHERBOARDS",
    desc: "Custom multi-layer system boards engineered for high-efficiency compute.",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=600&fit=crop",
  },
  {
    badge: "FUTURE R&D",
    title: "SEMICONDUCTORS",
    desc: "Phase 2 silicon architecture research for next-generation workloads.",
    img: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=900&h=600&fit=crop",
  },
];

const Services = () => (
  <div className="bg-white text-[#111317]">
    <section className="py-16 md:py-24 border-b border-[#eceef2]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#16a34a] mb-3">
          DIVISIONS &amp; ROADMAP
        </p>
        <h1 className="font-condensed font-extrabold uppercase text-[56px] sm:text-[74px] leading-[0.88] text-[#111317] mb-5">
          SOFTWARE &amp; MEDIA TODAY.
          <br />
          HARDWARE TOMORROW.
        </h1>
        <p className="text-[#5d6270] text-[16px] max-w-xl">
          Active commercial execution in software and media production, backed by
          our Phase 2 R&amp;D roadmap in motherboards and semiconductors.
        </p>
      </div>
    </section>

    <section className="py-16 md:py-20 border-b border-[#eceef2]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#16a34a] mb-6">
          PHASE 01 · ACTIVE FOCUS
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeDivisions.map((s) => (
            <div
              id={s.id}
              key={s.title}
              className="group overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white scroll-mt-24 hover:shadow-[0_16px_36px_rgba(17,19,23,0.07)] transition-all"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/85 via-[#0b0f17]/25 to-transparent" />
                <span className="absolute top-4 left-4 font-mono-tech text-[10px] uppercase tracking-[0.12em] px-3 py-1 rounded-full bg-[#16a34a] text-white">
                  {s.badge}
                </span>
                <h2 className="absolute bottom-4 left-5 font-condensed font-extrabold uppercase text-[32px] leading-none text-white">
                  {s.title}
                </h2>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#5d6270]">{s.desc}</p>
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono-tech text-[10px] uppercase px-2.5 py-1 rounded-full bg-[#f3f4f6] text-[#111317]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="hardware-roadmap" className="py-16 md:py-20 bg-[#f8faf9] scroll-mt-24">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#0f766e] mb-2">
              PHASE 02 · FUTURE R&amp;D
            </p>
            <h2 className="font-condensed font-extrabold uppercase text-[42px] sm:text-[52px] leading-[0.92] text-[#111317]">
              MOTHERBOARDS &amp; SEMICONDUCTORS
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 h-10 px-6 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors shrink-0"
          >
            INVESTOR INQUIRY <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {futureHardware.map((h) => (
            <div
              key={h.title}
              className="group relative overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white h-72"
            >
              <img
                src={h.img}
                alt={h.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/90 via-[#0b0f17]/35 to-transparent" />
              <span className="absolute top-4 left-4 font-mono-tech text-[10px] uppercase tracking-[0.12em] px-3 py-1 rounded-full bg-white/90 text-[#111317]">
                {h.badge}
              </span>
              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="font-condensed font-extrabold uppercase text-[32px] leading-none text-white mb-1.5">
                  {h.title}
                </h3>
                <p className="text-sm text-white/80">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Services;

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const team = [
  { name: "MAHA AKSHAY", role: "Founder", img: "/team-member-1.jpg", link: "/team/maha-akshay" },
  { name: "DAIWIK", role: "Media Production Team", img: "/daiwik.jpg", link: "/team/daiwik" },
];

const pillars = [
  { num: "01", title: "SOFTWARE", desc: "Mobile apps, websites, and custom ERP systems." },
  { num: "02", title: "MEDIA", desc: "Commercial production and content development." },
  { num: "03", title: "HARDWARE R&D", desc: "Future motherboards and semiconductors." },
];

const About = () => (
  <div className="bg-white text-[#111317]">
    <section className="py-16 md:py-24 border-b border-[#eceef2]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#16a34a] mb-3">
          ABOUT EVOGROW
        </p>
        <h1 className="font-condensed font-extrabold uppercase text-[56px] sm:text-[74px] leading-[0.88] text-[#111317] mb-5">
          SOFTWARE &amp; MEDIA TODAY.
          <br />
          SILICON TOMORROW.
        </h1>
        <p className="text-[#5d6270] text-[16px] max-w-xl">
          A technology startup executing in software engineering and media
          production today, with a long-term hardware roadmap in motherboards and
          semiconductors.
        </p>
      </div>
    </section>

    {/* 3 Pillars */}
    <section className="py-16 border-b border-[#eceef2] bg-[#f8faf9]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((p) => (
          <div key={p.num} className="bg-white border border-[#e5e7eb] rounded-2xl p-8">
            <span className="font-mono-tech text-xs text-[#16a34a] font-semibold block mb-3">
              {p.num}
            </span>
            <h2 className="font-condensed font-extrabold uppercase text-[32px] leading-none text-[#111317] mb-2">
              {p.title}
            </h2>
            <p className="text-sm text-[#5d6270]">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Team */}
    <section className="py-16 md:py-24">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#16a34a] mb-2">
              PEOPLE
            </p>
            <h2 className="font-condensed font-extrabold uppercase text-[44px] sm:text-[54px] leading-[0.92] text-[#111317]">
              OUR TEAM
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 h-10 px-6 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors shrink-0"
          >
            CONNECT <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
          {team.map((member) => (
            <Link
              key={member.name}
              to={member.link}
              className="group relative overflow-hidden rounded-2xl border border-[#e5e7eb] aspect-[4/3] bg-[#f3f4f6]"
            >
              <img
                src={member.img}
                alt={`Portrait of ${member.name}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[75%_25%] transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <h3 className="font-condensed font-extrabold uppercase text-[28px] leading-none text-white">
                    {member.name}
                  </h3>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#86efac] mt-1">
                    {member.role}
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

export default About;

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const team = [
  { name: "Maha Akshay", role: "Founder", img: "/team-member-1.jpg", link: "/team/maha-akshay" },
  { name: "Daiwik", role: "Media Production Team", img: "/daiwik.jpg", link: "/team/daiwik" },
];

const pillars = [
  { num: "01", title: "Software", desc: "Mobile apps, websites, and custom ERP systems." },
  { num: "02", title: "Media", desc: "Commercial production and content development." },
  { num: "03", title: "Hardware R&D", desc: "Future motherboards and semiconductors." },
];

const About = () => (
  <div className="bg-white text-[#1e293b]">
    <section className="py-16 md:py-24 border-b border-[#e2e8f0]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-3">
          About EvoGrow
        </p>
        <h1 className="font-bold text-[40px] sm:text-[56px] leading-[1.08] tracking-[-0.03em] text-[#0f172a] mb-4">
          Software &amp; media today.
          <br />
          Silicon tomorrow.
        </h1>
        <p className="text-[#526071] text-[16px] max-w-xl">
          A technology startup executing in software engineering and media
          production today, with a long-term hardware roadmap in motherboards and
          semiconductors.
        </p>
      </div>
    </section>

    <section className="py-16 border-b border-[#e2e8f0] bg-[#f8fafc]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((p) => (
          <div key={p.num} className="bg-white border border-[#e2e8f0] rounded-2xl p-8">
            <span className="text-xs text-[#16a34a] font-semibold block mb-2">
              {p.num}
            </span>
            <h2 className="font-bold text-[24px] leading-snug text-[#0f172a] mb-2">
              {p.title}
            </h2>
            <p className="text-sm text-[#526071]">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="py-16 md:py-24">
      <div className="max-w-[1380px] mx-auto px-6 md:px-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
              People
            </p>
            <h2 className="font-bold text-[34px] sm:text-[44px] leading-[1.1] text-[#0f172a]">
              Our team
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 h-10 px-6 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-semibold transition-colors shrink-0"
          >
            Connect <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
          {team.map((member) => (
            <Link
              key={member.name}
              to={member.link}
              className="group relative overflow-hidden rounded-2xl border border-[#e2e8f0] aspect-[4/3] bg-[#f1f5f9]"
            >
              <img
                src={member.img}
                alt={`Portrait of ${member.name}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[75%_25%] transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <h3 className="font-bold text-[22px] leading-snug text-white">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#86efac] mt-0.5">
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

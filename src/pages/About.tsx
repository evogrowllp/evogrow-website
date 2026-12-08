import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Zap } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Engineering Precision",
    desc: "From enterprise ERP architectures to future silicon layouts, every system is built for reliability and scale.",
  },
  {
    icon: Eye,
    title: "Long-Term Vision",
    desc: "We execute commercially in software and media today while investing in foundational hardware R&D for tomorrow.",
  },
  {
    icon: Zap,
    title: "Integrated Impact",
    desc: "Software, media production, and hardware under one roof — giving partners unified execution without silos.",
  },
];

const team = [
  { name: "Maha Akshay", role: "Founder", img: "/team-member-1.jpg", link: "/team/maha-akshay" },
  { name: "Daiwik", role: "Media Production Team", img: "/daiwik.jpg", link: "/team/daiwik" },
];

const About = () => (
  <div className="bg-[#f5f5f2] text-[#121212]">
    <section className="border-b border-[#dcdcda]">
      <div className="gutter-container px-6 md:px-12 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#16a34a] mb-3">
            About EvoGrow
          </p>
          <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.06] tracking-[-0.02em] text-[#121212] mb-6">
            Software &amp; Media Today.{" "}
            <span className="text-[#16a34a] italic">Hardware Tomorrow.</span>
          </h1>
          <p className="text-[#525252] text-[16px] md:text-[17px] leading-relaxed">
            EvoGrow is a next-generation technology startup bridging software
            engineering, media production, and future hardware innovation. Today,
            our active operations focus on building scalable apps, web platforms,
            enterprise ERP systems, and high-impact media content — laying the
            operational and capital foundation for our upcoming R&amp;D in
            motherboards and semiconductors.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Team */}
    <section className="border-b border-[#dcdcda]">
      <div className="gutter-container px-6 md:px-12 py-16 md:py-20">
        <div className="mb-12">
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#737373] mb-2">
            People
          </p>
          <h2 className="font-serif-display text-3xl md:text-5xl text-[#121212]">
            Leadership &amp; Team
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl">
          {team.map((member) => (
            <Link
              key={member.name}
              to={member.link}
              className="group block bg-white border border-[#dcdcda] rounded-2xl p-4 hover:border-[#b5b5b0] transition-colors"
            >
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-square bg-[#f5f5f2]">
                <img
                  src={member.img}
                  alt={`Portrait of ${member.name}`}
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 object-[75%_center]"
                />
              </div>
              <div className="px-2 pb-2">
                <h3 className="font-semibold text-lg text-[#121212] group-hover:text-[#16a34a] transition-colors">
                  {member.name}
                </h3>
                <p className="font-mono-tech text-xs text-[#737373] uppercase tracking-wider mt-1">
                  {member.role}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Thesis & Pillars */}
    <section className="border-b border-[#dcdcda] bg-[#fafaf8]">
      <div className="gutter-container grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#dcdcda]">
        <div className="p-8 md:p-14">
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#16a34a] mb-3">
            Company Thesis
          </p>
          <h2 className="font-serif-display text-3xl md:text-4xl text-[#121212] mb-5">
            How we build enduring value.
          </h2>
          <div className="space-y-4 text-[#525252] leading-relaxed text-[15px]">
            <p>
              EvoGrow was founded by Maha Akshay with a clear conviction: the
              most resilient technology companies own both the digital platforms
              businesses run on and the media engines that scale them.
            </p>
            <p>
              In our current phase, we deliver mission-critical software — mobile
              applications, web platforms, and enterprise ERP systems — alongside
              full-scale media production and content development.
            </p>
            <p>
              As our software and media divisions scale, EvoGrow is building
              toward our Phase 2 hardware roadmap: designing custom motherboards
              and semiconductor architectures for the next era of computing.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-14 flex flex-col justify-center gap-4">
          <div className="bg-white border border-[#dcdcda] rounded-2xl p-7">
            <p className="font-serif-display text-4xl text-[#16a34a]">3 Pillars</p>
            <p className="text-[#525252] text-sm mt-1">
              Software Engineering · Media Production · Hardware R&amp;D
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-[#dcdcda] rounded-2xl p-6">
              <p className="font-serif-display text-3xl text-[#121212]">Phase 1</p>
              <p className="text-[#737373] text-xs mt-1">
                Apps, Web, ERP &amp; Media
              </p>
            </div>
            <div className="bg-white border border-[#dcdcda] rounded-2xl p-6">
              <p className="font-serif-display text-3xl text-[#121212]">Phase 2</p>
              <p className="text-[#737373] text-xs mt-1">
                Motherboards &amp; Silicon
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Principles */}
    <section className="border-b border-[#dcdcda]">
      <div className="gutter-container">
        <div className="px-6 md:px-12 pt-16 pb-10 border-b border-[#dcdcda]">
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#737373] mb-2">
            Principles
          </p>
          <h2 className="font-serif-display text-3xl md:text-5xl text-[#121212]">
            What drives EvoGrow.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#dcdcda]">
          {values.map((v) => (
            <div key={v.title} className="p-8 md:p-12">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#dcdcda] flex items-center justify-center mb-5">
                <v.icon className="text-[#121212]" size={18} />
              </div>
              <h3 className="font-semibold text-lg text-[#121212] mb-2">
                {v.title}
              </h3>
              <p className="text-sm text-[#525252] leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="border-b border-[#dcdcda]">
      <div className="gutter-container px-6 md:px-12 py-16 text-center">
        <h2 className="font-serif-display text-3xl md:text-5xl text-[#121212] mb-6">
          Partner with EvoGrow.
        </h2>
        <Link
          to="/contact"
          className="synnax-btn-primary inline-flex items-center gap-2 h-11 px-6 rounded-[10px] text-sm font-semibold text-white"
        >
          Let&apos;s Talk <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  </div>
);

export default About;

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { completedProjects } from "@/data/evogrowData";
import { companySocialLinks } from "@/data/socials";

const Portfolio = () => {
  return (
    <div className="bg-white text-[#1e293b]">
      <section className="py-16 md:py-24 border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-3">
            Projects
          </p>
          <h1 className="font-bold text-[40px] sm:text-[56px] leading-[1.08] tracking-[-0.03em] text-[#0f172a] mb-4">
            Drishti — Offline Retinal Screening.
          </h1>
          <p className="text-[#526071] text-[16px] max-w-xl">
            Eye screening that works where the internet doesn't — explainable
            diabetic retinopathy triage, engineered for rural clinics on Android,
            Windows and Linux.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="grid grid-cols-1 gap-8">
            {completedProjects.map((project) => (
              <div
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white grid grid-cols-1 lg:grid-cols-12 items-center hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all"
              >
                <div className="lg:col-span-6 relative h-72 lg:h-96 overflow-hidden bg-[#07141F]">
                  <img
                    src={project.img}
                    alt={project.title}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute top-4 right-4 text-[11px] font-semibold px-3 py-1 rounded-full bg-white/95 text-[#0f172a] shadow-sm">
                    {project.category}
                  </span>
                </div>
                <div className="lg:col-span-6 p-8 md:p-10 space-y-4">
                  <p className="text-xs font-semibold text-[#16a34a]">
                    {project.stack}
                  </p>
                  <h2 className="font-bold text-[26px] sm:text-[32px] text-[#0f172a] leading-tight">
                    {project.title}
                  </h2>
                  <p className="text-[15px] text-[#526071] leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/contact?intent=pilot"
                      className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors"
                    >
                      Contact for Pilot <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#e2e8f0] bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-1">
                Media &amp; Updates
              </p>
              <h2 className="font-bold text-[22px] text-[#0f172a]">
                Follow our builds, films, and engineering updates.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              {companySocialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-[#e2e8f0] bg-[#f8fafc] hover:border-[#16a34a] hover:text-[#16a34a] text-xs font-semibold text-[#0f172a] transition-colors"
                >
                  <Icon size={15} />
                  {label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#e2e8f0] bg-white p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-bold text-2xl sm:text-3xl text-[#0f172a] mb-1">
                Interested in running a pilot with our team?
              </h2>
              <p className="text-sm text-[#526071]">
                Scope a two-week working pilot tailored to your workflow or clinic.
              </p>
            </div>
            <Link
              to="/contact?intent=pilot"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors shrink-0"
            >
              Contact for Pilot <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;

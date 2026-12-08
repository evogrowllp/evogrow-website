import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { completedProjects, type ProjectCategory } from "@/data/evogrowData";

type FilterTab = "All" | ProjectCategory;
const tabs: FilterTab[] = ["All", "ERP Systems", "Websites", "Apps"];

const Portfolio = () => {
  const [filter, setFilter] = useState<FilterTab>("All");

  const filtered =
    filter === "All"
      ? completedProjects
      : completedProjects.filter((p) => p.category === filter);

  return (
    <div className="bg-white text-[#1e293b]">
      <section className="py-16 md:py-24 border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-3">
            Completed Projects
          </p>
          <h1 className="font-bold text-[40px] sm:text-[56px] leading-[1.08] tracking-[-0.03em] text-[#0f172a] mb-4">
            10 production systems delivered.
          </h1>
          <p className="text-[#526071] text-[16px] max-w-xl mb-8">
            Explore our completed portfolio across 4 enterprise ERP systems, 3
            websites, and 3 mobile applications.
          </p>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? completedProjects.length
                  : completedProjects.filter((p) => p.category === tab).length;
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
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
      </section>

      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all"
              >
                <div className="relative h-52 overflow-hidden bg-[#f1f5f9]">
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
                <div className="p-6">
                  <p className="text-[11px] font-semibold text-[#16a34a] mb-1">
                    {project.stack}
                  </p>
                  <h2 className="font-bold text-[18px] text-[#0f172a] mb-2">
                    {project.title}
                  </h2>
                  <p className="text-[13px] text-[#526071] leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-[#e2e8f0] bg-white p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-bold text-2xl sm:text-3xl text-[#0f172a] mb-1">
                Have an ERP, web, or app project in mind?
              </h2>
              <p className="text-sm text-[#526071]">
                Talk to our engineering and media production team.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors shrink-0"
            >
              Start a Project <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;

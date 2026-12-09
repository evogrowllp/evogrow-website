import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { completedProjects } from "@/data/evogrowData";
import NotFound from "./NotFound";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? servicesData[slug] : undefined;

  if (!service) {
    return <NotFound />;
  }

  const relatedProjects = service.projectCategory
    ? completedProjects.filter((p) => p.category === service.projectCategory)
    : [];

  return (
    <div className="bg-white text-[#1e293b]">
      {/* Breadcrumb & Hero */}
      <section className="py-14 md:py-20 border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526071] hover:text-[#16a34a] transition-colors mb-8"
          >
            <ArrowLeft size={14} /> Back to All Divisions
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] px-3.5 py-1 text-xs font-semibold text-[#15803d]">
                <span className="w-2 h-2 rounded-full bg-[#16a34a]" />
                {service.badge}
              </span>

              <h1 className="font-bold text-[38px] sm:text-[52px] leading-[1.08] tracking-[-0.03em] text-[#0f172a]">
                {service.title}
              </h1>

              <p className="text-[18px] font-medium text-[#0f172a] leading-snug">
                {service.headline}
              </p>

              <p className="text-[15px] leading-[1.7] text-[#526071]">
                {service.intro}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-[#f1f5f9] text-[#0f172a]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors shadow-[0_8px_24px_rgba(22,163,74,0.22)]"
                >
                  Start a Project <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-[#cbd5e1] bg-white hover:bg-[#f8fafc] text-[#0f172a] text-sm font-semibold transition-colors"
                >
                  View Portfolio
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#e2e8f0] shadow-[0_18px_44px_rgba(15,23,42,0.08)] aspect-[16/10]">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/35 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Do It (Process) */}
      <section className="py-16 md:py-22 bg-[#f8fafc] border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
              {service.processEyebrow}
            </p>
            <h2 className="font-bold text-[32px] sm:text-[42px] leading-[1.1] text-[#0f172a] mb-3">
              {service.processTitle}
            </h2>
            <p className="text-[15px] text-[#526071] leading-relaxed">
              {service.processSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#e2e8f0] bg-white p-6 flex flex-col justify-between shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] text-xs font-bold text-[#16a34a] mb-4">
                    {item.step}
                  </span>
                  <h3 className="font-bold text-[18px] text-[#0f172a] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#526071] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality / ERP Upgrades / Standards */}
      <section className="py-16 md:py-22 bg-white border-b border-[#e2e8f0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                {service.secondaryEyebrow}
              </p>
              <h2 className="font-bold text-[30px] sm:text-[38px] leading-[1.12] text-[#0f172a] mb-3">
                {service.secondaryTitle}
              </h2>
              <p className="text-[15px] text-[#526071] leading-relaxed mb-6">
                {service.secondarySubtitle}
              </p>

              <div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-6">
                <h3 className="font-bold text-sm uppercase tracking-wider text-[#0f172a] mb-4">
                  {service.deliverablesTitle}
                </h3>
                <ul className="space-y-2.5">
                  {service.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 text-sm text-[#334155]"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#16a34a] shrink-0 mt-0.5"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.secondaryItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#e2e8f0] bg-white p-6 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-shadow"
                >
                  <h3 className="font-bold text-[18px] text-[#0f172a] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#526071] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Delivered Projects (when available) */}
      {relatedProjects.length > 0 && (
        <section className="py-16 md:py-20 bg-[#f8fafc] border-b border-[#e2e8f0]">
          <div className="max-w-[1380px] mx-auto px-6 md:px-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-2">
                  Delivered Work
                </p>
                <h2 className="font-bold text-[28px] sm:text-[36px] leading-[1.12] text-[#0f172a]">
                  Recent {service.title} Projects
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] hover:text-[#16a34a] transition-colors"
              >
                View All Projects <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((project) => (
                <div
                  key={project.id}
                  className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.img}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/95 text-[#0f172a]">
                      {project.stack}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-[18px] text-[#0f172a] mb-1.5">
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
      )}

      {/* Bottom CTA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="rounded-3xl bg-[#0f172a] text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4ade80] mb-2">
                {service.title}
              </p>
              <h2 className="font-bold text-[28px] sm:text-[36px] leading-[1.12] mb-2">
                {service.ctaTitle}
              </h2>
              <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                {service.ctaSubtitle}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors shrink-0"
            >
              Talk to Our Team <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;

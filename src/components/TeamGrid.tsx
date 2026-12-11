import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getInitials, teamMembers } from "@/data/team";

const TeamGrid = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {teamMembers.map((member) => (
      <Link
        key={member.slug}
        to={member.link}
        className="group relative overflow-hidden rounded-2xl border border-[#e2e8f0] aspect-[4/3] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#14532d] hover:border-[#86efac] hover:shadow-[0_8px_24px_rgba(15,23,42,0.1)] transition-[border-color,box-shadow] duration-200"
      >
        {member.img ? (
          <img
            src={member.img}
            alt={`Portrait of ${member.name}`}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-[75%_25%]"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center pb-12 relative"
            style={{
              backgroundImage:
                "radial-gradient(rgba(74, 222, 128, 0.16) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          >
            <div className="w-20 h-20 rounded-2xl border border-[#4ade80]/30 bg-white/5 backdrop-blur-sm flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
              <span className="font-bold text-3xl tracking-tight text-[#86efac] select-none">
                {getInitials(member.name)}
              </span>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/95 via-[#0f172a]/35 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
          <div>
            <h3 className="font-bold text-[20px] leading-snug text-white">
              {member.name}
            </h3>
            <p className="text-xs font-medium text-[#86efac] mt-0.5">
              {member.role}
            </p>
            <p className="text-[11px] text-white/80 mt-1 leading-snug">
              {member.trackRecord}
            </p>
          </div>
          <ArrowUpRight size={18} className="text-white/80 group-hover:text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    ))}
  </div>
);

export default TeamGrid;

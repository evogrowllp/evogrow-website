import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getInitials, teamMembers } from "@/data/team";

const TeamGrid = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {teamMembers.map((member) => (
      <Link
        key={member.slug}
        to={member.link}
        className="group relative overflow-hidden rounded-2xl border border-[#e2e8f0] aspect-[4/3] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#14532d]"
      >
        {member.img ? (
          <img
            src={member.img}
            alt={`Portrait of ${member.name}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-[75%_25%] transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center pb-8">
            <span className="font-bold text-4xl tracking-tight text-white/85 select-none transition-transform duration-500 group-hover:scale-105">
              {getInitials(member.name)}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/85 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-2">
          <div>
            <h3 className="font-bold text-[22px] leading-snug text-white">
              {member.name}
            </h3>
            <p className="text-xs font-medium text-[#86efac] mt-0.5">
              {member.role}
            </p>
          </div>
          <ArrowUpRight size={18} className="text-white/80 group-hover:text-white shrink-0" />
        </div>
      </Link>
    ))}
  </div>
);

export default TeamGrid;

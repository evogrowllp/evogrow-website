import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Briefcase, Instagram, Linkedin } from "lucide-react";
import { getInitials, teamMembers } from "@/data/team";
import NotFound from "./NotFound";

const TeamMember = () => {
  const { slug } = useParams<{ slug: string }>();
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    return <NotFound />;
  }

  return (
    <div className="bg-white text-[#111317] py-16 md:py-24">
      <div className="max-w-[1100px] mx-auto px-6 md:px-14">
        <Link
          to="/about"
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#5d6270] hover:text-[#111317] transition-colors mb-10"
        >
          <ArrowLeft size={15} /> Back to About
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 aspect-square rounded-2xl overflow-hidden border border-[#e5e7eb] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#14532d] flex items-center justify-center">
            {member.img ? (
              <img
                src={member.img}
                alt={`Portrait of ${member.name}`}
                width={600}
                height={600}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-[75%_center]"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(74, 222, 128, 0.16) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              >
                <div className="w-32 h-32 rounded-3xl border border-[#4ade80]/35 bg-white/5 backdrop-blur-sm flex items-center justify-center shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
                  <span className="font-bold text-5xl tracking-tight text-[#86efac] select-none">
                    {getInitials(member.name)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a]">
              {member.role}
            </p>
            <h1 className="font-bold text-[40px] sm:text-[52px] leading-[1.1] text-[#0f172a]">
              {member.name}
            </h1>
            <p className="text-[#5d6270] text-[16px] leading-relaxed max-w-lg">
              {member.bio}
            </p>

            {member.socials && (
              <div className="flex flex-wrap gap-3 pt-2">
                {member.socials.linkedin && (
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[#e5e7eb] hover:border-[#16a34a] text-sm font-medium transition-colors"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                )}
                {member.socials.instagram && (
                  <a
                    href={member.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[#e5e7eb] hover:border-[#16a34a] text-sm font-medium transition-colors"
                  >
                    <Instagram size={16} /> Instagram
                  </a>
                )}
                {member.socials.portfolio && (
                  <a
                    href={member.socials.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[#e5e7eb] hover:border-[#16a34a] text-sm font-medium transition-colors"
                  >
                    <Briefcase size={16} /> Portfolio
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamMember;

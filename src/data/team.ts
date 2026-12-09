export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  bio: string;
  img?: string;
  link: string;
  socials?: {
    linkedin?: string;
    instagram?: string;
    portfolio?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    slug: "maha-akshay",
    name: "Maha Akshay",
    role: "Founder",
    bio: "Founder of EvoGrow, leading software engineering, media integration, and our long-term hardware roadmap in motherboards and semiconductors.",
    img: "/team-member-1.jpg",
    link: "/team/maha-akshay",
    socials: {
      linkedin: "https://www.linkedin.com/in/maha-akshay-r-96690926a",
      instagram: "https://www.instagram.com/mac.9035?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      portfolio: "https://mahaakshay.vercel.app/",
    },
  },
  {
    slug: "daiwik",
    name: "Daiwik",
    role: "Media Production Team",
    bio: "Media Production Team at EvoGrow, crafting commercial production, visual storytelling, and digital content development.",
    img: "/daiwik.jpg",
    link: "/team/daiwik",
    socials: {
      linkedin: "https://www.linkedin.com/in/daiwik-mistry-7045a6275?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      instagram: "https://www.instagram.com/daiwik_photo?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    },
  },
  {
    slug: "bezaleel-paul",
    name: "Bezaleel Paul",
    role: "Software Development",
    bio: "Software Developer and AI Engineer focused on building intelligent applications, AI-driven solutions, and scalable software systems.",
    img: "/bezaleel-paul.jpg",
    link: "/team/bezaleel-paul",
    socials: {
      linkedin: "https://www.linkedin.com/in/bezaleel-pauln?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    },
  },
  {
    slug: "lakshmi-narayan",
    name: "Lakshmi Narayan",
    role: "Software Development",
    bio: "Software Development at EvoGrow, engineering full-stack applications, APIs, and custom ERP solutions.",
    link: "/team/lakshmi-narayan",
    socials: {
      linkedin: "https://www.linkedin.com/in/lakshminarayanan-p-s/",
    },
  },
];

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

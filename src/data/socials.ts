import { Instagram, Linkedin, Youtube, Mail, type LucideIcon } from "lucide-react";

export interface SocialLink {
  icon: LucideIcon;
  label: string;
  href: string;
  external: boolean;
}

export const companySocialLinks: SocialLink[] = [
  {
    icon: Youtube,
    label: "YouTube",
    href: "https://www.youtube.com/@evogrowllp",
    external: true,
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/evogrowllp",
    external: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/145577672/",
    external: true,
  },
];

export const footerLinks: SocialLink[] = [
  ...companySocialLinks,
  {
    icon: Mail,
    label: "Email",
    href: "mailto:evogrowllp@gmail.com",
    external: false,
  },
];

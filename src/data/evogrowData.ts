export type ProjectCategory = "ERP Systems" | "Websites" | "Apps";

export interface CompletedProject {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string;
  img: string;
}

export const completedProjects: CompletedProject[] = [
  // 4 ERP Systems
  {
    id: "nexuscore-erp",
    title: "NexusCore Manufacturing ERP",
    category: "ERP Systems",
    summary: "Multi-plant inventory, BOM scheduling, and supplier procurement in one platform.",
    stack: "ERP · Inventory & Ops",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=540&fit=crop",
  },
  {
    id: "ledgerflow-erp",
    title: "LedgerFlow Finance & Billing ERP",
    category: "ERP Systems",
    summary: "Automated invoicing, tax compliance, payroll runs, and live P&L reporting.",
    stack: "ERP · Finance & Payroll",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=540&fit=crop",
  },
  {
    id: "meditrack-erp",
    title: "MediTrack Supply Chain ERP",
    category: "ERP Systems",
    summary: "Batch-level warehouse tracking, cold-chain logs, and automated vendor dispatch.",
    stack: "ERP · Logistics & QA",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=540&fit=crop",
  },
  {
    id: "buildgrid-erp",
    title: "BuildGrid Resource & Fleet ERP",
    category: "ERP Systems",
    summary: "Site workforce scheduling, equipment allocation, and contractor billing.",
    stack: "ERP · Field Operations",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=540&fit=crop",
  },

  // 3 Websites
  {
    id: "veloce-web",
    title: "Veloce Mobility Flagship",
    category: "Websites",
    summary: "High-speed product launch website with interactive specs and dealer booking.",
    stack: "Website · Brand & Booking",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=540&fit=crop",
  },
  {
    id: "aethercloud-web",
    title: "AetherCloud SaaS Portal",
    category: "Websites",
    summary: "Conversion-focused SaaS website, interactive pricing calculator, and docs hub.",
    stack: "Website · SaaS Platform",
    img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=540&fit=crop",
  },
  {
    id: "greenleaf-web",
    title: "GreenLeaf Commerce Storefront",
    category: "Websites",
    summary: "Custom headless storefront with recurring subscriptions and instant checkout.",
    stack: "Website · E-Commerce",
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=540&fit=crop",
  },

  // 3 Apps
  {
    id: "pulsecare-app",
    title: "PulseCare Telehealth App",
    category: "Apps",
    summary: "iOS & Android patient app for video consults, lab reports, and reminders.",
    stack: "Mobile App · iOS & Android",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=540&fit=crop",
  },
  {
    id: "swiftroute-app",
    title: "SwiftRoute Rider & Dispatch App",
    category: "Apps",
    summary: "Live GPS routing, offline proof-of-delivery, and instant fleet alerts.",
    stack: "Mobile App · Real-Time GPS",
    img: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=800&h=540&fit=crop",
  },
  {
    id: "finlyst-app",
    title: "Finlyst Expense & Wealth App",
    category: "Apps",
    summary: "Smart expense categorization, portfolio snapshots, and automated savings goals.",
    stack: "Mobile App · FinTech",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=540&fit=crop",
  },
];

export const achievements = [
  {
    metric: "10+",
    label: "Completed Projects",
    detail: "4 enterprise ERP systems, 3 web platforms, and 3 mobile apps delivered.",
  },
  {
    metric: "99.9%",
    label: "Platform Reliability",
    detail: "Production uptime across deployed client ERP and cloud applications.",
  },
  {
    metric: "2 Engines",
    label: "Active Focus",
    detail: "Software engineering and in-house media production driving growth today.",
  },
  {
    metric: "Phase 2",
    label: "Hardware R&D",
    detail: "Advancing long-term research in custom motherboards and semiconductors.",
  },
];

export const testimonials = [
  {
    quote:
      "EvoGrow replaced three disconnected spreadsheets with one custom ERP system. Our inventory and billing cycles dropped from days to minutes.",
    name: "Rohan Kulkarni",
    role: "Operations Director, NexusCore Industries",
  },
  {
    quote:
      "Having software engineering and media production under one team made our product launch effortless. Both the mobile app and launch film delivered real traction.",
    name: "Ananya Verma",
    role: "Co-Founder, PulseCare Health",
  },
  {
    quote:
      "Clean engineering, transparent timelines, and a web platform that immediately lifted enterprise demo conversions.",
    name: "Vikram Nair",
    role: "VP of Growth, AetherCloud",
  },
];

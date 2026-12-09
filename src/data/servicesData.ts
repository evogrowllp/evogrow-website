import type { ProjectCategory } from "./evogrowData";

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceHighlight {
  title: string;
  description: string;
}

export interface ServiceDetailData {
  slug: string;
  badge: string;
  title: string;
  headline: string;
  intro: string;
  img: string;
  tags: string[];
  projectCategory?: ProjectCategory;
  processEyebrow: string;
  processTitle: string;
  processSubtitle: string;
  processSteps: ProcessStep[];
  secondaryEyebrow: string;
  secondaryTitle: string;
  secondarySubtitle: string;
  secondaryItems: ServiceHighlight[];
  deliverablesTitle: string;
  deliverables: string[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export const servicesData: Record<string, ServiceDetailData> = {
  "app-development": {
    slug: "app-development",
    badge: "Active · Software",
    title: "App Development",
    headline: "Native & cross-platform mobile apps engineered for speed.",
    intro:
      "We design, build, and scale iOS and Android applications that feel effortless in the hand. From consumer telehealth and FinTech apps to real-time fleet dispatch tools, our mobile engineering team focuses on 60fps responsiveness, offline reliability, and secure cloud synchronization.",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=700&fit=crop",
    tags: ["iOS & Android", "Cross-Platform", "Cloud APIs", "Offline-First"],
    projectCategory: "Apps",
    processEyebrow: "How We Do It",
    processTitle: "From product concept to App Store & Play Store launch.",
    processSubtitle:
      "Every mobile app goes through a disciplined four-stage engineering pipeline built for reliability, speed, and long-term maintainability.",
    processSteps: [
      {
        step: "01",
        title: "Product Discovery & UX Prototyping",
        description:
          "We map user journeys, edge cases, and offline states into interactive wireframes and a clear technical architecture before writing production code.",
      },
      {
        step: "02",
        title: "Architecture & Cloud API Design",
        description:
          "We design resilient REST/GraphQL backends, encrypted local storage, real-time WebSockets, and role-based authentication tailored to mobile networks.",
      },
      {
        step: "03",
        title: "Native & Cross-Platform Engineering",
        description:
          "Using React Native, Flutter, Swift, or Kotlin, we build fluid 60fps interfaces with native device integrations—GPS, biometrics, camera, and push notifications.",
      },
      {
        step: "04",
        title: "Automated QA & Store Deployment",
        description:
          "Every release undergoes real-device testing, performance profiling, crash telemetry setup, and full Apple App Store and Google Play compliance review.",
      },
    ],
    secondaryEyebrow: "Engineering Quality",
    secondaryTitle: "Built for real-world mobile conditions.",
    secondarySubtitle:
      "Mobile users expect instant responses even on unstable connections. We engineer every layer to hold up under pressure.",
    secondaryItems: [
      {
        title: "Offline-First Sync",
        description:
          "Local-first caching and background conflict resolution ensure field teams and customers never lose data when connectivity drops.",
      },
      {
        title: "Biometric & API Security",
        description:
          "Face ID / Touch ID authentication, encrypted local keychains, certificate pinning, and hardened token refresh flows.",
      },
      {
        title: "60fps Fluid Performance",
        description:
          "Optimized list virtualization, memory management, and gesture-driven animations that feel native on both flagship and mid-range devices.",
      },
      {
        title: "Continuous Telemetry & Updates",
        description:
          "Integrated crash reporting, OTA hotfix pipelines, and analytics so your team can ship improvements without breaking active users.",
      },
    ],
    deliverablesTitle: "What You Get",
    deliverables: [
      "iOS & Android production builds",
      "Interactive Figma design system",
      "Scalable cloud backend & REST/GraphQL APIs",
      "Automated CI/CD & store submission",
      "Real-time crash & performance monitoring",
      "Post-launch SLA & feature iteration",
    ],
    ctaTitle: "Ready to launch your mobile app?",
    ctaSubtitle:
      "Tell us about your product vision and target platforms—we will map out the architecture, timeline, and engineering plan.",
  },

  "website-development": {
    slug: "website-development",
    badge: "Active · Software",
    title: "Website Development",
    headline: "High-converting corporate sites, SaaS portals, and modern web apps.",
    intro:
      "Your website is your highest-leverage growth engine. We engineer fast, responsive, and conversion-focused web platforms—ranging from flagship brand websites and interactive SaaS portals to custom headless e-commerce storefronts.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=700&fit=crop",
    tags: ["SaaS Portals", "E-Commerce", "Performance", "SEO & Accessibility"],
    projectCategory: "Websites",
    processEyebrow: "How We Do It",
    processTitle: "Precision web engineering from first wireframe to edge deployment.",
    processSubtitle:
      "We combine conversion-focused UX with modern frontend architecture so your site loads instantly and turns visitors into customers.",
    processSteps: [
      {
        step: "01",
        title: "Strategy & Information Architecture",
        description:
          "We structure messaging, user flows, and conversion funnels around how your buyers evaluate and purchase your product or service.",
      },
      {
        step: "02",
        title: "Bespoke UI/UX & Design Systems",
        description:
          "Custom visual systems, responsive layouts across mobile and desktop, and purposeful motion that reinforces brand authority.",
      },
      {
        step: "03",
        title: "Modern Full-Stack Implementation",
        description:
          "Built with React, TypeScript, Next.js, Tailwind CSS, and headless CMS or commerce APIs—cleanly modular and easy for your team to extend.",
      },
      {
        step: "04",
        title: "Core Web Vitals, SEO & Launch",
        description:
          "Strict bundle splitting, image optimization, semantic HTML, structured metadata, and global edge CDN deployment for sub-second page loads.",
      },
    ],
    secondaryEyebrow: "Web Standards",
    secondaryTitle: "Speed, search visibility, and conversion built in.",
    secondarySubtitle:
      "A great website looks sharp and performs measurably better in search rankings, load speed, and lead capture.",
    secondaryItems: [
      {
        title: "Sub-Second Load Performance",
        description:
          "Code-split routes, optimized media pipelines, and edge caching engineered to hit top Core Web Vitals scores.",
      },
      {
        title: "Technical SEO & Structured Data",
        description:
          "Clean semantic markup, dynamic meta tags, sitemaps, and schema architecture so search engines index every page accurately.",
      },
      {
        title: "Interactive SaaS & Commerce Flows",
        description:
          "Custom pricing calculators, interactive product demos, subscription checkouts, and CRM/payment gateway integrations.",
      },
      {
        title: "Accessible & Maintainable Code",
        description:
          "WCAG-conscious contrast, keyboard navigation, and componentized TypeScript codebases your internal team can own with confidence.",
      },
    ],
    deliverablesTitle: "What You Get",
    deliverables: [
      "Responsive web app or flagship site",
      "Reusable component & design system",
      "CMS, CRM & payment integrations",
      "Technical SEO & analytics setup",
      "Core Web Vitals optimization",
      "Edge hosting & SSL deployment",
    ],
    ctaTitle: "Need a web platform that converts?",
    ctaSubtitle:
      "Share your goals—whether it is a SaaS portal, corporate flagship, or headless storefront—and we will scope a tailored build.",
  },

  "erp-systems": {
    slug: "erp-systems",
    badge: "Active · Software",
    title: "ERP Systems",
    headline: "Unified enterprise resource planning built and upgraded for scale.",
    intro:
      "Disconnected spreadsheets and rigid legacy software slow down every department. We engineer custom ERP platforms that unite inventory, manufacturing, finance, payroll, procurement, and field operations—and we modernize existing ERP systems without disrupting daily business.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=700&fit=crop",
    tags: ["Custom ERP", "ERP Upgrades", "RBAC", "Live Analytics"],
    projectCategory: "ERP Systems",
    processEyebrow: "How We Develop Your ERP",
    processTitle: "Custom ERP engineering tailored to your exact operations.",
    processSubtitle:
      "Instead of forcing your team to adapt to generic off-the-shelf software, we build an ERP around your real workflows, approvals, and reporting.",
    processSteps: [
      {
        step: "01",
        title: "Operations Audit & Workflow Mapping",
        description:
          "We shadow your finance, warehouse, procurement, and operations teams to map every bottleneck, approval chain, and reporting requirement.",
      },
      {
        step: "02",
        title: "Modular Schema & RBAC Security",
        description:
          "We design normalized relational databases with strict role-based access control (RBAC), multi-branch isolation, and immutable audit trails.",
      },
      {
        step: "03",
        title: "Core Module Build & Integrations",
        description:
          "We engineer inventory, BOM, invoicing, tax/GST compliance, payroll, and supplier portals—connected directly to your banking, logistics, and CRM tools.",
      },
      {
        step: "04",
        title: "Staged Rollout & Team Onboarding",
        description:
          "Controlled pilot launch, role-specific staff training, live dashboards, and 99.9% uptime monitoring so operations run without friction.",
      },
    ],
    secondaryEyebrow: "How We Upgrade Existing ERPs",
    secondaryTitle: "Modernize your legacy ERP without halting operations.",
    secondarySubtitle:
      "Already running an aging ERP or outgrowing an off-the-shelf system? We upgrade performance, UX, and integrations with zero-downtime migration.",
    secondaryItems: [
      {
        title: "Legacy Audit & Bottleneck Diagnostics",
        description:
          "We profile slow queries, fragile scripts, and manual workarounds in your current ERP to build a phased, risk-free upgrade roadmap.",
      },
      {
        title: "Zero-Downtime Data Migration",
        description:
          "Automated ETL scripts, schema normalization, deduplication, and parallel validation checks ensure 100% financial and inventory data integrity.",
      },
      {
        title: "API & Ecosystem Modernization",
        description:
          "We wrap or replace legacy monoliths with modern REST APIs—connecting payment gateways, e-commerce, GST/tax portals, and mobile field apps.",
      },
      {
        title: "Modern UI & Real-Time Analytics",
        description:
          "Replace clunky legacy forms with fast web dashboards, automated P&L and stock alerts, and executive KPI views across every plant or branch.",
      },
    ],
    deliverablesTitle: "What You Get",
    deliverables: [
      "Custom or upgraded modular ERP platform",
      "Role-based access control & audit logs",
      "Automated invoicing, tax & payroll workflows",
      "Zero-downtime legacy data migration",
      "Real-time executive & ops dashboards",
      "99.9% uptime SLA & ongoing support",
    ],
    ctaTitle: "Ready to build or upgrade your ERP?",
    ctaSubtitle:
      "Whether you are replacing spreadsheets or modernizing a legacy ERP, our engineering team can audit your workflows and map out a safe rollout.",
  },

  "media-production": {
    slug: "media-production",
    badge: "Active · Media",
    title: "Media Production",
    headline: "Commercial video production and digital content crafted in-house.",
    intro:
      "Great technology deserves equally compelling storytelling. Our dedicated media production team produces commercial brand films, product launch trailers, social campaigns, and motion graphics—handling everything from creative direction to final color grade.",
    img: "https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?w=1200&h=700&fit=crop",
    tags: ["Video Production", "Brand Film", "Motion Design", "4K/6K Quality"],
    processEyebrow: "How We Do Media Productions",
    processTitle: "End-to-end production from concept to final master.",
    processSubtitle:
      "Our in-house directors, cinematographers, and editors work directly with your product and marketing teams to ship studio-grade visual stories.",
    processSteps: [
      {
        step: "01",
        title: "Creative Concept & Scripting",
        description:
          "We align on campaign goals, target audience, visual tone, scriptwriting, and frame-by-frame storyboards before a single camera rolls.",
      },
      {
        step: "02",
        title: "Pre-Production & Set Direction",
        description:
          "Location scouting, studio lighting setups, talent coordination, prop styling, and tight shoot schedules for predictable turnaround.",
      },
      {
        step: "03",
        title: "Cinema Capture & Motion Graphics",
        description:
          "4K/6K cinema camera capture, stabilized gimbal/rig movement, studio-grade audio recording, and custom 2D/3D product motion graphics.",
      },
      {
        step: "04",
        title: "Editing, Color Grade & Multi-Format Export",
        description:
          "Precision editorial pacing, cinema color grading, sound design and mixing, plus tailored deliverables for web, YouTube, ads, and vertical reels.",
      },
    ],
    secondaryEyebrow: "Our Quality Standards",
    secondaryTitle: "Uncompromising visual, audio, and brand craft.",
    secondarySubtitle:
      "Every frame is held to commercial broadcast standards so your brand commands trust the moment a viewer hits play.",
    secondaryItems: [
      {
        title: "Cinema-Grade 4K/6K Visuals",
        description:
          "Shot on high-dynamic-range cinema sensors with controlled studio and location lighting for crisp detail and natural skin tones.",
      },
      {
        title: "Studio-Mastered Sound Design",
        description:
          "Clean dialogue capture, custom foley, licensed music scoring, and broadcast-level loudness normalization across all playback devices.",
      },
      {
        title: "Color-Accurate Grading",
        description:
          "Dedicated color grading pipelines that keep your product colors accurate and give every campaign a cohesive, signature look.",
      },
      {
        title: "Platform-Native Deliverables",
        description:
          "Every project ships in 16:9 flagship masters, 9:16 vertical cuts for Reels/Shorts, and lightweight web-optimized hero loops.",
      },
    ],
    deliverablesTitle: "What Our Media Team Produces",
    deliverables: [
      "Commercial brand films & company anthems",
      "Product launch & SaaS demo videos",
      "2D/3D motion graphics & UI explainers",
      "High-retention social & ad creatives",
      "Founder interviews & case study films",
      "Multi-aspect ratio web & social masters",
    ],
    ctaTitle: "Planning a product launch or brand campaign?",
    ctaSubtitle:
      "Collaborate with our media production team to turn your product or story into cinema-grade video content.",
  },
};

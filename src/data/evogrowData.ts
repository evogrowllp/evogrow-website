export type ProjectCategory = "Apps";

export interface CompletedProject {
  id: string;
  title: string;
  category: ProjectCategory;
  stage: string;
  summary: string;
  stack: string;
  img: string;
  highlights: string[];
}

export const completedProjects: CompletedProject[] = [
  {
    id: "drishti-clinical",
    title: "Drishti — Clinical DR Screening App",
    category: "Apps",
    stage: "Pilot-Ready Flagship",
    summary:
      "Offline-first Diabetic Retinopathy screening platform with calibrated INT8 edge inference, FastAPI clinic backend, and cross-platform Android, Windows, and Linux builds.",
    stack: "App · INT8 Edge AI & FastAPI",
    img: "/projects/drishti-clinical.png",
    highlights: [
      "100% offline INT8 edge inference for primary health clinics",
      "Cross-platform Android APK, Windows, and Linux clinic bundles",
      "FastAPI clinical backend with 10-subsystem verification harness",
    ],
  },
];

export const achievements = [
  {
    metric: "100% Offline",
    label: "INT8 Edge AI",
    detail: "Calibrated Diabetic Retinopathy inference running on-device with zero cloud dependency.",
  },
  {
    metric: "3 Platforms",
    label: "Cross-Platform Builds",
    detail: "Drishti ships natively across Android APK, Windows, and Linux clinic workstations.",
  },
  {
    metric: "10 Subsystems",
    label: "Verified Clinical Stack",
    detail: "FastAPI clinical backend hardened with an automated 10-subsystem verification harness.",
  },
  {
    metric: "4 Active",
    label: "Commercial Divisions",
    detail: "App, Web, ERP, and Media Production driving revenue toward Phase 2 silicon R&D.",
  },
];

export const capitalBridge = [
  {
    step: "01",
    tag: "Cash-Flow Engine",
    title: "Commercial Software & Media",
    detail:
      "Enterprise apps, web platforms, ERP systems, and in-house media production generate operating revenue without heavy burn.",
  },
  {
    step: "02",
    tag: "Flagship Product",
    title: "Drishti Edge Clinical AI",
    detail:
      "Proves our offline-first AI architecture in real clinics—validating deployment workflows, regulatory readiness, and edge compute constraints.",
  },
  {
    step: "03",
    tag: "Long-Term Moat",
    title: "Phase 2 Hardware & Silicon",
    detail:
      "Insights from running edge AI in constrained environments directly inform our Phase 2 roadmap in custom motherboards and semiconductors.",
  },
];

export const pilotSteps = [
  {
    step: "01",
    title: "Scope & Architecture",
    detail:
      "We map your workflow, define clear acceptance criteria, and lock the technical stack in days 1–3.",
  },
  {
    step: "02",
    title: "Two-Week Working Pilot",
    detail:
      "We ship a testable pilot running on your real data or devices so you can validate value before scaling.",
  },
  {
    step: "03",
    title: "Production Rollout",
    detail:
      "Once the pilot proves out, we harden security, automate CI/CD, and deploy across your organization.",
  },
];

export const investorSnapshot = [
  { label: "Entity", value: "EvoGrow LLP" },
  { label: "Headquarters", value: "Bengaluru, India" },
  { label: "Current Stage", value: "Pilot-Ready Flagship (Drishti) + Active Services" },
  { label: "Phase 2 R&D", value: "Custom Motherboards & Edge Semiconductors" },
];

export const investorFaqs = [
  {
    question: "Why unite software, media production, and hardware R&D under one roof?",
    answer:
      "Commercial software and media production fund operations and build distribution today, while exposing real-world compute bottlenecks that guide our Phase 2 motherboard and silicon R&D.",
  },
  {
    question: "What is the go-to-market model for Drishti?",
    answer:
      "Drishti targets primary health centers, eye-care clinics, and screening programs via two-week structured pilots—running offline on Android, Windows, and Linux hardware without continuous cloud costs.",
  },
  {
    question: "What milestones trigger Phase 2 hardware and semiconductor R&D?",
    answer:
      "Scaling recurring software/media contracts and completing clinical pilot deployments for Drishti establish the revenue base and workload telemetry needed to advance custom edge system boards.",
  },
];

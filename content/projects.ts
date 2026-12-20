export type ProjectSlug =
  | "keeze"
  | "lizee"
  | "devis-home"
  | "kyc"
  | "dmp"
  | "metagis";

export interface ProjectMeta {
  title: string;
  /** second span in card meta: assignment period or company */
  meta: string;
  /** company the work was done under (shown on detail pages) */
  company: string;
  visual: string;
  /** extra carousel images shown on the detail page (first image stays in `visual`) */
  visuals?: string[];
  href?: string;
  tags: string[];
  /** dict key suffix for category/desc (devis-home uses "devis") */
  dictKey: string;
  /** dict key for the visual alt text */
  altKey: string;
}

export const projectOrder: ProjectSlug[] = [
  "lizee",
  "keeze",
  "dmp",
  "devis-home",
  "kyc",
  "metagis",
];

export const projects: Record<ProjectSlug, ProjectMeta> = {
  keeze: {
    title: "Keeze",
    meta: "2023 — 2024*",
    company: "FLOW DIGITAL",
    visual: "/assets/keeze-img-1/keeze-img-1-desktop-md.jpg",
    visuals: [
      "/assets/keeze-img-1/keeze-img-1-desktop-md.jpg",
      "/assets/keeze-img-2/keeze-img-2-desktop-md.jpg",
      "/assets/keeze-img-3/keeze-img-3-desktop-md.jpg",
    ],
    href: "https://www.keeze.co",
    tags: ["React", "NestJS", "MongoDB", "Tailwind CSS"],
    dictKey: "keeze",
    altKey: "projects.altKeeze",
  },
  lizee: {
    title: "Lizee",
    meta: "2024 — 2026*",
    company: "FLOW DIGITAL",
    visual: "/assets/lizee-img-1/lizee-img-1-desktop-md.jpg",
    visuals: [
      "/assets/lizee-img-1/lizee-img-1-desktop-md.jpg",
      "/assets/lizee-img-2/lizee-img-2-desktop-md.jpg",
      "/assets/lizee-img-3/lizee-img-3-desktop-md.jpg",
      "/assets/lizee-img-4/lizee-img-4-desktop-md.jpg",
      "/assets/lizee-img-5/lizee-img-5-desktop-md.jpg",
      "/assets/lizee-img-6/lizee-img-6-desktop-md.jpg",
      "/assets/lizee-img-7/lizee-img-7-desktop-md.jpg",
      "/assets/lizee-img-8/lizee-img-8-desktop-md.jpg",
      "/assets/lizee-img-9/lizee-img-9-desktop-md.jpg",
    ],
    href: "https://lizee.co/",
    tags: [
      "React",
      "Next.js",
      "NestJS",
      "Sylius",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "BullMQ",
      "Docker",
      "n8n",
      "Algolia",
      "DataDog",
      "Grafana/Prometheus/Loki",
      "Microservices",
    ],
    dictKey: "lizee",
    altKey: "projects.altLizee",
  },
  "devis-home": {
    title: "Devis Home",
    meta: "2023",
    company: "FLOW DIGITAL",
    visual: "/assets/devihome-img-1/devihome-img-1-desktop-md.jpg",
    visuals: [
      "/assets/devihome-img-1/devihome-img-1-desktop-md.jpg",
      "/assets/devihome-img-2/devihome-img-2-desktop-md.jpg",
    ],
    href: "https://devihomes.com/index.php",
    tags: ["Next.js", "NestJS", "TypeORM", "PostgreSQL", "Tailwind CSS"],
    dictKey: "devis",
    altKey: "projects.altDevis",
  },
  kyc: {
    title: "KYC Platform",
    meta: "2026",
    company: "FLOW DIGITAL",
    visual: "/assets/kyc-desktop.svg",
    tags: [
      "NestJS",
      "RabbitMQ",
      "PostgreSQL",
      "Python services",
      "Docker",
      "MiniIO",
      "InsightFace",
      "PaddleOCR",
      "ollama:Qwen2.5-VL 7B",
      "Server Sent Events",
      "Microservices",
    ],
    dictKey: "kyc",
    altKey: "projects.altKyc",
  },
  dmp: {
    title: "DmpEServices",
    meta: "ABA TECHNOLOGY",
    company: "ABA TECHNOLOGY",
    visual: "/assets/dmp-workflow.svg",
    tags: [
      "NestJS",
      "Swagger",
      "Angular",
      "MongoDB",
      "Keycloak",
      "WebSockets",
      "Nx Workspaces",
      "NgRx",
      "NgRx Data",
      "RxJS",
      "BullMQ",
      "Microservices",
    ],
    dictKey: "dmp",
    altKey: "projects.altDmpWorkflow",
  },
  metagis: {
    title: "MetaGIS",
    meta: "",
    company: "",
    visual: "/assets/metagis-desktop.svg",
    tags: ["Angular", "NgRx", "OpenLayers", "Potree", "ThreeJS", "Tailwind"],
    dictKey: "metagis",
    altKey: "projects.altMetagis",
  },
};

import { type Project } from "./types";

export const projects: Project[] = [
  {
    id: "os3",
    title: "Minima.js – Lightweight Node.js Framework",
    description: `TypeScript-first web framework built from scratch for Bun and Node.js. Features file-based modules, context-aware design using AsyncLocalStorage, Web Standard APIs (Request, Response, File, Blob), and a unified plugin system — all with zero abstraction overhead.`,
    technologies: ["TypeScript", "Node.js", "Bun", "AsyncLocalStorage", "Web Standards"],
    metric: "High Throughput / Open Source",
    link: "https://minimajs.com",
    github: "https://github.com/minima-js/minimajs",
  },
  {
    id: "lizard-console",
    title: "Lizard Console – One Console for Every Database",
    description:
      "Self-hosted console for Postgres, MySQL and MongoDB. Auto-generated CRUD UI from schema introspection, plain-English querying with the SQL always shown, and prompt-driven dashboards with cross-database joins powered by DuckDB. No tables added to your databases.",
    technologies: ["TypeScript", "Next.js", "DuckDB", "PostgreSQL", "MySQL", "MongoDB", "AI Agents"],
    metric: "Open Source / Apache-2.0",
    link: "https://lizardconsole.github.io/",
    github: "https://github.com/lizardconsole/lizard",
  },
  {
    id: "yet-another-chatting-software",
    title: "YACS (Yet Another Chatting Software)",
    description:
      "Self-hosted messaging PWA: chat, call and share files with anyone without sharing contacts. Connect by link or QR code; direct messages and voice/video calls go peer to peer over WebRTC, with resumable file transfer. Ships as one Docker image.",
    technologies: ["React", "TypeScript", "WebRTC", "WebSocket", "Node.js", "MongoDB", "Protobuf", "PWA", "Docker"],
    metric: "Open Source / Apache-2.0",
    link: "https://yacs-app.github.io/",
    github: "https://github.com/yacs-app/yacs",
  },

  {
    id: "scalable-video-streaming-platform",
    title: "Scalable Video Streaming Platform (Live & VOD)",
    description: `Video platform supporting 400+ concurrent live streams for millions of users. RTMP/NGINX ingestion with HLS adaptive delivery, DRM protection, and token-based CDN auth. Kubernetes-powered horizontal scaling.`,
    technologies: ["RTMP", "Nginx", "Docker", "Kubernetes", "CDN"],
    metric: "400+ live streams",
  },
  {
    id: "high-performance-on-demand-image-service",
    title: "High-Performance On-Demand Image Service",
    description: `High-concurrency Go service handling 100K req/min. Real-time resizing and format conversion (WebP, AVIF). CDN-cached for millions of requests with minimal origin load.`,
    technologies: ["Go", "Kubernetes", "CDN"],
    metric: "100K req/min",
    github: "https://github.com/md-adil/image-optimizer",
  },
  {
    id: "os2",
    title: "react-read-otp",
    description: "React hook for automatic OTP input handling using the WebOTP API.",
    technologies: ["React", "TypeScript", "WebOTP API"],
    metric: "~600 Weekly Downloads",
    npm: "https://www.npmjs.com/package/react-read-otp",
    github: "https://github.com/md-adil/react-read-otp",
  },

  {
    id: "os4-ebx",
    title: "ebx",
    description: "Fast TypeScript/ESM compiler. Zero config, just works.",
    technologies: ["TypeScript", "ESBuild", "ESM"],
    metric: "Zero Config",
    npm: "https://www.npmjs.com/package/ebx",
    github: "https://github.com/md-adil/ebx",
  },
];

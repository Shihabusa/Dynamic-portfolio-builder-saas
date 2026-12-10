import type { PortfolioData } from "@/lib/validation";

/** Demo account used on the login page and seeded on server start. */
export const DEMO_USER = {
  email: "demo@vitae.app",
  password: "demo1234",
  name: "Alex Rivera",
  username: "alex-rivera",
};

export const demoPortfolio: PortfolioData = {
  theme: "modern",
  basic_info: {
    full_name: "Alex Rivera",
    title: "Product Engineer · Design Systems & Data Tools",
    bio: "I'm a product engineer who loves the space between design and data. Over the last eight years I've built design systems, analytics tools and developer platforms used by teams at startups and enterprises alike.\n\nI care about fast, accessible interfaces and shipping small, often. Outside work I run a monthly frontend workshop in Barcelona and photograph the Catalan coast.",
    avatar_url: "/images/demo/avatar.jpg",
    email: "alex@alexrivera.dev",
    phone: "+34 612 448 910",
    location: "Barcelona, Spain",
    socials: {
      github: "https://github.com/alexrivera",
      linkedin: "https://linkedin.com/in/alexrivera",
      twitter: "https://x.com/alex_builds",
      website: "https://alexrivera.dev",
    },
  },
  skills: [
    { name: "TypeScript", level: "Expert" },
    { name: "React", level: "Expert" },
    { name: "Next.js", level: "Advanced" },
    { name: "Node.js", level: "Advanced" },
    { name: "PostgreSQL", level: "Advanced" },
    { name: "Tailwind CSS", level: "Expert" },
    { name: "GraphQL", level: "Advanced" },
    { name: "Python", level: "Intermediate" },
    { name: "Figma", level: "Intermediate" },
    { name: "AWS", level: "Intermediate" },
  ],
  experience: [
    {
      role: "Senior Product Engineer",
      company: "Northwind Labs",
      location: "Barcelona",
      start_date: "2022-04",
      end_date: "",
      current: true,
      description:
        "Lead engineer for the customer analytics platform (React, TypeScript, PostgreSQL).\n- Rebuilt the dashboard rendering pipeline, cutting p95 load time from 4.1s to 1.3s.\n- Designed the component library now shared by six product teams.\n- Mentor four engineers and run the monthly frontend guild.",
    },
    {
      role: "Product Engineer",
      company: "Loopwork",
      location: "Remote",
      start_date: "2019-06",
      end_date: "2022-03",
      current: false,
      description:
        "Built the no-code automation editor from zero to 40k monthly active users.\n- Introduced a typed API layer that cut integration bugs by 60%.\n- Shipped real-time collaboration using CRDTs and WebSockets.",
    },
    {
      role: "Frontend Developer",
      company: "Studio Marès",
      location: "Barcelona",
      start_date: "2017-09",
      end_date: "2019-05",
      current: false,
      description:
        "Crafted marketing sites and e-commerce experiences for design-led brands.\n- Delivered 20+ launches with Lighthouse scores above 95.\n- Built an internal starter kit that halved project setup time.",
    },
  ],
  education: [
    {
      degree: "BSc Computer Science",
      institution: "Universitat de Barcelona",
      graduation_year: "2017",
      grade: "8.6 / 10",
      description: "",
    },
    {
      degree: "Interaction Design Specialization",
      institution: "ELISAVA, Barcelona School of Design",
      graduation_year: "2018",
      grade: "Distinction",
      description: "",
    },
  ],
  projects: [
    {
      title: "Insight Board",
      description:
        "Self-serve analytics for product teams. Define metrics once, explore them everywhere — with saved views, alerts and a shareable report builder.",
      tech_stack: ["Next.js", "TypeScript", "PostgreSQL", "Recharts"],
      live_url: "https://insightboard.dev",
      repo_url: "https://github.com/alexrivera/insight-board",
      thumbnail_url: "/images/demo/project-insight.jpg",
    },
    {
      title: "Fieldnote",
      description:
        "An offline-first note-taking app for field researchers. Markdown, geotagging and photo attachments that sync when you're back online.",
      tech_stack: ["React", "PWA", "IndexedDB", "Node.js"],
      live_url: "https://fieldnote.app",
      repo_url: "https://github.com/alexrivera/fieldnote",
      thumbnail_url: "/images/demo/project-fieldnote.jpg",
    },
    {
      title: "OpenCanvas",
      description:
        "An open-source React component library with 60+ accessible components, theming tokens and a matching Figma kit.",
      tech_stack: ["React", "TypeScript", "Tailwind", "Radix"],
      live_url: "https://opencanvas.dev",
      repo_url: "https://github.com/alexrivera/opencanvas",
      thumbnail_url: "/images/demo/project-opencanvas.jpg",
    },
  ],
};

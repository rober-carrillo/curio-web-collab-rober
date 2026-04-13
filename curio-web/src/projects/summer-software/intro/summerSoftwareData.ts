import { Cpu, Code, Zap, CircuitBoard } from "lucide-react";
import type { ProjectData } from "@/src/introRegistries";

export const summerSoftwareData: ProjectData = {
  id: "summer-software",
  title: "Summer software project",
  subtitle:
    "A summer software template project. Learn to build a small web app end-to-end: plan, code, run, and ship. Your work is saved to your account so you can continue on any device.",
  headerInfo: {
    difficulty: "Beginner",
    duration: "5-10 hours",
    components: "Next.js, TypeScript, Tailwind, Curio editor",
  },
  imageUrl:
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=768&q=80",

  features: [
    {
      icon: Code,
      title: "Write software",
      description: "Edit TypeScript and React code directly in the browser",
    },
    {
      icon: CircuitBoard,
      title: "Project scaffolding",
      description: "Start from a ready-made template and customize it",
    },
    {
      icon: Cpu,
      title: "Run in browser",
      description: "Preview your app instantly without local setup",
    },
    {
      icon: Zap,
      title: "Saved to your account",
      description: "Your projects are stored in the cloud; continue on any device",
    },
  ],

  capabilities: [
    "Start from a summer software template",
    "Edit components, routes, and styles",
    "Preview changes live in the browser",
    "Save and reopen projects from your account",
  ],

  workflows: {
    beginner: [
      { step: 1, title: "Open the lesson", description: "Start the beginner lesson with the template" },
      { step: 2, title: "Explore the template", description: "Look at the default pages and components" },
      { step: 3, title: "Make small changes", description: "Edit text, colors, and layout and see them live" },
      { step: 4, title: "Save your work", description: "Your project is saved to your account" },
    ],
    intermediate: [
      { step: 1, title: "Open the lesson", description: "Start the lesson with the template" },
      { step: 2, title: "Add a feature", description: "Introduce a new component or route" },
      { step: 3, title: "Wire up state", description: "Manage simple state and user interactions" },
      { step: 4, title: "Save your work", description: "Your project is saved to your account" },
    ],
    advanced: [
      { step: 1, title: "Open the lesson", description: "Start the lesson with the template" },
      { step: 2, title: "Design your app", description: "Extend the template into your own project" },
      { step: 3, title: "Build and debug", description: "Implement logic and test in the preview" },
      { step: 4, title: "Save your work", description: "Your project is saved to your account" },
    ],
  },

  levels: [
    {
      id: "beginner",
      title: "Beginner",
      duration: "5-10 hours",
      description:
        "Best for first-time users. Open the template and use the embedded editor to explore and make small changes.",
      features: [
        "Lesson with embedded editor",
        "Default pages and components",
        "Edit text and styles in the browser",
        "Step-by-step in the lesson",
      ],
      color: "green",
    },
    {
      id: "intermediate",
      title: "Intermediate",
      duration: "5-10 hours",
      description:
        "Same lesson with more freedom to add components and small features.",
      features: [
        "Lesson with embedded editor",
        "Add new components and routes",
        "Run and test in the preview",
      ],
      color: "blue",
    },
    {
      id: "advanced",
      title: "Advanced",
      duration: "5-10 hours",
      description:
        "Same lesson; design and extend the template into your own project.",
      features: [
        "Lesson with embedded editor",
        "Full control over components and layout",
        "Save to your account",
      ],
      color: "purple",
    },
  ],
};

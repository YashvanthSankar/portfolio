import type { TechCategory } from "./types";

export const technologyCategories: TechCategory[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Rust", "C++", "C", "SQL"],
  },
  {
    title: "AI & ML",
    items: [
      "LLM tool calling",
      "OpenAI Realtime",
      "LiveKit Agents",
      "RAG",
      "LangChain",
      "whisper.cpp",
      "MediaPipe",
      "YOLOv8",
      "Gaussian splatting",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Svelte", "Three.js", "WebGL", "Tailwind CSS"],
  },
  {
    title: "Mobile, desktop",
    items: ["Expo", "React Native", "Tauri"],
  },
  {
    title: "Backend",
    items: ["Node.js", "FastAPI", "Express", "Convex", "PostgreSQL", "MongoDB", "Supabase", "Redis", "Prisma"],
  },
  {
    title: "Infra, media",
    items: ["Docker", "AWS Lambda", "AWS Lightsail", "Modal", "Vercel", "Twilio SIP", "Remotion", "FFmpeg", "Linux"],
  },
];

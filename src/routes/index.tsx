import { createFileRoute } from "@tanstack/react-router";
import { JarvisApp } from "@/components/jarvis/jarvis-app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JARVIS — Personal AI System" },
      {
        name: "description",
        content: "A futuristic personal AI interface powered by the JARVIS neural core.",
      },
      { property: "og:title", content: "JARVIS — Personal AI System" },
      {
        property: "og:description",
        content: "Interact with a cinematic, state-aware personal AI system.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JarvisApp,
});

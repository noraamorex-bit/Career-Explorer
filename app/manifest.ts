import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Career Explorer — Discover your future",
    short_name: "Career Explorer",
    description:
      "An interactive universe of careers for students in Grades 6–12. Take the aptitude test, explore, compare and map your path from school to your dream career.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#05060a",
    theme_color: "#05060a",
    categories: ["education", "productivity", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      {
        name: "Aptitude Test",
        short_name: "Aptitude",
        description: "Find the careers that fit you",
        url: "/aptitude",
      },
      {
        name: "AI Assistant",
        short_name: "Assistant",
        description: "Get career ideas from the AI guide",
        url: "/assistant",
      },
      {
        name: "Browse Careers",
        short_name: "Careers",
        description: "Explore every career",
        url: "/careers",
      },
    ],
  };
}

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NVIDIA RTX 50 Series — Independent Concept",
    short_name: "RTX 50 Concept",
    description:
      "Independent interactive product concept for NVIDIA GeForce RTX 50 Series.",
    start_url: "/",
    display: "standalone",
    background_color: "#050706",
    theme_color: "#76b900",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

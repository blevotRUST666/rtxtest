import type { Metadata } from "next";
import { TechnologiesPage } from "@/components/TechnologiesPage";
import { localeAlternates } from "@/data/site";

export const metadata: Metadata = {
  title: "RTX Technologies",
  description:
    "Explore NVIDIA DLSS 4.5, Reflex 2, path tracing, neural rendering, CUDA, Studio, Broadcast and ACE.",
  alternates: localeAlternates("/technologies"),
};

export default function Page() {
  return <TechnologiesPage />;
}

import type { Metadata } from "next";
import { GpuLabPage } from "@/components/GpuLabPage";
import { localeAlternates } from "@/data/site";

export const metadata: Metadata = {
  title: "GPU Lab — Full-screen RTX 50 Series 3D Explorer",
  description:
    "Switch between four distinct ASUS and MSI partner-design reconstructions in a dedicated 360-degree viewer with an inside layer view and verified desktop GPU specifications.",
  alternates: localeAlternates("/explorer"),
};

export default function ExplorerPage() {
  return <GpuLabPage />;
}

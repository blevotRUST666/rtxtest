import type { Metadata } from "next";
import { ShopPage } from "@/components/ShopPage";
import { localeAlternates } from "@/data/site";

export const metadata: Metadata = {
  title: "RTX 50 Series Buying Guide",
  description:
    "Compare launch MSRP, memory and system requirements, then check current RTX 50 Series availability at an official NVIDIA destination.",
  alternates: localeAlternates("/shop"),
};

export default function Page() {
  return <ShopPage />;
}

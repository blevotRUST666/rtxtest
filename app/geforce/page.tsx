import type { Metadata } from "next";
import { CatalogPage } from "@/components/CatalogPage";
import { localeAlternates } from "@/data/site";

export const metadata: Metadata = {
  title: "GeForce RTX 50 Series Explorer",
  description:
    "Explore RTX 5060, RTX 5070, RTX 5080 and RTX 5090 through distinct interactive partner-design reconstructions and verified specifications.",
  alternates: localeAlternates("/geforce"),
};

export default function Page() {
  return <CatalogPage />;
}

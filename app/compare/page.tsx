import type { Metadata } from "next";
import { ComparePage } from "@/components/ComparePage";
import { localeAlternates } from "@/data/site";

export const metadata: Metadata = {
  title: "Compare RTX 50 Series GPUs",
  description:
    "Compare verified RTX 5060, 5070, 5080 and 5090 specifications including CUDA cores, GDDR7 memory, AI TOPS and power.",
  alternates: localeAlternates("/compare"),
};

export default function Page() {
  return <ComparePage />;
}

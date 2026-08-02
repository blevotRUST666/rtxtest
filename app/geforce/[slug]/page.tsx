import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage } from "@/components/ProductPage";
import { getGpu, gpus, sharedSpecs } from "@/data/gpus";
import { localeAlternates } from "@/data/site";

export function generateStaticParams() {
  return gpus.map((gpu) => ({ slug: gpu.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const gpu = getGpu(slug);
  if (!gpu) return {};
  return {
    title: `GeForce ${gpu.model}`,
    description: `${gpu.model}: ${gpu.cudaCores.toLocaleString("en-US")} CUDA cores, ${gpu.vram}, ${gpu.aiTops.toLocaleString("en-US")} AI TOPS and an interactive ${gpu.boardDesign.brand} partner-design reconstruction.`,
    alternates: localeAlternates(`/geforce/${gpu.slug}`),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const gpu = getGpu(slug);
  if (!gpu) notFound();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `NVIDIA GeForce ${gpu.model}`,
    model: gpu.model,
    brand: {
      "@type": "Brand",
      name: "NVIDIA",
    },
    category: "Desktop graphics card",
    description: gpu.useCase.en,
    url: gpu.sourceUrl,
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Architecture",
        value: sharedSpecs.architecture,
      },
      {
        "@type": "PropertyValue",
        name: "CUDA Cores",
        value: gpu.cudaCores,
      },
      {
        "@type": "PropertyValue",
        name: "Memory",
        value: gpu.vram,
      },
      {
        "@type": "PropertyValue",
        name: "Total Graphics Power",
        value: `${gpu.tgp} W`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <ProductPage gpu={gpu} />
    </>
  );
}

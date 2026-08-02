"use client";

import dynamic from "next/dynamic";
import type { Gpu } from "@/data/gpus";

const DynamicGpuViewer = dynamic(
  () => import("./GpuViewer").then((module) => module.GpuViewer),
  {
    ssr: false,
    loading: () => (
      <div className="gpu-viewer-loading" role="status">
        <div className="viewer-loading-system" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <span>Loading interactive reconstruction…</span>
      </div>
    ),
  },
);

export function LazyGpuViewer({
  gpu,
  compact = false,
  exploded,
  onExplodedChange,
}: {
  gpu: Gpu;
  compact?: boolean;
  exploded?: boolean;
  onExplodedChange?: (exploded: boolean) => void;
}) {
  return (
    <DynamicGpuViewer
      key={gpu.slug}
      gpu={gpu}
      compact={compact}
      exploded={exploded}
      onExplodedChange={onExplodedChange}
    />
  );
}

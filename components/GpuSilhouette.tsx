import type { CSSProperties } from "react";
import type { Gpu } from "@/data/gpus";

type GpuSilhouetteProps = {
  gpu: Gpu;
  compact?: boolean;
};

const fanIndexes = [0, 1, 2] as const;
const screwIndexes = [0, 1, 2, 3, 4, 5] as const;
const contactIndexes = Array.from({ length: 18 }, (_, index) => index);
const finIndexes = Array.from({ length: 27 }, (_, index) => index);

export function GpuSilhouette({ gpu, compact = false }: GpuSilhouetteProps) {
  const design = gpu.boardDesign;
  const bladeCount = design.family === "gaming-trio" ? 7 : 9;
  const bladeIndexes = Array.from({ length: bladeCount }, (_, index) => index);
  const familyLabel =
    design.family === "gaming-trio"
      ? "GAMING TRIO"
      : design.family.toUpperCase();
  const style = {
    "--gpu-accent": gpu.accent,
    "--gpu-shell": design.palette.shroud,
    "--gpu-metal": design.palette.metal,
    "--gpu-secondary": design.palette.secondary,
    "--gpu-rgb-a": design.palette.rgb[0] ?? gpu.accent,
    "--gpu-rgb-b": design.palette.rgb[1] ?? gpu.accent,
    "--gpu-rgb-c": design.palette.rgb[2] ?? gpu.accent,
    "--gpu-length": design.proportions.length,
    "--gpu-height": design.proportions.height,
    "--gpu-thickness": design.proportions.thickness,
    "--fan-scale": design.proportions.fan,
  } as CSSProperties;

  return (
    <div
      className={`gpu-silhouette design-${design.family} model-${gpu.slug}${compact ? " is-compact" : ""}`}
      style={style}
      role="img"
      aria-label={`${design.modelName} independent procedural reconstruction`}
    >
      <div className="gpu-silhouette-shadow" aria-hidden="true" />
      <div className="gpu-silhouette-card" aria-hidden="true">
        <div className="gpu-silhouette-radiator">
          {finIndexes.map((fin) => (
            <i key={fin} />
          ))}
        </div>

        <div className="gpu-silhouette-back">
          <span className="gpu-silhouette-back-vent" />
          <span className="gpu-silhouette-back-badge">{gpu.model}</span>
        </div>

        <div className="gpu-silhouette-edge">
          <span className="gpu-silhouette-edge-copy">
            <strong>{design.brand}</strong>
            <small>{familyLabel}</small>
          </span>
          <span className="gpu-silhouette-side-vent vent-one" />
          <span className="gpu-silhouette-side-vent vent-two" />
          <span className="gpu-silhouette-power-port">
            <i />
            <i />
            <i />
          </span>
        </div>

        <div className="gpu-silhouette-face">
          <span className="gpu-silhouette-panel panel-a" />
          <span className="gpu-silhouette-panel panel-b" />
          <span className="gpu-silhouette-panel panel-c" />
          <span className="gpu-silhouette-panel panel-d" />
          <i className="gpu-silhouette-beam beam-a" />
          <i className="gpu-silhouette-beam beam-b" />
          <i className="gpu-silhouette-rgb rgb-a" />
          <i className="gpu-silhouette-rgb rgb-b" />

          <div className="gpu-silhouette-fans">
            {fanIndexes.map((fan) => (
              <span className="gpu-silhouette-fan" key={fan}>
                <i className="gpu-silhouette-fan-ring" />
                <span className="gpu-silhouette-blades">
                  {bladeIndexes.map((blade) => (
                    <i
                      key={blade}
                      style={
                        {
                          "--blade-angle": `${(blade / bladeCount) * 360}deg`,
                        } as CSSProperties
                      }
                    />
                  ))}
                </span>
                <i className="gpu-silhouette-hub">
                  <span>{design.family === "tuf" ? "TUF" : design.brand}</span>
                </i>
              </span>
            ))}
          </div>

          <span className="gpu-silhouette-screws">
            {screwIndexes.map((screw) => (
              <i key={screw} />
            ))}
          </span>

          <span className="gpu-silhouette-mark">
            <strong>{design.brand}</strong>
            <small>{familyLabel}</small>
          </span>
        </div>

        <div className="gpu-silhouette-pcie">
          {contactIndexes.map((contact) => (
            <i key={contact} />
          ))}
        </div>

        <div className="gpu-silhouette-bracket">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

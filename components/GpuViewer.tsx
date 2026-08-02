"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Html,
  OrbitControls,
  RoundedBox,
} from "@react-three/drei";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { siNvidia } from "simple-icons";
import {
  ACESFilmicToneMapping,
  CanvasTexture,
  DoubleSide,
  Shape,
  SRGBColorSpace,
  type Group,
} from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Gpu } from "@/data/gpus";
import { GpuSilhouette } from "./GpuSilhouette";
import { useLanguage } from "./LanguageProvider";

type GpuViewerProps = {
  gpu: Gpu;
  compact?: boolean;
  exploded?: boolean;
  onExplodedChange?: (exploded: boolean) => void;
};

type CameraView = "front" | "edge" | "back";

type PanelProps = {
  points: readonly (readonly [number, number])[];
  position: [number, number, number];
  color: string;
  metalness?: number;
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
};

function AngularPanel({
  points,
  position,
  color,
  metalness = 0.75,
  roughness = 0.28,
  emissive = "#000000",
  emissiveIntensity = 0,
}: PanelProps) {
  const shape = useMemo(() => {
    const nextShape = new Shape();
    const [first, ...rest] = points;
    nextShape.moveTo(first[0], first[1]);
    rest.forEach(([x, y]) => nextShape.lineTo(x, y));
    nextShape.closePath();
    return nextShape;
  }, [points]);

  return (
    <mesh position={position}>
      <extrudeGeometry
        args={[
          shape,
          {
            depth: 0.11,
            bevelEnabled: true,
            bevelSize: 0.025,
            bevelThickness: 0.025,
            bevelSegments: 2,
          },
        ]}
      />
      <meshPhysicalMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        metalness={metalness}
        roughness={roughness}
        clearcoat={0.36}
        clearcoatRoughness={0.32}
      />
    </mesh>
  );
}

function Fan({
  x,
  scale,
  bladeColor,
  ringColor,
  reducedMotion,
  blades = 9,
}: {
  x: number;
  scale: number;
  bladeColor: string;
  ringColor: string;
  reducedMotion: boolean;
  blades?: number;
}) {
  const rotor = useRef<Group>(null);
  const bladeList = useMemo(
    () => Array.from({ length: blades }, (_, index) => index),
    [blades],
  );

  useFrame((_, delta) => {
    if (rotor.current && !reducedMotion) {
      rotor.current.rotation.z -= delta * 0.38;
    }
  });

  return (
    <group position={[x, 0, 0]} scale={scale}>
      <mesh>
        <torusGeometry args={[0.69, 0.105, 18, 72]} />
        <meshPhysicalMaterial
          color={ringColor}
          metalness={0.86}
          roughness={0.24}
          clearcoat={0.42}
        />
      </mesh>
      <mesh position={[0, 0, -0.045]}>
        <circleGeometry args={[0.61, 64]} />
        <meshStandardMaterial color="#07090a" roughness={0.7} side={DoubleSide} />
      </mesh>
      <group ref={rotor} position={[0, 0, 0.035]}>
        {bladeList.map((blade) => {
          const angle = (blade / bladeList.length) * Math.PI * 2;
          return (
            <mesh
              key={blade}
              position={[Math.cos(angle) * 0.36, Math.sin(angle) * 0.36, 0]}
              rotation={[0.08, -0.12, angle - 0.46]}
              scale={[0.82, 1, 0.24]}
            >
              <capsuleGeometry args={[0.115, 0.46, 5, 12]} />
              <meshPhysicalMaterial
                color={bladeColor}
                metalness={0.54}
                roughness={0.3}
                clearcoat={0.5}
              />
            </mesh>
          );
        })}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.19, 0.23, 0.13, 36]} />
          <meshPhysicalMaterial
            color="#111418"
            metalness={0.84}
            roughness={0.22}
            clearcoat={0.55}
          />
        </mesh>
        <mesh position={[0, 0, 0.075]}>
          <ringGeometry args={[0.09, 0.15, 36]} />
          <meshStandardMaterial color={ringColor} metalness={0.92} roughness={0.17} />
        </mesh>
      </group>
    </group>
  );
}

function BoardLabel({ gpu }: { gpu: Gpu }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 256;
    const context = canvas.getContext("2d");
    if (!context) return null;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "rgba(4, 6, 7, 0.92)";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = gpu.boardDesign.palette.metal;
    context.lineWidth = 7;
    context.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);
    context.fillStyle = "#f4f6f4";
    context.font = "700 76px Arial, sans-serif";
    context.fillText(gpu.boardDesign.brand, 48, 101);
    context.fillStyle = gpu.accent;
    context.font = "700 48px Arial, sans-serif";
    context.fillText(
      gpu.boardDesign.family === "gaming-trio"
        ? "GAMING TRIO"
        : gpu.boardDesign.family.toUpperCase(),
      48,
      174,
    );
    context.fillStyle = "#aeb5b2";
    context.font = "600 33px Arial, sans-serif";
    context.textAlign = "right";
    context.fillText(gpu.model, 970, 175);

    const nextTexture = new CanvasTexture(canvas);
    nextTexture.colorSpace = SRGBColorSpace;
    return nextTexture;
  }, [gpu]);

  useEffect(() => () => texture?.dispose(), [texture]);

  if (!texture) return null;

  return (
    <mesh position={[0.62, -0.86, 0.67]}>
      <planeGeometry args={[2.2, 0.55]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
}

function PrimeShroud({ gpu }: { gpu: Gpu }) {
  const panelA = useMemo(
    () =>
      [
        [-2.82, 0.78],
        [-1.82, 1.13],
        [-0.9, 1.13],
        [-1.62, 0.88],
      ] as const,
    [],
  );
  const panelB = useMemo(
    () =>
      [
        [0.66, -1.12],
        [1.42, -0.78],
        [2.8, -0.72],
        [2.8, -1.12],
      ] as const,
    [],
  );

  return (
    <>
      <RoundedBox args={[5.84, 2.32, 0.25]} radius={0.13} smoothness={5}>
        <meshPhysicalMaterial
          color={gpu.boardDesign.palette.shroud}
          metalness={0.74}
          roughness={0.32}
          clearcoat={0.3}
        />
      </RoundedBox>
      <RoundedBox args={[5.48, 1.96, 0.14]} radius={0.1} smoothness={4} position={[0, 0, 0.15]}>
        <meshStandardMaterial color="#0b0d0f" metalness={0.36} roughness={0.5} />
      </RoundedBox>
      <AngularPanel
        points={panelA}
        position={[0, 0, 0.16]}
        color={gpu.boardDesign.palette.metal}
      />
      <AngularPanel
        points={panelB}
        position={[0, 0, 0.16]}
        color={gpu.boardDesign.palette.secondary}
      />
      {[-2.62, 2.62].map((x) => (
        <RoundedBox
          key={x}
          args={[0.16, 1.58, 0.17]}
          radius={0.04}
          smoothness={3}
          position={[x, 0, 0.21]}
        >
          <meshStandardMaterial color="#4c5357" metalness={0.86} roughness={0.2} />
        </RoundedBox>
      ))}
    </>
  );
}

function GamingTrioShroud({ gpu }: { gpu: Gpu }) {
  const flagship = gpu.slug === "rtx-5090";
  const topLeft = useMemo(
    () =>
      [
        [-2.9, 0.16],
        [-2.9, 1.16],
        [-1.18, 1.16],
        [-1.72, 0.68],
      ] as const,
    [],
  );
  const bottomCenter = useMemo(
    () =>
      [
        [-0.84, -1.16],
        [0.2, -0.7],
        [1.22, -1.16],
      ] as const,
    [],
  );
  const rightWing = useMemo(
    () =>
      [
        [1.22, 1.16],
        [2.9, 1.16],
        [2.9, 0.18],
        [2.08, 0.72],
      ] as const,
    [],
  );

  return (
    <>
      <RoundedBox
        args={[flagship ? 6.08 : 5.86, flagship ? 2.46 : 2.32, flagship ? 0.34 : 0.27]}
        radius={0.11}
        smoothness={4}
      >
        <meshPhysicalMaterial
          color={gpu.boardDesign.palette.shroud}
          metalness={0.72}
          roughness={0.34}
          clearcoat={0.34}
        />
      </RoundedBox>
      <RoundedBox
        args={[flagship ? 5.72 : 5.5, flagship ? 2.08 : 1.98, 0.15]}
        radius={0.08}
        smoothness={3}
        position={[0, 0, 0.18]}
      >
        <meshStandardMaterial color="#08090d" metalness={0.42} roughness={0.48} />
      </RoundedBox>
      <AngularPanel
        points={topLeft}
        position={[0, 0, 0.16]}
        color={gpu.boardDesign.palette.secondary}
      />
      <AngularPanel
        points={bottomCenter}
        position={[0, 0, 0.17]}
        color="#343943"
      />
      <AngularPanel
        points={rightWing}
        position={[0, 0, 0.16]}
        color={gpu.boardDesign.palette.metal}
      />
      <RoundedBox
        args={[flagship ? 1.5 : 1.12, flagship ? 0.085 : 0.075, 0.13]}
        radius={0.045}
        smoothness={4}
        position={[flagship ? -0.58 : -0.78, flagship ? -1.02 : -0.96, 0.3]}
        rotation={[0, 0, flagship ? 0.22 : 0.31]}
      >
        <meshStandardMaterial
          color={gpu.boardDesign.palette.rgb[0]}
          emissive={gpu.boardDesign.palette.rgb[0]}
          emissiveIntensity={1.75}
          toneMapped={false}
        />
      </RoundedBox>
      <RoundedBox
        args={[flagship ? 1.22 : 0.96, flagship ? 0.085 : 0.075, 0.13]}
        radius={0.045}
        smoothness={4}
        position={[flagship ? 1.86 : 1.72, flagship ? 0.98 : 0.92, 0.3]}
        rotation={[0, 0, flagship ? -0.21 : -0.29]}
      >
        <meshStandardMaterial
          color={gpu.boardDesign.palette.rgb[1]}
          emissive={gpu.boardDesign.palette.rgb[1]}
          emissiveIntensity={1.65}
          toneMapped={false}
        />
      </RoundedBox>
      <RoundedBox
        args={[flagship ? 0.86 : 0.54, 0.07, 0.13]}
        radius={0.035}
        smoothness={4}
        position={[flagship ? 0.12 : -0.02, flagship ? -1.07 : -1.0, 0.31]}
        rotation={[0, 0, flagship ? -0.09 : -0.17]}
      >
        <meshStandardMaterial
          color={gpu.boardDesign.palette.rgb[2]}
          emissive={gpu.boardDesign.palette.rgb[2]}
          emissiveIntensity={1.8}
          toneMapped={false}
        />
      </RoundedBox>
      {flagship ? (
        <>
          <AngularPanel
            points={[
              [-2.92, -0.2],
              [-2.92, -1.18],
              [-1.8, -1.18],
              [-2.2, -0.76],
            ]}
            position={[0, 0, 0.2]}
            color="#151922"
            metalness={0.82}
            roughness={0.25}
          />
          <AngularPanel
            points={[
              [0.48, 1.18],
              [1.42, 1.18],
              [0.98, 0.74],
              [0.12, 0.92],
            ]}
            position={[0, 0, 0.2]}
            color="#4a505a"
            metalness={0.9}
            roughness={0.2}
          />
        </>
      ) : (
        <RoundedBox
          args={[1.7, 0.1, 0.13]}
          radius={0.04}
          smoothness={3}
          position={[-1.18, 1.02, 0.29]}
          rotation={[0, 0, -0.11]}
        >
          <meshStandardMaterial color="#555b65" metalness={0.86} roughness={0.22} />
        </RoundedBox>
      )}
    </>
  );
}

function TufShroud({ gpu }: { gpu: Gpu }) {
  const leftPlate = useMemo(
    () =>
      [
        [-2.92, -1.14],
        [-2.92, 0.46],
        [-2.45, 1.14],
        [-2.06, 0.82],
        [-2.32, -0.86],
      ] as const,
    [],
  );
  const rightPlate = useMemo(
    () =>
      [
        [2.12, -1.14],
        [2.92, -0.86],
        [2.92, 0.7],
        [2.46, 1.14],
        [2.2, 0.74],
      ] as const,
    [],
  );

  return (
    <>
      <RoundedBox args={[5.98, 2.38, 0.3]} radius={0.08} smoothness={3}>
        <meshPhysicalMaterial
          color={gpu.boardDesign.palette.shroud}
          metalness={0.9}
          roughness={0.25}
          clearcoat={0.18}
        />
      </RoundedBox>
      <RoundedBox args={[5.54, 2.02, 0.15]} radius={0.055} smoothness={3} position={[0, 0, 0.17]}>
        <meshStandardMaterial color="#111416" metalness={0.62} roughness={0.36} />
      </RoundedBox>
      <AngularPanel
        points={leftPlate}
        position={[0, 0, 0.16]}
        color={gpu.boardDesign.palette.metal}
        metalness={0.94}
        roughness={0.22}
      />
      <AngularPanel
        points={rightPlate}
        position={[0, 0, 0.16]}
        color={gpu.boardDesign.palette.secondary}
        metalness={0.92}
        roughness={0.22}
      />
      {[
        [-2.63, 0.88],
        [-2.63, -0.88],
        [2.63, 0.88],
        [2.63, -0.88],
      ].map(([x, y]) => (
        <group key={`${x}-${y}`} position={[x, y, 0.32]}>
          <mesh>
            <cylinderGeometry args={[0.09, 0.09, 0.055, 18]} />
            <meshStandardMaterial color="#90979a" metalness={0.96} roughness={0.16} />
          </mesh>
          <mesh position={[0, 0.032, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <boxGeometry args={[0.11, 0.02, 0.02]} />
            <meshBasicMaterial color="#303538" />
          </mesh>
        </group>
      ))}
    </>
  );
}

function GpuModel({
  gpu,
  showHotspots,
  exploded,
  reducedMotion,
}: {
  gpu: Gpu;
  showHotspots: boolean;
  exploded: boolean;
  reducedMotion: boolean;
}) {
  const backplate = useRef<Group>(null);
  const pcb = useRef<Group>(null);
  const silicon = useRef<Group>(null);
  const heatsink = useRef<Group>(null);
  const shroud = useRef<Group>(null);
  const fans = useRef<Group>(null);
  const fins = useMemo(() => Array.from({ length: 39 }, (_, index) => index), []);
  const memory = useMemo(() => Array.from({ length: 8 }, (_, index) => index), []);
  const vents = useMemo(() => Array.from({ length: 11 }, (_, index) => index), []);
  const components = useMemo(() => Array.from({ length: 24 }, (_, index) => index), []);
  const design = gpu.boardDesign;
  const fanLayout = [-1.78, 0, 1.78];
  const bladeCount = design.family === "gaming-trio" ? 7 : 9;

  useFrame((_, delta) => {
    const factor = 1 - Math.exp(-delta * 5.5);
    const move = (target: Group | null, z: number) => {
      if (target) target.position.z += (z - target.position.z) * factor;
    };
    move(backplate.current, exploded ? -1.55 : -0.32);
    move(pcb.current, exploded ? -0.82 : -0.16);
    move(silicon.current, exploded ? -0.08 : 0.02);
    move(heatsink.current, exploded ? 0.72 : 0.2);
    move(shroud.current, exploded ? 1.4 : 0.42);
    move(fans.current, exploded ? 2.02 : 0.59);
  });

  return (
    <group
      rotation={[-0.09, -0.34, 0.035]}
      scale={[
        design.proportions.length,
        design.proportions.height,
        design.proportions.thickness,
      ]}
    >
      <group ref={backplate} position={[0, 0, -0.32]}>
        <RoundedBox args={[5.82, 2.24, 0.19]} radius={0.11} smoothness={4}>
          <meshPhysicalMaterial
            color={design.palette.secondary}
            metalness={0.92}
            roughness={0.22}
            clearcoat={0.24}
          />
        </RoundedBox>
        <RoundedBox
          args={[2.04, 0.64, 0.055]}
          radius={0.08}
          smoothness={3}
          position={[1.48, 0.13, -0.12]}
        >
          <meshStandardMaterial color="#090b0c" metalness={0.38} roughness={0.5} />
        </RoundedBox>
        {vents.map((vent) => (
          <mesh
            key={vent}
            position={[0.76 + vent * 0.16, 0.13, -0.155]}
            rotation={[0, 0, -0.16]}
          >
            <boxGeometry args={[0.055, 0.42, 0.025]} />
            <meshBasicMaterial color="#32373a" />
          </mesh>
        ))}
        <mesh position={[-1.52, 0, -0.125]}>
          <ringGeometry args={[0.31, 0.41, 36]} />
          <meshStandardMaterial color={design.palette.metal} metalness={0.9} roughness={0.2} />
        </mesh>
        {design.family === "prime" ? (
          <>
            {[-2.28, -2.02, -1.76, -1.5].map((x) => (
              <mesh key={x} position={[x, 0.45, -0.145]} rotation={[0, 0, -0.28]}>
                <boxGeometry args={[0.07, 0.82, 0.03]} />
                <meshStandardMaterial color="#111517" metalness={0.62} roughness={0.4} />
              </mesh>
            ))}
          </>
        ) : null}
        {design.family === "gaming-trio" ? (
          <>
            <AngularPanel
              points={[
                [-2.6, -0.95],
                [-0.82, -0.95],
                [-1.36, -0.46],
                [-2.6, -0.3],
              ]}
              position={[0, 0, -0.18]}
              color="#11151b"
              metalness={0.82}
              roughness={0.3}
            />
            <RoundedBox
              args={[1.6, 0.06, 0.04]}
              radius={0.02}
              smoothness={2}
              position={[-0.1, 0.92, -0.16]}
              rotation={[0, 0, -0.12]}
            >
              <meshStandardMaterial
                color={design.palette.rgb[0]}
                emissive={design.palette.rgb[0]}
                emissiveIntensity={0.55}
              />
            </RoundedBox>
          </>
        ) : null}
        {design.family === "tuf" ? (
          <>
            {[
              [-2.5, 0.92],
              [2.5, 0.92],
              [-2.5, -0.92],
              [2.5, -0.92],
            ].map(([x, y]) => (
              <mesh key={`${x}-${y}`} position={[x, y, -0.165]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} />
                <meshStandardMaterial color="#a6adae" metalness={0.96} roughness={0.16} />
              </mesh>
            ))}
          </>
        ) : null}
      </group>

      <group ref={pcb} position={[0, 0, -0.16]}>
        <RoundedBox args={[5.38, 1.88, 0.11]} radius={0.055} smoothness={3}>
          <meshStandardMaterial color="#102116" metalness={0.22} roughness={0.66} />
        </RoundedBox>
        {components.map((component, index) => (
          <mesh
            key={component}
            position={[
              -2.26 + (index % 12) * 0.42,
              index < 12 ? 0.73 : -0.73,
              0.105,
            ]}
          >
            <boxGeometry args={[0.2, index % 3 === 0 ? 0.18 : 0.1, 0.075]} />
            <meshStandardMaterial
              color={index % 4 === 0 ? "#ac8738" : "#252a27"}
              metalness={index % 4 === 0 ? 0.65 : 0.28}
              roughness={0.38}
            />
          </mesh>
        ))}
      </group>

      <group ref={silicon} position={[0, 0, 0.02]}>
        <RoundedBox args={[0.78, 0.78, 0.105]} radius={0.045} smoothness={3}>
          <meshPhysicalMaterial
            color="#b5c1b7"
            emissive={gpu.accent}
            emissiveIntensity={0.14}
            metalness={0.82}
            roughness={0.18}
            clearcoat={0.3}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[0.45, 0.45]} />
          <meshStandardMaterial color="#29352e" metalness={0.74} roughness={0.2} />
        </mesh>
        {memory.map((chip) => {
          const angle = (chip / memory.length) * Math.PI * 2;
          return (
            <RoundedBox
              key={chip}
              args={[0.43, 0.27, 0.085]}
              radius={0.025}
              smoothness={2}
              position={[Math.cos(angle) * 1.0, Math.sin(angle) * 0.75, 0.035]}
              rotation={[0, 0, angle]}
            >
              <meshStandardMaterial color="#080a0a" metalness={0.24} roughness={0.5} />
            </RoundedBox>
          );
        })}
      </group>

      <group ref={heatsink} position={[0, 0, 0.2]}>
        {fins.map((fin) => (
          <mesh key={fin} position={[-2.52 + fin * 0.133, 0, 0]}>
            <boxGeometry args={[0.025, 1.84, 0.34]} />
            <meshStandardMaterial
              color={fin % 9 === 0 ? "#8b928d" : "#656b68"}
              metalness={0.94}
              roughness={0.18}
            />
          </mesh>
        ))}
        {[-0.61, -0.2, 0.21, 0.62].map((y, index) => (
          <mesh key={y} position={[0, y, 0.23]} rotation={[0, 0, index % 2 ? 0.03 : -0.03]}>
            <torusGeometry args={[2.18, 0.045, 10, 72, Math.PI]} />
            <meshPhysicalMaterial
              color={index % 2 ? "#b27b35" : "#cf9b51"}
              metalness={0.92}
              roughness={0.18}
              clearcoat={0.24}
            />
          </mesh>
        ))}
      </group>

      <group ref={shroud} position={[0, 0, 0.42]}>
        {design.family === "prime" ? <PrimeShroud gpu={gpu} /> : null}
        {design.family === "gaming-trio" ? <GamingTrioShroud gpu={gpu} /> : null}
        {design.family === "tuf" ? <TufShroud gpu={gpu} /> : null}
        <BoardLabel gpu={gpu} />
      </group>

      <group ref={fans} position={[0, 0, 0.59]}>
        {fanLayout.map((x) => (
          <Fan
            key={x}
            x={x}
            scale={design.proportions.fan}
            bladeColor={design.family === "tuf" ? "#202427" : "#15191d"}
            ringColor={design.palette.metal}
            reducedMotion={reducedMotion}
            blades={bladeCount}
          />
        ))}
      </group>

      <mesh position={[0.16, -1.22, -0.08]}>
        <boxGeometry args={[2.42, 0.14, 0.19]} />
        <meshPhysicalMaterial
          color="#b58b31"
          metalness={0.75}
          roughness={0.28}
          clearcoat={0.3}
        />
      </mesh>
      {Array.from({ length: 14 }, (_, index) => (
        <mesh key={index} position={[-0.93 + index * 0.17, -1.32, -0.08]}>
          <boxGeometry args={[0.085, 0.14, 0.2]} />
          <meshStandardMaterial color="#d0aa4b" metalness={0.82} roughness={0.22} />
        </mesh>
      ))}

      <group position={[-0.18, 1.19, 0.02]}>
        <RoundedBox
          args={[4.72, 0.2, 0.64]}
          radius={0.045}
          smoothness={2}
        >
          <meshPhysicalMaterial
            color={design.palette.shroud}
            metalness={0.82}
            roughness={0.28}
            clearcoat={0.18}
          />
        </RoundedBox>
        {[-1.68, -1.42, -1.16, 0.62, 0.88, 1.14].map((x) => (
          <mesh key={x} position={[x, 0.105, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
            <boxGeometry args={[0.14, 0.26, 0.035]} />
            <meshStandardMaterial color="#080a0b" metalness={0.32} roughness={0.52} />
          </mesh>
        ))}
        <mesh position={[0, 0.11, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.9, 0.3, 0.035]} />
          <meshStandardMaterial
            color={design.family === "gaming-trio" ? design.palette.rgb[0] : gpu.accent}
            emissive={design.family === "gaming-trio" ? design.palette.rgb[0] : gpu.accent}
            emissiveIntensity={0.35}
            metalness={0.62}
            roughness={0.26}
          />
        </mesh>
      </group>

      <group position={[2.99, 0.03, -0.02]}>
        <mesh>
          <boxGeometry args={[0.16, 1.72, 0.58]} />
          <meshPhysicalMaterial color="#858b87" metalness={0.96} roughness={0.18} />
        </mesh>
        {[-0.55, -0.18, 0.19, 0.56].map((y, index) => (
          <mesh key={y} position={[0.09, y, 0.08]}>
            <boxGeometry args={[0.035, 0.18, index === 3 ? 0.28 : 0.22]} />
            <meshStandardMaterial color="#090b0c" metalness={0.28} roughness={0.5} />
          </mesh>
        ))}
      </group>

      <group position={[1.76, 1.15, -0.02]}>
        <RoundedBox args={[0.72, 0.24, 0.34]} radius={0.04} smoothness={2}>
          <meshStandardMaterial color="#090b0d" metalness={0.35} roughness={0.48} />
        </RoundedBox>
        {[-0.22, 0, 0.22].map((x) => (
          <mesh key={x} position={[x, 0.075, 0.12]}>
            <boxGeometry args={[0.11, 0.04, 0.08]} />
            <meshBasicMaterial color="#25292b" />
          </mesh>
        ))}
      </group>

      {showHotspots ? (
        <>
          <Html position={[-1.65, 0.82, exploded ? 2.34 : 0.98]} center distanceFactor={7}>
            <div className="hotspot-label">
              <span />
              {design.coolingLabel.en}
            </div>
          </Html>
          <Html position={[1.72, 1.34, exploded ? 1.55 : 0.56]} center distanceFactor={7}>
            <div className="hotspot-label">
              <span />
              {gpu.tgp} W TGP
            </div>
          </Html>
          {exploded ? (
            <>
              <Html position={[0, -0.28, 0.13]} center distanceFactor={7}>
                <div className="hotspot-label hotspot-core">
                  <span />
                  Blackwell GPU
                </div>
              </Html>
              <Html position={[1.05, 0.66, -0.02]} center distanceFactor={7}>
                <div className="hotspot-label">
                  <span />
                  GDDR7 memory
                </div>
              </Html>
              <Html position={[-1.72, -0.84, -0.75]} center distanceFactor={7}>
                <div className="hotspot-label">
                  <span />
                  PCB / power delivery
                </div>
              </Html>
              <Html position={[0.18, 0.9, 0.72]} center distanceFactor={7}>
                <div className="hotspot-label">
                  <span />
                  Fin stack / heatpipes
                </div>
              </Html>
            </>
          ) : (
            <Html position={[3.02, -0.48, 0.58]} center distanceFactor={7}>
              <div className="hotspot-label">
                <span />
                DP 2.1b / HDMI 2.1b
              </div>
            </Html>
          )}
        </>
      ) : null}
    </group>
  );
}

export function GpuViewer({
  gpu,
  compact = false,
  exploded: controlledExploded,
  onExplodedChange,
}: GpuViewerProps) {
  const { language } = useLanguage();
  const controls = useRef<OrbitControlsImpl | null>(null);
  const shell = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false);
  const [showHotspots, setShowHotspots] = useState(!compact);
  const [localExploded, setLocalExploded] = useState(false);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cameraView, setCameraView] = useState<CameraView>("front");
  const [active, setActive] = useState(true);
  const exploded = controlledExploded ?? localExploded;
  const design = gpu.boardDesign;

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    queueMicrotask(() => {
      const context =
        canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      setWebgl(Boolean(context));
      context?.getExtension("WEBGL_lose_context")?.loseContext();
      update();
    });
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = shell.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting && document.visibilityState === "visible"),
      { rootMargin: "180px", threshold: 0.02 },
    );
    const onVisibilityChange = () => {
      if (document.visibilityState !== "visible") {
        setActive(false);
      } else {
        const rect = element.getBoundingClientRect();
        setActive(rect.bottom >= -180 && rect.top <= window.innerHeight + 180);
      }
    };

    observer.observe(element);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const style = {
    "--gpu-accent": gpu.accent,
    "--gpu-shell": design.palette.shroud,
    "--gpu-metal": design.palette.metal,
    "--gpu-rgb-a": design.palette.rgb[0] ?? gpu.accent,
    "--gpu-rgb-b": design.palette.rgb[1] ?? gpu.accent,
  } as CSSProperties;

  const setExploded = (next: boolean) => {
    if (controlledExploded === undefined) setLocalExploded(next);
    onExplodedChange?.(next);
  };

  const reset = () => {
    controls.current?.reset();
    setTouched(false);
    setCameraView("front");
  };

  const selectCameraView = (view: CameraView) => {
    setCameraView(view);
    const orbit = controls.current;
    if (!orbit) return;

    const distance = 8.15 + Math.max(0, design.proportions.length - 1) * 2.6;
    const position: Record<CameraView, [number, number, number]> = {
      front: [0, 0.18, distance],
      edge: [distance, 0.22, 0.12],
      back: [0, 0.18, -distance],
    };
    orbit.object.position.set(...position[view]);
    orbit.target.set(0, 0, 0);
    orbit.object.lookAt(0, 0, 0);
    orbit.update();
    setTouched(true);
  };

  const fullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await shell.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by the host browser; the viewer remains usable.
    }
  };

  return (
    <div
      ref={shell}
      className={`${compact ? "gpu-viewer compact" : "gpu-viewer"} design-${design.family} view-${cameraView}${exploded ? " is-exploded" : ""}`}
      style={style}
      aria-label={`${gpu.model} ${design.modelName} interactive reconstruction`}
    >
      <div className="viewer-grid" aria-hidden="true" />
      <div className="viewer-glow" aria-hidden="true" />

      {webgl === false ? (
        <div className="gpu-fallback">
          <div className="fallback-layer-stack" aria-hidden="true">
            <div className="fallback-layer fallback-layer-backplate">
              <span>BACKPLATE</span>
            </div>
            <div className="fallback-layer fallback-layer-pcb">
              <span>PCB</span>
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="fallback-layer fallback-layer-heatsink">
              <span>FIN STACK</span>
            </div>
          </div>
          <GpuSilhouette gpu={gpu} compact={compact} />
          <span className="fallback-render-label">
            {language === "en" ? "STATIC PRODUCT RENDER" : "СТАТИЧЕСКИЙ РЕНДЕР"}
          </span>
        </div>
      ) : (
        <Canvas
          shadows
          camera={{
            position: [0, 0.18, 8.15 + Math.max(0, design.proportions.length - 1) * 2.6],
            fov: 32,
          }}
          dpr={[1, compact ? 1.35 : 1.55]}
          frameloop={active ? "always" : "never"}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.toneMapping = ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.1;
            gl.outputColorSpace = SRGBColorSpace;
          }}
        >
          <ambientLight intensity={1.02} />
          <hemisphereLight args={["#dce6ff", "#091009", 1.75]} />
          <directionalLight position={[3.8, 5.2, 6.2]} intensity={4.4} color="#ffffff" castShadow />
          <directionalLight position={[-4.2, 2.2, 2.4]} intensity={2.2} color={gpu.accent} />
          <pointLight position={[0, 0.4, 6.4]} intensity={48} color="#f4f7ff" distance={12} />
          <pointLight
            position={[-4.5, -1.2, 3.3]}
            intensity={design.family === "gaming-trio" ? 54 : 34}
            color={design.palette.rgb[0] ?? gpu.accent}
            distance={9}
          />
          <pointLight
            position={[4.3, 1.2, -2.8]}
            intensity={22}
            color={design.palette.rgb[1] ?? "#85a9ff"}
            distance={10}
          />
          <GpuModel
            gpu={gpu}
            showHotspots={showHotspots}
            exploded={exploded}
            reducedMotion={reducedMotion}
          />
          <ContactShadows
            position={[0, -1.72, 0]}
            opacity={0.58}
            scale={9.5}
            blur={2.2}
            far={4.5}
            resolution={compact ? 256 : 512}
          />
          <OrbitControls
            ref={controls}
            enablePan={false}
            enableDamping
            dampingFactor={0.065}
            minDistance={5.4}
            maxDistance={10.2}
            minPolarAngle={0.62}
            maxPolarAngle={2.48}
            autoRotate={!reducedMotion && !touched}
            autoRotateSpeed={0.62}
            onStart={() => setTouched(true)}
          />
        </Canvas>
      )}

      <div className="viewer-topline">
        <span className="live-dot" />
        {language === "en"
          ? "PARTNER-DESIGN RECONSTRUCTION · NOT OFFICIAL CAD"
          : "РЕКОНСТРУКЦИЯ ПАРТНЁРСКОГО ДИЗАЙНА · НЕ ОФИЦИАЛЬНЫЙ CAD"}
      </div>
      <div className="viewer-model">
        <span>
          {design.brand} · {design.family.replace("-", " ")}
        </span>
        <strong>{gpu.model}</strong>
      </div>
      <div className="viewer-brand" aria-label={`NVIDIA GeForce ${gpu.model}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={siNvidia.path} />
        </svg>
        <span>GEFORCE RTX</span>
      </div>
      <div
        className="viewer-views"
        role="group"
        aria-label={language === "en" ? "Camera angle" : "Ракурс камеры"}
      >
        {(
          [
            ["front", language === "en" ? "Front" : "Спереди"],
            ["edge", language === "en" ? "Edge" : "Сбоку"],
            ["back", language === "en" ? "Back" : "Сзади"],
          ] as const
        ).map(([view, label]) => (
          <button
            key={view}
            type="button"
            className={cameraView === view ? "active" : ""}
            aria-pressed={cameraView === view}
            onClick={() => selectCameraView(view)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="viewer-controls" aria-label={language === "en" ? "3D viewer controls" : "Управление 3D-просмотром"}>
        <button type="button" onClick={reset}>
          ↻ <span>{language === "en" ? "Reset" : "Сброс"}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowHotspots((value) => !value)}
          aria-pressed={showHotspots}
        >
          ⊙ <span>{language === "en" ? "Details" : "Детали"}</span>
        </button>
        <button
          type="button"
          onClick={() => setExploded(!exploded)}
          aria-pressed={exploded}
          className={exploded ? "active" : ""}
        >
          ◫ <span>{language === "en" ? "Inside" : "Внутри"}</span>
        </button>
        <button type="button" onClick={fullscreen}>
          ⛶ <span>{language === "en" ? "Full screen" : "На весь экран"}</span>
        </button>
      </div>
      <div className="viewer-hint">
        {exploded
          ? language === "en"
            ? "Layer reconstruction · component placement is explanatory"
            : "Реконструкция слоёв · расположение компонентов пояснительное"
          : language === "en"
            ? "Drag to orbit · Pinch or scroll to zoom"
            : "Потяните для вращения · Сведите пальцы или прокрутите для масштаба"}
      </div>
    </div>
  );
}

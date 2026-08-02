export type Gpu = {
  slug: string;
  model: string;
  tier: string;
  accent: string;
  tagline: { en: string; ru: string };
  useCase: { en: string; ru: string };
  cudaCores: number;
  aiTops: number;
  rtTflops: number;
  baseClock: string;
  boostClock: string;
  vram: string;
  memoryBus: string;
  bandwidth: string;
  tgp: number;
  systemPower: number;
  powerConnector: { en: string; ru: string };
  dimensions: string;
  slots: string;
  nvenc: string;
  nvdec: string;
  launchMsrp: number;
  foundersEdition: boolean;
  sourceUrl: string;
  buyUrl: string;
  boardDesign: BoardDesign;
  provenance: Record<ProductField, VerifiedSource>;
};

export const accessedAt = "2026-07-29";

export type BoardDesign = {
  brand: "ASUS" | "MSI";
  modelName: string;
  family: "prime" | "gaming-trio" | "tuf";
  officialUrl: string;
  sourceAccessedAt: string;
  palette: {
    shroud: string;
    metal: string;
    secondary: string;
    rgb: readonly string[];
  };
  proportions: {
    length: number;
    height: number;
    thickness: number;
    fan: number;
  };
  coolingLabel: { en: string; ru: string };
};

export type VerifiedSource = {
  sourceUrl: string;
  accessedAt: string;
};

export const officialSources = {
  compare: "https://www.nvidia.com/en-us/geforce/graphics-cards/compare/",
  rtx5060:
    "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5060-family/",
  rtx5070:
    "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-family/",
  rtx5080:
    "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5080/",
  rtx5090:
    "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/",
  cuda: "https://developer.nvidia.com/cuda/gpus",
  marketplace: "https://marketplace.nvidia.com/en-us/consumer/graphics-cards/",
} as const;

const productFields = [
  "model",
  "cudaCores",
  "aiTops",
  "rtTflops",
  "baseClock",
  "boostClock",
  "vram",
  "memoryBus",
  "bandwidth",
  "tgp",
  "systemPower",
  "powerConnector",
  "dimensions",
  "slots",
  "nvenc",
  "nvdec",
  "launchMsrp",
  "foundersEdition",
] as const;

export type ProductField = (typeof productFields)[number];

function productProvenance(
  sourceUrl: string,
): Record<ProductField, VerifiedSource> {
  return Object.fromEntries(
    productFields.map((field) => [field, { sourceUrl, accessedAt }]),
  ) as Record<ProductField, VerifiedSource>;
}

export const sharedSpecs = {
  architecture: "NVIDIA Blackwell",
  tensor: "5th Generation",
  rt: "4th Generation",
  pcie: "PCI Express Gen 5",
  cudaCapability: "12.0",
  outputs: "3× DisplayPort 2.1b, 1× HDMI 2.1b",
  maxResolution: "4K 480 Hz or 8K 165 Hz with DSC",
  technologies: [
    "DLSS 4.5",
    "Dynamic Multi Frame Generation",
    "Ray Reconstruction",
    "NVIDIA Reflex 2",
    "NVIDIA Broadcast",
    "RTX Remix",
    "NVIDIA Studio",
  ],
} as const;

export const sharedProvenance = {
  architecture: { sourceUrl: officialSources.compare, accessedAt },
  tensor: { sourceUrl: officialSources.compare, accessedAt },
  rt: { sourceUrl: officialSources.compare, accessedAt },
  pcie: { sourceUrl: officialSources.compare, accessedAt },
  cudaCapability: { sourceUrl: officialSources.cuda, accessedAt },
  outputs: { sourceUrl: officialSources.compare, accessedAt },
  maxResolution: { sourceUrl: officialSources.compare, accessedAt },
  technologies: { sourceUrl: officialSources.compare, accessedAt },
} as const satisfies Record<keyof typeof sharedSpecs, VerifiedSource>;

export const gpus: Gpu[] = [
  {
    slug: "rtx-5060",
    model: "RTX 5060",
    tier: "Essential RTX",
    accent: "#9eea4a",
    tagline: {
      en: "Blackwell enters the build.",
      ru: "Точка входа в поколение Blackwell.",
    },
    useCase: {
      en: "For efficient 1080p gaming, creation and compact local AI experiments.",
      ru: "Для эффективного 1080p-гейминга, творчества и компактных локальных AI-экспериментов.",
    },
    cudaCores: 3840,
    aiTops: 614,
    rtTflops: 58,
    baseClock: "2.28 GHz",
    boostClock: "2.50 GHz",
    vram: "8 GB GDDR7",
    memoryBus: "128-bit",
    bandwidth: "448 GB/s",
    tgp: 145,
    systemPower: 550,
    powerConnector: {
      en: "1× PCIe 8-pin or 300 W+ PCIe Gen 5 cable",
      ru: "1× PCIe 8-pin или кабель PCIe Gen 5 мощностью от 300 Вт",
    },
    dimensions: "Varies by manufacturer",
    slots: "Varies",
    nvenc: "1× 9th Gen",
    nvdec: "1× 6th Gen",
    launchMsrp: 299,
    foundersEdition: false,
    sourceUrl: officialSources.rtx5060,
    buyUrl: officialSources.marketplace,
    boardDesign: {
      brand: "ASUS",
      modelName: "ASUS Prime GeForce RTX 5060 OC 8GB",
      family: "prime",
      officialUrl:
        "https://www.asus.com/us/motherboards-components/graphics-cards/prime/prime-rtx5060-o8g/",
      sourceAccessedAt: accessedAt,
      palette: {
        shroud: "#24292c",
        metal: "#767e83",
        secondary: "#3d4448",
        rgb: [],
      },
      proportions: {
        length: 0.9,
        height: 0.91,
        thickness: 0.86,
        fan: 0.78,
      },
      coolingLabel: {
        en: "Triple Axial-tech fans",
        ru: "Три вентилятора Axial-tech",
      },
    },
    provenance: productProvenance(officialSources.rtx5060),
  },
  {
    slug: "rtx-5070",
    model: "RTX 5070",
    tier: "High-FPS Core",
    accent: "#82d933",
    tagline: {
      en: "High-refresh Blackwell performance.",
      ru: "Blackwell для высокой частоты кадров.",
    },
    useCase: {
      en: "A balanced 1440p platform for gaming, accelerated creation and CUDA development.",
      ru: "Сбалансированная 1440p-платформа для игр, ускоренного творчества и CUDA-разработки.",
    },
    cudaCores: 6144,
    aiTops: 988,
    rtTflops: 94,
    baseClock: "2.33 GHz",
    boostClock: "2.51 GHz",
    vram: "12 GB GDDR7",
    memoryBus: "192-bit",
    bandwidth: "672 GB/s",
    tgp: 250,
    systemPower: 650,
    powerConnector: {
      en: "2× PCIe 8-pin or 300 W+ PCIe Gen 5 cable",
      ru: "2× PCIe 8-pin или кабель PCIe Gen 5 мощностью от 300 Вт",
    },
    dimensions: "242 × 112 mm (Founders Edition)",
    slots: "2-slot",
    nvenc: "1× 9th Gen",
    nvdec: "1× 6th Gen",
    launchMsrp: 549,
    foundersEdition: true,
    sourceUrl: officialSources.rtx5070,
    buyUrl: officialSources.marketplace,
    boardDesign: {
      brand: "MSI",
      modelName: "MSI GeForce RTX 5070 12G GAMING TRIO OC",
      family: "gaming-trio",
      officialUrl:
        "https://www.msi.com/Graphics-Card/GeForce-RTX-5070-12G-GAMING-TRIO-OC",
      sourceAccessedAt: accessedAt,
      palette: {
        shroud: "#20232a",
        metal: "#707780",
        secondary: "#303541",
        rgb: ["#7b5cff", "#24c9ff", "#d05cff"],
      },
      proportions: {
        length: 0.98,
        height: 0.96,
        thickness: 0.94,
        fan: 0.82,
      },
      coolingLabel: {
        en: "TRI FROZR 4 / STORMFORCE fans",
        ru: "TRI FROZR 4 / вентиляторы STORMFORCE",
      },
    },
    provenance: productProvenance(officialSources.rtx5070),
  },
  {
    slug: "rtx-5080",
    model: "RTX 5080",
    tier: "Enthusiast 4K",
    accent: "#76b900",
    tagline: {
      en: "Built to render the impossible.",
      ru: "Создана для рендеринга невозможного.",
    },
    useCase: {
      en: "For premium 4K gaming, demanding creator pipelines and larger local AI workloads.",
      ru: "Для премиального 4K-гейминга, тяжёлых творческих задач и более крупных локальных AI-нагрузок.",
    },
    cudaCores: 10752,
    aiTops: 1801,
    rtTflops: 171,
    baseClock: "2.30 GHz",
    boostClock: "2.62 GHz",
    vram: "16 GB GDDR7",
    memoryBus: "256-bit",
    bandwidth: "960 GB/s",
    tgp: 360,
    systemPower: 850,
    powerConnector: {
      en: "3× PCIe 8-pin or 450 W+ PCIe Gen 5 cable",
      ru: "3× PCIe 8-pin или кабель PCIe Gen 5 мощностью от 450 Вт",
    },
    dimensions: "304 × 137 mm (Founders Edition)",
    slots: "2-slot",
    nvenc: "2× 9th Gen",
    nvdec: "2× 6th Gen",
    launchMsrp: 999,
    foundersEdition: true,
    sourceUrl: officialSources.rtx5080,
    buyUrl: officialSources.marketplace,
    boardDesign: {
      brand: "ASUS",
      modelName: "ASUS TUF Gaming GeForce RTX 5080 OC 16GB",
      family: "tuf",
      officialUrl:
        "https://www.asus.com/us/motherboards-components/graphics-cards/tuf-gaming/tuf-rtx5080-o16g-gaming/",
      sourceAccessedAt: accessedAt,
      palette: {
        shroud: "#30363a",
        metal: "#92999d",
        secondary: "#494f53",
        rgb: [],
      },
      proportions: {
        length: 1.02,
        height: 1.02,
        thickness: 1.04,
        fan: 0.84,
      },
      coolingLabel: {
        en: "Armored triple-fan cooling",
        ru: "Усиленное трёхвентиляторное охлаждение",
      },
    },
    provenance: productProvenance(officialSources.rtx5080),
  },
  {
    slug: "rtx-5090",
    model: "RTX 5090",
    tier: "Flagship",
    accent: "#b8ff58",
    tagline: {
      en: "The edge of consumer compute.",
      ru: "Предел потребительских вычислений.",
    },
    useCase: {
      en: "For uncompromised 4K, advanced creation and the largest local AI workloads in the series.",
      ru: "Для бескомпромиссного 4K, профессионального творчества и крупнейших локальных AI-нагрузок в серии.",
    },
    cudaCores: 21760,
    aiTops: 3352,
    rtTflops: 318,
    baseClock: "2.01 GHz",
    boostClock: "2.41 GHz",
    vram: "32 GB GDDR7",
    memoryBus: "512-bit",
    bandwidth: "1792 GB/s",
    tgp: 575,
    systemPower: 1000,
    powerConnector: {
      en: "4× PCIe 8-pin or 1× 600 W PCIe Gen 5 cable",
      ru: "4× PCIe 8-pin или 1× кабель PCIe Gen 5 мощностью 600 Вт",
    },
    dimensions: "304 × 137 mm (Founders Edition)",
    slots: "2-slot",
    nvenc: "3× 9th Gen",
    nvdec: "2× 6th Gen",
    launchMsrp: 1999,
    foundersEdition: true,
    sourceUrl: officialSources.rtx5090,
    buyUrl: officialSources.marketplace,
    boardDesign: {
      brand: "MSI",
      modelName: "MSI GeForce RTX 5090 32G GAMING TRIO OC",
      family: "gaming-trio",
      officialUrl:
        "https://www.msi.com/Graphics-Card/GeForce-RTX-5090-32G-GAMING-TRIO-OC",
      sourceAccessedAt: accessedAt,
      palette: {
        shroud: "#1d2026",
        metal: "#747b84",
        secondary: "#30343c",
        rgb: ["#8557ff", "#1bd0ff", "#e25cff"],
      },
      proportions: {
        length: 1.07,
        height: 1.03,
        thickness: 1.08,
        fan: 0.87,
      },
      coolingLabel: {
        en: "TRI FROZR 4 / STORMFORCE fans",
        ru: "TRI FROZR 4 / вентиляторы STORMFORCE",
      },
    },
    provenance: productProvenance(officialSources.rtx5090),
  },
];

export function getGpu(slug: string) {
  return gpus.find((gpu) => gpu.slug === slug);
}

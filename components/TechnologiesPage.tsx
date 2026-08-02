"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

const technologies = [
  {
    id: "dlss",
    code: "NR-01",
    title: "NVIDIA DLSS 4.5",
    category: "NEURAL RENDERING",
    en: "DLSS 4.5 adds Dynamic Multi Frame Generation and a second-generation transformer model to the DLSS suite. Feature availability still depends on the game and GPU.",
    ru: "DLSS 4.5 добавляет Dynamic Multi Frame Generation и трансформер второго поколения в набор DLSS. Доступность функций зависит от игры и GPU.",
    features: ["Dynamic MFG", "Ray Reconstruction", "Super Resolution", "DLAA"],
    source: "https://www.nvidia.com/en-us/geforce/technologies/dlss/",
  },
  {
    id: "raytracing",
    code: "RT-02",
    title: "Path Tracing",
    category: "LIGHT TRANSPORT",
    en: "Fourth-generation RT Cores accelerate ray-intersection work while neural rendering assists reconstruction. Actual results depend on each application’s implementation.",
    ru: "RT Cores четвёртого поколения ускоряют пересечения лучей, а нейронный рендеринг помогает реконструкции. Результат зависит от реализации в конкретном приложении.",
    features: ["4th-Gen RT Cores", "Mega Geometry", "Neural Rendering", "RTX Games"],
    source: "https://www.nvidia.com/en-us/geforce/rtx/",
  },
  {
    id: "reflex",
    code: "LX-03",
    title: "NVIDIA Reflex 2",
    category: "SYSTEM LATENCY",
    en: "Reflex coordinates the rendering pipeline for responsiveness. Reflex 2 introduces Frame Warp; support and release state are title-specific.",
    ru: "Reflex координирует конвейер рендеринга для уменьшения задержки. Reflex 2 добавляет Frame Warp; поддержка и статус зависят от конкретной игры.",
    features: ["Low Latency Mode", "Frame Warp", "Analyzer", "Game Integration"],
    source: "https://www.nvidia.com/en-us/geforce/technologies/reflex/",
  },
  {
    id: "shaders",
    code: "NS-04",
    title: "RTX Neural Shaders",
    category: "AI GRAPHICS",
    en: "Neural Shaders bring small AI networks into programmable shaders for materials, lighting and other real-time graphics tasks.",
    ru: "Neural Shaders внедряют небольшие AI-сети в программируемые шейдеры для материалов, освещения и других графических задач реального времени.",
    features: ["Neural Materials", "Neural Faces", "Neural Texture Compression", "FP4"],
    source:
      "https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-50-series-opens-new-world-of-ai-computer-graphics",
  },
  {
    id: "cuda",
    code: "CP-05",
    title: "CUDA",
    category: "PARALLEL COMPUTE",
    en: "CUDA exposes NVIDIA GPUs as parallel-compute platforms. RTX 50 Series desktop GPUs are listed with CUDA capability 12.0.",
    ru: "CUDA превращает GPU NVIDIA в платформы параллельных вычислений. Для настольных RTX 50 Series указана CUDA capability 12.0.",
    features: ["CUDA C++", "Compute Capability 12.0", "Creator Apps", "Local AI"],
    source: "https://developer.nvidia.com/cuda/gpus",
  },
  {
    id: "studio",
    code: "CR-06",
    title: "NVIDIA Studio",
    category: "CREATOR PIPELINE",
    en: "Studio drivers and RTX-accelerated application integrations target 3D, video, design and generative workflows.",
    ru: "Драйверы Studio и RTX-интеграции в приложениях предназначены для 3D, видео, дизайна и генеративных процессов.",
    features: ["Studio Drivers", "RTX Acceleration", "AV1", "Creative Apps"],
    source: "https://www.nvidia.com/en-us/studio/",
  },
  {
    id: "broadcast",
    code: "AV-07",
    title: "NVIDIA Broadcast",
    category: "AI AUDIO / VIDEO",
    en: "Broadcast applies RTX-accelerated AI effects to microphone, camera and room presentation for streaming and calls.",
    ru: "Broadcast применяет ускоренные RTX AI-эффекты к микрофону, камере и фону для стриминга и звонков.",
    features: ["Noise Removal", "Studio Voice", "Virtual Key Light", "Camera Effects"],
    source: "https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-app/",
  },
  {
    id: "ace",
    code: "AG-08",
    title: "NVIDIA ACE",
    category: "DIGITAL HUMANS",
    en: "ACE is a family of technologies for digital humans and autonomous game characters. Integration and behavior remain application-defined.",
    ru: "ACE — семейство технологий для цифровых людей и автономных игровых персонажей. Интеграция и поведение определяются конкретным приложением.",
    features: ["Speech", "Intelligence", "Animation", "Game Characters"],
    source: "https://developer.nvidia.com/ace-for-games",
  },
];

export function TechnologiesPage() {
  const { language } = useLanguage();
  const [activeId, setActiveId] = useState("dlss");
  const active = technologies.find((technology) => technology.id === activeId) ?? technologies[0];

  return (
    <main id="main" className="subpage-main technologies-page">
      <section className="technologies-hero">
        <span className="subpage-kicker">RTX / TECHNOLOGY SYSTEM</span>
        <h1>
          {language === "en" ? (
            <>
              THE FRAME IS
              <br />
              <span>NOW INTELLIGENT.</span>
            </>
          ) : (
            <>
              КАДР СТАЛ
              <br />
              <span>ИНТЕЛЛЕКТУАЛЬНЫМ.</span>
            </>
          )}
        </h1>
        <p>
          {language === "en"
            ? "Blackwell connects specialized graphics hardware, neural models and parallel compute. Explore each layer without treating marketing metrics as universal benchmarks."
            : "Blackwell объединяет специализированное графическое оборудование, нейронные модели и параллельные вычисления. Изучайте каждый слой, не принимая маркетинговые метрики за универсальные бенчмарки."}
        </p>
        <div className="technology-orbit" aria-hidden="true">
          <div className="technology-core">
            <span>RTX</span>
            <strong>BLACKWELL</strong>
          </div>
          <i className="node node-a">AI</i>
          <i className="node node-b">RT</i>
          <i className="node node-c">CUDA</i>
          <i className="node node-d">NVENC</i>
        </div>
      </section>

      <section className="technology-explorer">
        <div className="technology-nav" role="tablist" aria-label="RTX technologies">
          {technologies.map((technology, index) => (
            <button
              key={technology.id}
              type="button"
              role="tab"
              aria-selected={technology.id === activeId}
              className={technology.id === activeId ? "active" : ""}
              onClick={() => setActiveId(technology.id)}
            >
              <span>0{index + 1}</span>
              <strong>{technology.title}</strong>
              <small>{technology.category}</small>
            </button>
          ))}
        </div>
        <article className="technology-panel" role="tabpanel" aria-live="polite">
          <div className={`technology-visual technology-${active.id}`} aria-hidden="true">
            <div className="tech-matrix">
              {Array.from({ length: 36 }, (_, index) => (
                <span key={index} style={{ opacity: 0.14 + ((index * 7) % 10) / 14 }} />
              ))}
            </div>
            <div className="tech-pulse" />
            <strong>{active.code}</strong>
            <small>{active.category}</small>
          </div>
          <div className="technology-panel-copy">
            <span>{active.code} / VERIFIED LAYER</span>
            <h2>{active.title}</h2>
            <p>{active[language]}</p>
            <ul>
              {active.features.map((feature) => (
                <li key={feature}>
                  <span>+</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a href={active.source} target="_blank" rel="noreferrer">
              {language === "en" ? "Open official source" : "Открыть официальный источник"} ↗
            </a>
          </div>
        </article>
      </section>

      <section className="technology-pipeline">
        <div className="summary-heading">
          <span className="section-index">02 / HYBRID RENDERING PIPELINE</span>
          <h2>{language === "en" ? "NO SINGLE TECHNOLOGY MAKES THE FRAME." : "КАДР НЕ СОЗДАЁТ ОДНА ТЕХНОЛОГИЯ."}</h2>
        </div>
        <div className="pipeline-flow">
          <article>
            <span>01</span>
            <strong>{language === "en" ? "GAME SIMULATION" : "СИМУЛЯЦИЯ ИГРЫ"}</strong>
            <small>CPU / ENGINE</small>
          </article>
          <i>→</i>
          <article>
            <span>02</span>
            <strong>{language === "en" ? "RASTER + RAYS" : "РАСТЕР + ЛУЧИ"}</strong>
            <small>SM / RT CORES</small>
          </article>
          <i>→</i>
          <article>
            <span>03</span>
            <strong>{language === "en" ? "AI RECONSTRUCTION" : "AI-РЕКОНСТРУКЦИЯ"}</strong>
            <small>TENSOR CORES</small>
          </article>
          <i>→</i>
          <article>
            <span>04</span>
            <strong>{language === "en" ? "LOW-LATENCY DISPLAY" : "ВЫВОД С НИЗКОЙ ЗАДЕРЖКОЙ"}</strong>
            <small>REFLEX / DISPLAY</small>
          </article>
        </div>
        <p>
          {language === "en"
            ? "This diagram is a simplified conceptual sequence. Real engines schedule and overlap work differently."
            : "Это упрощённая концептуальная последовательность. Реальные движки иначе планируют и перекрывают вычисления."}
        </p>
      </section>
    </main>
  );
}

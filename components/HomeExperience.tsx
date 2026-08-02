"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { gpus } from "@/data/gpus";
import { GpuSilhouette } from "./GpuSilhouette";
import { LazyGpuViewer } from "./LazyGpuViewer";
import { useLanguage } from "./LanguageProvider";

const techCards = [
  {
    index: "01",
    title: "DLSS 4.5",
    en: "Dynamic Multi Frame Generation and a second-generation transformer model extend the neural rendering pipeline.",
    ru: "Dynamic Multi Frame Generation и трансформер второго поколения расширяют конвейер нейронного рендеринга.",
    meta: "NEURAL RENDERING",
  },
  {
    index: "02",
    title: "REFLEX 2",
    en: "Low Latency Mode and Frame Warp are designed to reduce the time between intent and the displayed result.",
    ru: "Low Latency Mode и Frame Warp предназначены для сокращения задержки между действием и результатом на экране.",
    meta: "SYSTEM LATENCY",
  },
  {
    index: "03",
    title: "RTX NEURAL SHADERS",
    en: "Small neural networks move into programmable shaders for materials, lighting and more.",
    ru: "Небольшие нейросети встраиваются в программируемые шейдеры для материалов, освещения и других задач.",
    meta: "AI GRAPHICS",
  },
  {
    index: "04",
    title: "CUDA 12.0",
    en: "A parallel-compute platform for development, accelerated creation and local AI experiments.",
    ru: "Платформа параллельных вычислений для разработки, ускоренного творчества и локальных AI-экспериментов.",
    meta: "ACCELERATED COMPUTE",
  },
];

export function HomeExperience() {
  const { language } = useLanguage();
  const [selectedSlug, setSelectedSlug] = useState("rtx-5090");
  const [raySplit, setRaySplit] = useState(64);
  const selectedGpu = useMemo(
    () => gpus.find((gpu) => gpu.slug === selectedSlug) ?? gpus[3],
    [selectedSlug],
  );

  return (
    <main id="main">
      <section className="hero-section">
        <div className="hero-ambient" aria-hidden="true">
          <span className="beam beam-one" />
          <span className="beam beam-two" />
          <span className="beam beam-three" />
        </div>
        <div className="hero-copy">
          <div className="eyebrow">
            <span>GEFORCE RTX 50 SERIES</span>
            <span className="eyebrow-line" />
            <span>BLACKWELL</span>
          </div>
          <h1>
            {language === "en" ? (
              <>
                ENGINEERED
                <br />
                <span>BEYOND THE FRAME.</span>
              </>
            ) : (
              <>
                СОЗДАНО
                <br />
                <span>ЗА ПРЕДЕЛАМИ КАДРА.</span>
              </>
            )}
          </h1>
          <p>
            {language === "en"
              ? "An independent product study of NVIDIA Blackwell—four desktop GPUs, verified specifications and distinct partner-card reconstructions."
              : "Независимое продуктовое исследование NVIDIA Blackwell: четыре настольных GPU, проверенные характеристики и разные реконструкции партнёрских карт."}
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/geforce">
              {language === "en" ? "Explore the series" : "Изучить серию"}
              <span>↗</span>
            </Link>
            <Link className="button button-ghost" href="/compare">
              {language === "en" ? "Compare GPUs" : "Сравнить GPU"}
            </Link>
            <Link
              className="button button-ghost"
              href={`/explorer?gpu=${selectedGpu.slug}`}
              target="_blank"
              rel="noreferrer"
            >
              {language === "en" ? "Open 3D Lab" : "Открыть 3D Lab"} <span>↗</span>
            </Link>
          </div>
          <div className="hero-proof">
            <div>
              <strong>5TH GEN</strong>
              <span>{language === "en" ? "Tensor Cores" : "Tensor Cores"}</span>
            </div>
            <div>
              <strong>4TH GEN</strong>
              <span>{language === "en" ? "RT Cores" : "RT Cores"}</span>
            </div>
            <div>
              <strong>GDDR7</strong>
              <span>{language === "en" ? "Across the series" : "Во всей серии"}</span>
            </div>
          </div>
        </div>

        <div className="hero-stage">
          <LazyGpuViewer gpu={selectedGpu} />
          <div
            className="hero-selector"
            aria-label={language === "en" ? "Select GPU model" : "Выбрать модель GPU"}
          >
            {gpus.map((gpu) => (
              <button
                key={gpu.slug}
                type="button"
                className={gpu.slug === selectedSlug ? "active" : ""}
                onClick={() => setSelectedSlug(gpu.slug)}
              >
                <span>{gpu.model.replace("RTX ", "")}</span>
                <small>{gpu.vram.split(" ")[0]} GB</small>
              </button>
            ))}
          </div>
          <div className="hero-active-identity" aria-live="polite">
            <div>
              <span>{language === "en" ? "SELECTED PARTNER DESIGN" : "ВЫБРАННЫЙ ПАРТНЁРСКИЙ ДИЗАЙН"}</span>
              <strong>{selectedGpu.boardDesign.modelName}</strong>
            </div>
            <div>
              <span>{language === "en" ? "COOLING SYSTEM" : "СИСТЕМА ОХЛАЖДЕНИЯ"}</span>
              <strong>{selectedGpu.boardDesign.coolingLabel[language]}</strong>
            </div>
          </div>
        </div>

        <div className="hero-rail" aria-hidden="true">
          <span>01</span>
          <span />
          <span>BLACKWELL / CONCEPT 2026</span>
        </div>
      </section>

      <section className="signal-bar" aria-label="Platform highlights">
        <span>BLACKWELL ARCHITECTURE</span>
        <i />
        <span>DLSS 4.5</span>
        <i />
        <span>REFLEX 2</span>
        <i />
        <span>NEURAL RENDERING</span>
        <i />
        <span>CUDA</span>
      </section>

      <section className="gpu-lab-teaser">
        <div className="gpu-lab-teaser-copy">
          <span className="section-index">DEDICATED SPACE / 360°</span>
          <h2>
            {language === "en" ? (
              <>
                GIVE THE GPU
                <br />
                <em>THE WHOLE SCREEN.</em>
              </>
            ) : (
              <>
                ОТДАЙТЕ GPU
                <br />
                <em>ВЕСЬ ЭКРАН.</em>
              </>
            )}
          </h2>
          <p>
            {language === "en"
              ? "Open GPU Lab in a separate tab: switch four distinct ASUS/MSI-inspired reconstructions with large arrows, orbit each card, reveal its layers and keep CUDA, memory and power data in view."
              : "Откройте GPU Lab в отдельной вкладке: переключайте крупными стрелками четыре разные реконструкции в стиле ASUS/MSI, вращайте карты, раскрывайте слои и держите CUDA, память и питание перед глазами."}
          </p>
          <Link
            className="button button-primary"
            href={`/explorer?gpu=${selectedGpu.slug}`}
            target="_blank"
            rel="noreferrer"
          >
            {language === "en" ? "Launch full-screen GPU Lab" : "Запустить полноэкранный GPU Lab"}{" "}
            <span>↗</span>
          </Link>
        </div>
        <div className="gpu-lab-teaser-visual">
          <div className="gpu-lab-teaser-frame">
            <span>{selectedGpu.boardDesign.brand} / PROCEDURAL 3D STUDY</span>
            <GpuSilhouette gpu={selectedGpu} />
            <strong>{selectedGpu.boardDesign.modelName}</strong>
          </div>
          <div className="gpu-lab-teaser-controls" aria-hidden="true">
            <span>←</span>
            <small>01 / 04</small>
            <span>→</span>
          </div>
        </div>
      </section>

      <section className="section series-section" id="series">
        <div className="section-heading">
          <div>
            <span className="section-index">01 / THE LINEUP</span>
            <h2>
              {language === "en" ? (
                <>
                  ONE ARCHITECTURE.
                  <br />
                  <em>FOUR LEVELS OF FORCE.</em>
                </>
              ) : (
                <>
                  ОДНА АРХИТЕКТУРА.
                  <br />
                  <em>ЧЕТЫРЕ УРОВНЯ МОЩНОСТИ.</em>
                </>
              )}
            </h2>
          </div>
          <p>
            {language === "en"
              ? "Choose by workload, memory and power envelope—not by an unexplained “best” badge."
              : "Выбирайте по задачам, памяти и энергопотреблению — без необъяснимого ярлыка «лучшая»."}
          </p>
        </div>

        <div className="gpu-card-grid">
          {gpus.map((gpu, index) => (
            <article className="product-card" key={gpu.slug}>
              <div className="product-card-top">
                <span>0{index + 1}</span>
                <span>{gpu.tier}</span>
              </div>
              <div
                className="product-reference-card"
                style={{ "--gpu-accent": gpu.accent } as CSSProperties}
              >
                <GpuSilhouette gpu={gpu} compact />
                <span>{gpu.boardDesign.brand} / 3D RECONSTRUCTION</span>
              </div>
              <div className="product-card-copy">
                <span>GEFORCE</span>
                <h3>{gpu.model}</h3>
                <p>{gpu.tagline[language]}</p>
                <small className="product-board-name">{gpu.boardDesign.modelName}</small>
              </div>
              <dl className="product-spec-row">
                <div>
                  <dt>CUDA</dt>
                  <dd>{gpu.cudaCores.toLocaleString("en-US")}</dd>
                </div>
                <div>
                  <dt>VRAM</dt>
                  <dd>{gpu.vram.replace(" GDDR7", "")}</dd>
                </div>
                <div>
                  <dt>TGP</dt>
                  <dd>{gpu.tgp} W</dd>
                </div>
              </dl>
              <div className="product-card-actions">
                <Link href={`/geforce/${gpu.slug}`}>
                  {language === "en" ? "Explore" : "Подробнее"} <span>↗</span>
                </Link>
                <Link
                  href={`/explorer?gpu=${gpu.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setSelectedSlug(gpu.slug)}
                >
                  {language === "en" ? "3D Lab" : "3D Lab"} <span>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="section-action">
          <Link className="text-link" href="/geforce">
            {language === "en" ? "Open the complete GPU catalog" : "Открыть полный каталог GPU"}{" "}
            <span>→</span>
          </Link>
        </div>
      </section>

      <section className="architecture-section">
        <div className="architecture-visual" aria-hidden="true">
          <div className="chip-orbit orbit-one" />
          <div className="chip-orbit orbit-two" />
          <div className="chip-core">
            <span>NVIDIA</span>
            <strong>BLACKWELL</strong>
            <small>GB20X / CONCEPT VIEW</small>
          </div>
          <div className="data-ray ray-a" />
          <div className="data-ray ray-b" />
          <div className="data-ray ray-c" />
          <span className="coordinate coordinate-a">X 04.8</span>
          <span className="coordinate coordinate-b">Y 12.0</span>
        </div>
        <div className="architecture-copy">
          <span className="section-index">02 / THE ENGINE</span>
          <h2>
            BLACKWELL
            <br />
            <em>{language === "en" ? "CHANGES THE PIPELINE." : "МЕНЯЕТ КОНВЕЙЕР."}</em>
          </h2>
          <p>
            {language === "en"
              ? "Fifth-generation Tensor Cores, fourth-generation RT Cores and streaming multiprocessors designed for neural shaders connect rasterization, ray tracing and AI."
              : "Tensor Cores пятого поколения, RT Cores четвёртого поколения и потоковые мультипроцессоры для нейронных шейдеров объединяют растеризацию, трассировку лучей и AI."}
          </p>
          <div className="architecture-stats">
            <div>
              <strong>3,352</strong>
              <span>AI TOPS / RTX 5090</span>
            </div>
            <div>
              <strong>318</strong>
              <span>RT TFLOPS / RTX 5090</span>
            </div>
            <div>
              <strong>12.0</strong>
              <span>CUDA CAPABILITY</span>
            </div>
          </div>
          <a
            className="text-link"
            href="https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/"
            target="_blank"
            rel="noreferrer"
          >
            {language === "en" ? "Read the official architecture overview" : "Официальный обзор архитектуры"}{" "}
            <span>↗</span>
          </a>
        </div>
      </section>

      <section className="section technology-section">
        <div className="section-heading compact-heading">
          <div>
            <span className="section-index">03 / THE RTX STACK</span>
            <h2>
              {language === "en" ? (
                <>
                  THE FRAME IS NOW
                  <br />
                  <em>A COMPUTE PROBLEM.</em>
                </>
              ) : (
                <>
                  КАДР ТЕПЕРЬ —
                  <br />
                  <em>ВЫЧИСЛИТЕЛЬНАЯ ЗАДАЧА.</em>
                </>
              )}
            </h2>
          </div>
        </div>

        <div className="rtx-compare">
          <div className="rtx-scene">
            <div className="scene-off">
              <span>{language === "en" ? "RASTER / OFF" : "РАСТЕР / ВЫКЛ."}</span>
            </div>
            <div className="scene-on" style={{ width: `${raySplit}%` }}>
              <div className="scene-on-content">
                <span>PATH TRACING / ON</span>
              </div>
            </div>
            <div className="scene-divider" style={{ left: `${raySplit}%` }}>
              <span>↔</span>
            </div>
            <input
              type="range"
              min="8"
              max="92"
              value={raySplit}
              onChange={(event) => setRaySplit(Number(event.target.value))}
              aria-label={
                language === "en"
                  ? "Compare raster and path-traced concept lighting"
                  : "Сравнить концептуальное растровое освещение и path tracing"
              }
            />
          </div>
          <div className="rtx-compare-copy">
            <span className="tech-number">REAL-TIME / 01</span>
            <h3>
              {language === "en" ? "LIGHT, REBUILT." : "СВЕТ. СОБРАН ЗАНОВО."}
            </h3>
            <p>
              {language === "en"
                ? "A conceptual lighting comparison—not a benchmark or captured game result. The control demonstrates the interaction pattern a production page could use with licensed source material."
                : "Концептуальное сравнение освещения, а не бенчмарк или кадр из игры. Оно показывает механику, которую официальный сайт мог бы использовать с лицензированными материалами."}
            </p>
            <Link className="text-link" href="/technologies">
              {language === "en" ? "Explore the RTX technology stack" : "Изучить стек технологий RTX"}{" "}
              <span>→</span>
            </Link>
          </div>
        </div>

        <div className="tech-grid">
          {techCards.map((card) => (
            <article key={card.title} className="tech-card">
              <div className="tech-card-head">
                <span>{card.index}</span>
                <span>{card.meta}</span>
              </div>
              <div className="tech-glyph" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <h3>{card.title}</h3>
              <p>{card[language]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="compute-section">
        <div className="compute-lines" aria-hidden="true">
          {Array.from({ length: 16 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className="compute-copy">
          <span className="section-index">04 / BEYOND GRAPHICS</span>
          <h2>
            CUDA
            <br />
            <em>{language === "en" ? "COMPUTE, IN PARALLEL." : "ВЫЧИСЛЕНИЯ ПАРАЛЛЕЛЬНО."}</em>
          </h2>
          <p>
            {language === "en"
              ? "The RTX 50 Series also exposes CUDA capability 12.0 for parallel programming, creator acceleration and local AI experimentation. Workload fit still depends on memory, software and model size."
              : "RTX 50 Series также предоставляет CUDA capability 12.0 для параллельного программирования, ускорения творческих задач и локальных AI-экспериментов. Реальная пригодность зависит от памяти, ПО и размера модели."}
          </p>
          <div className="compute-actions">
            <Link className="button button-primary" href="/compare">
              {language === "en" ? "Compare compute specs" : "Сравнить вычислительные параметры"}
            </Link>
            <a
              className="button button-ghost"
              href="https://developer.nvidia.com/cuda/gpus"
              target="_blank"
              rel="noreferrer"
            >
              CUDA GPUs ↗
            </a>
          </div>
        </div>
        <div className="compute-terminal" aria-label="Illustrative CUDA capability panel">
          <div className="terminal-head">
            <span />
            <span>LOCAL_AI.READINESS</span>
            <span>LIVE</span>
          </div>
          <div className="terminal-body">
            <p>
              <span>ARCH</span>
              <strong>BLACKWELL</strong>
            </p>
            <p>
              <span>CUDA CAPABILITY</span>
              <strong>12.0</strong>
            </p>
            <p>
              <span>MAX VRAM</span>
              <strong>32 GB GDDR7</strong>
            </p>
            <p>
              <span>MAX AI</span>
              <strong>3,352 TOPS</strong>
            </p>
            <div className="terminal-bars">
              {Array.from({ length: 20 }, (_, index) => (
                <i key={index} style={{ height: `${18 + ((index * 17) % 62)}%` }} />
              ))}
            </div>
            <small>
              {language === "en"
                ? "Hardware specifications are not an end-to-end workload benchmark."
                : "Аппаратные характеристики не являются полным бенчмарком рабочей нагрузки."}
            </small>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <span className="section-index">05 / CHOOSE YOUR GPU</span>
        <h2>
          {language === "en" ? (
            <>
              FIND THE RIGHT
              <br />
              <em>BLACKWELL ENVELOPE.</em>
            </>
          ) : (
            <>
              НАЙДИТЕ СВОЙ
              <br />
              <em>УРОВЕНЬ BLACKWELL.</em>
            </>
          )}
        </h2>
        <p>
          {language === "en"
            ? "Compare memory, compute, power and launch MSRP—then check current availability at an official destination."
            : "Сравните память, вычисления, питание и стартовую MSRP, затем проверьте актуальное наличие на официальной площадке."}
        </p>
        <div className="closing-actions">
          <Link className="button button-primary" href="/compare">
            {language === "en" ? "Build a comparison" : "Собрать сравнение"} <span>→</span>
          </Link>
          <Link className="button button-ghost" href="/shop">
            {language === "en" ? "Check availability" : "Проверить наличие"}
          </Link>
        </div>
        <div className="closing-watermark" aria-hidden="true">
          RTX 50
        </div>
      </section>
    </main>
  );
}

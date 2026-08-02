"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { accessedAt, gpus, sharedSpecs, type Gpu } from "@/data/gpus";
import { GpuSilhouette } from "./GpuSilhouette";
import { LazyGpuViewer } from "./LazyGpuViewer";
import { useLanguage } from "./LanguageProvider";

export function ProductPage({ gpu }: { gpu: Gpu }) {
  const { language } = useLanguage();

  const specs = [
    ["NVIDIA CUDA® Cores", gpu.cudaCores.toLocaleString("en-US")],
    [language === "en" ? "Tensor Cores" : "Tensor Cores", `${sharedSpecs.tensor} · ${gpu.aiTops.toLocaleString("en-US")} AI TOPS`],
    [language === "en" ? "Ray Tracing Cores" : "RT Cores", `${sharedSpecs.rt} · ${gpu.rtTflops} TFLOPS`],
    [language === "en" ? "Boost Clock" : "Boost-частота", gpu.boostClock],
    [language === "en" ? "Base Clock" : "Базовая частота", gpu.baseClock],
    [language === "en" ? "Standard Memory" : "Стандартная память", gpu.vram],
    [language === "en" ? "Memory Interface" : "Шина памяти", gpu.memoryBus],
    [language === "en" ? "Memory Bandwidth" : "Пропускная способность", gpu.bandwidth],
    [language === "en" ? "Architecture" : "Архитектура", sharedSpecs.architecture],
    ["PCI Express", sharedSpecs.pcie],
    ["CUDA Capability", sharedSpecs.cudaCapability],
    [language === "en" ? "Display Connectors" : "Видеовыходы", sharedSpecs.outputs],
    [language === "en" ? "Maximum Digital Resolution" : "Максимальное разрешение", sharedSpecs.maxResolution],
    [language === "en" ? "Multi-monitor" : "Несколько мониторов", language === "en" ? "Up to 4 displays" : "До 4 дисплеев"],
    ["NVENC", gpu.nvenc],
    ["NVDEC", gpu.nvdec],
    ["AV1 Encode / Decode", language === "en" ? "Yes / Yes" : "Да / Да"],
    [language === "en" ? "Dimensions" : "Размеры", gpu.dimensions],
    [language === "en" ? "Slots" : "Слоты", gpu.slots],
    ["Total Graphics Power", `${gpu.tgp} W`],
    [language === "en" ? "Required System Power" : "Рекомендуемая мощность системы", `${gpu.systemPower} W`],
    [language === "en" ? "Power Connector" : "Разъём питания", gpu.powerConnector[language]],
    [language === "en" ? "Launch MSRP (US)" : "Стартовая MSRP (США)", `$${gpu.launchMsrp}`],
  ];

  return (
    <main
      id="main"
      className="subpage-main product-page"
      style={{ "--gpu-accent": gpu.accent } as CSSProperties}
    >
      <section className="product-hero">
        <div className="product-breadcrumbs">
          <Link href="/geforce">GEFORCE RTX 50 SERIES</Link>
          <span>/</span>
          <span>{gpu.model}</span>
        </div>
        <div className="product-hero-grid">
          <div className="product-hero-copy">
            <span className="product-tier">{gpu.tier}</span>
            <span className="product-geforce">GEFORCE</span>
            <h1>{gpu.model}</h1>
            <p className="product-tagline">{gpu.tagline[language]}</p>
            <p className="product-description">{gpu.useCase[language]}</p>
            <div className="product-price">
              <span>{language === "en" ? "Launch MSRP / US" : "Стартовая MSRP / США"}</span>
              <strong>${gpu.launchMsrp}</strong>
              <small>
                {language === "en"
                  ? "Not a live store price. Availability and partner pricing vary."
                  : "Не текущая цена магазина. Наличие и цены партнёров различаются."}
              </small>
            </div>
            <div className="product-hero-actions">
              <a className="button button-primary" href={gpu.buyUrl} target="_blank" rel="noreferrer">
                {language === "en" ? "Check current availability" : "Проверить актуальное наличие"}{" "}
                <span>↗</span>
              </a>
              <Link
                className="button button-ghost"
                href={`/explorer?gpu=${gpu.slug}`}
                target="_blank"
                rel="noreferrer"
              >
                {language === "en" ? "Open dedicated 3D Lab" : "Открыть отдельный 3D Lab"}{" "}
                <span>↗</span>
              </Link>
              <Link className="button button-ghost" href="/compare">
                {language === "en" ? "Compare GPUs" : "Сравнить GPU"}
              </Link>
            </div>
          </div>
          <div className="product-viewer-wrap">
            <LazyGpuViewer gpu={gpu} compact />
          </div>
        </div>
        <div className="product-quick-specs">
          <div>
            <span>CUDA CORES</span>
            <strong>{gpu.cudaCores.toLocaleString("en-US")}</strong>
          </div>
          <div>
            <span>AI TOPS</span>
            <strong>{gpu.aiTops.toLocaleString("en-US")}</strong>
          </div>
          <div>
            <span>GDDR7</span>
            <strong>{gpu.vram.split(" ")[0]} GB</strong>
          </div>
          <div>
            <span>TGP</span>
            <strong>{gpu.tgp} W</strong>
          </div>
        </div>
        <div className="product-reference-strip">
          <div className="product-reference-strip-image">
            <GpuSilhouette gpu={gpu} compact />
          </div>
          <div>
            <span>{gpu.boardDesign.brand} / BOARD-DESIGN RECONSTRUCTION</span>
            <strong>{gpu.boardDesign.modelName}</strong>
            <p>
              {language === "en"
                ? "The exterior is an original procedural reconstruction informed by the board partner’s public product page. Base GPU specifications remain sourced separately from NVIDIA; geometry is not official partner CAD."
                : "Внешний вид — самостоятельная процедурная реконструкция по публичной странице партнёрской модели. Характеристики базового GPU отдельно взяты у NVIDIA; геометрия не является официальным CAD партнёра."}
            </p>
            <a href={gpu.boardDesign.officialUrl} target="_blank" rel="noreferrer">
              {language === "en" ? "Official board-design source" : "Официальный источник дизайна"}{" "}
              <span>↗</span>
            </a>
          </div>
          <Link
            href={`/explorer?gpu=${gpu.slug}`}
            target="_blank"
            rel="noreferrer"
          >
            360° GPU LAB <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="section product-story">
        <div className="product-story-heading">
          <span className="section-index">01 / ARCHITECTURE</span>
          <h2>
            {language === "en" ? (
              <>
                BLACKWELL,
                <br />
                <em>SCALED FOR {gpu.model}.</em>
              </>
            ) : (
              <>
                BLACKWELL,
                <br />
                <em>В МАСШТАБЕ {gpu.model}.</em>
              </>
            )}
          </h2>
        </div>
        <div className="architecture-feature-grid">
          <article>
            <span>01</span>
            <strong>5TH-GEN TENSOR CORES</strong>
            <p>
              {language === "en"
                ? `${gpu.aiTops.toLocaleString("en-US")} AI TOPS is NVIDIA’s official GPU-engine figure for this model.`
                : `${gpu.aiTops.toLocaleString("en-US")} AI TOPS — официальный показатель GPU Engine для этой модели.`}
            </p>
          </article>
          <article>
            <span>02</span>
            <strong>4TH-GEN RT CORES</strong>
            <p>
              {language === "en"
                ? `${gpu.rtTflops} RT TFLOPS, paired with path tracing and neural-rendering technologies.`
                : `${gpu.rtTflops} RT TFLOPS в сочетании с path tracing и технологиями нейронного рендеринга.`}
            </p>
          </article>
          <article>
            <span>03</span>
            <strong>GDDR7 MEMORY</strong>
            <p>
              {language === "en"
                ? `${gpu.vram} on a ${gpu.memoryBus} interface with ${gpu.bandwidth} official bandwidth.`
                : `${gpu.vram}, шина ${gpu.memoryBus} и официальная пропускная способность ${gpu.bandwidth}.`}
            </p>
          </article>
        </div>
      </section>

      <section className="specification-section">
        <div className="specification-heading">
          <div>
            <span className="section-index">02 / VERIFIED SPECIFICATIONS</span>
            <h2>{language === "en" ? "THE NUMBERS, IN CONTEXT." : "ХАРАКТЕРИСТИКИ В КОНТЕКСТЕ."}</h2>
          </div>
          <div className="source-stamp">
            <span>{language === "en" ? "SOURCE STATUS" : "СТАТУС ИСТОЧНИКА"}</span>
            <strong>{language === "en" ? "OFFICIAL NVIDIA" : "ОФИЦИАЛЬНЫЙ NVIDIA"}</strong>
            <small>{language === "en" ? "Checked" : "Проверено"} {accessedAt}</small>
          </div>
        </div>
        <div className="spec-table" role="table" aria-label={`${gpu.model} specifications`}>
          {specs.map(([label, value]) => (
            <div className="spec-row" role="row" key={label}>
              <span role="rowheader">{label}</span>
              <strong role="cell">{value}</strong>
            </div>
          ))}
        </div>
        <p className="spec-footnote">
          {gpu.foundersEdition
            ? language === "en"
              ? "Dimensions and thermal figures describe NVIDIA’s Founders Edition/reference design. Add-in-card specifications can differ."
              : "Размеры и тепловые характеристики относятся к Founders Edition/референсному дизайну NVIDIA. Параметры партнёрских карт могут отличаться."
            : language === "en"
              ? "RTX 5060 board dimensions and slots vary by add-in-card manufacturer; NVIDIA does not list a Founders Edition."
              : "Размеры и число слотов RTX 5060 зависят от производителя; NVIDIA не указывает Founders Edition."}
        </p>
      </section>

      <section className="section workload-section">
        <div className="section-heading compact-heading">
          <div>
            <span className="section-index">03 / WORKLOAD FIT</span>
            <h2>
              {language === "en" ? (
                <>
                  THREE PIPELINES.
                  <br />
                  <em>ONE GPU.</em>
                </>
              ) : (
                <>
                  ТРИ КОНВЕЙЕРА.
                  <br />
                  <em>ОДИН GPU.</em>
                </>
              )}
            </h2>
          </div>
        </div>
        <div className="workload-grid">
          <article>
            <span>GAMING / 01</span>
            <h3>{language === "en" ? "Neural rendering" : "Нейронный рендеринг"}</h3>
            <p>
              {language === "en"
                ? "DLSS 4.5, Dynamic Multi Frame Generation, Ray Reconstruction, DLAA and Reflex 2 form the current RTX gaming stack."
                : "DLSS 4.5, Dynamic Multi Frame Generation, Ray Reconstruction, DLAA и Reflex 2 формируют актуальный игровой стек RTX."}
            </p>
          </article>
          <article>
            <span>CREATION / 02</span>
            <h3>NVIDIA Studio</h3>
            <p>
              {language === "en"
                ? `${gpu.nvenc} NVENC and ${gpu.nvdec} NVDEC support accelerated media workflows, including AV1 encode and decode.`
                : `${gpu.nvenc} NVENC и ${gpu.nvdec} NVDEC ускоряют медиазадачи, включая кодирование и декодирование AV1.`}
            </p>
          </article>
          <article>
            <span>LOCAL AI / 03</span>
            <h3>CUDA + Tensor</h3>
            <p>
              {language === "en"
                ? `${gpu.vram} is the primary local model-capacity constraint. AI TOPS alone does not predict application performance.`
                : `${gpu.vram} — ключевое ограничение ёмкости локальных моделей. Один показатель AI TOPS не предсказывает производительность приложения.`}
            </p>
          </article>
        </div>
      </section>

      <section className="power-section">
        <div>
          <span className="section-index">04 / SYSTEM FIT</span>
          <h2>{language === "en" ? "POWER. SPACE. AIRFLOW." : "ПИТАНИЕ. МЕСТО. ОХЛАЖДЕНИЕ."}</h2>
          <p>
            {language === "en"
              ? "Verify your specific card and complete system before purchase. Manufacturer designs can change dimensions and connector arrangements."
              : "Перед покупкой проверьте конкретную карту и всю систему. Партнёрские модели могут отличаться размерами и разъёмами."}
          </p>
        </div>
        <div className="power-diagram">
          <div>
            <span>TGP</span>
            <strong>{gpu.tgp} W</strong>
          </div>
          <i>→</i>
          <div>
            <span>{language === "en" ? "SYSTEM POWER" : "МОЩНОСТЬ СИСТЕМЫ"}</span>
            <strong>{gpu.systemPower} W</strong>
          </div>
          <i>→</i>
          <div>
            <span>{language === "en" ? "CONNECTOR" : "РАЗЪЁМ"}</span>
            <strong className="power-connector">{gpu.powerConnector[language]}</strong>
          </div>
        </div>
      </section>

      <section className="section sibling-section">
        <span className="section-index">05 / THE REST OF THE SERIES</span>
        <div className="sibling-grid">
          {gpus
            .filter((item) => item.slug !== gpu.slug)
            .map((item) => (
              <Link key={item.slug} href={`/geforce/${item.slug}`}>
                <span>{item.tier}</span>
                <strong>{item.model}</strong>
                <small>{item.vram} · {item.tgp} W</small>
                <i>↗</i>
              </Link>
            ))}
        </div>
        <div className="product-source-links">
          <a href={gpu.sourceUrl} target="_blank" rel="noreferrer">
            {language === "en" ? "Official specification source" : "Официальный источник характеристик"} ↗
          </a>
          <Link href="/compare">
            {language === "en" ? "Compare all four" : "Сравнить все четыре"} →
          </Link>
        </div>
      </section>
    </main>
  );
}

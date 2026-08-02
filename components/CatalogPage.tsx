"use client";

import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { gpus } from "@/data/gpus";
import { GpuSilhouette } from "./GpuSilhouette";
import { LazyGpuViewer } from "./LazyGpuViewer";
import { useLanguage } from "./LanguageProvider";

type Filter = "all" | "1080p" | "1440p" | "4k" | "creator" | "ai";

const filterMap: Record<string, Filter[]> = {
  "rtx-5060": ["all", "1080p", "creator"],
  "rtx-5070": ["all", "1440p", "creator", "ai"],
  "rtx-5080": ["all", "4k", "creator", "ai"],
  "rtx-5090": ["all", "4k", "creator", "ai"],
};

const filters: { id: Filter; en: string; ru: string }[] = [
  { id: "all", en: "All GPUs", ru: "Все GPU" },
  { id: "1080p", en: "1080p focus", ru: "Фокус на 1080p" },
  { id: "1440p", en: "1440p focus", ru: "Фокус на 1440p" },
  { id: "4k", en: "4K focus", ru: "Фокус на 4K" },
  { id: "creator", en: "Creation", ru: "Творчество" },
  { id: "ai", en: "Local AI", ru: "Локальный AI" },
];

export function CatalogPage() {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(3);
  const [filter, setFilter] = useState<Filter>("all");
  const gpu = gpus[currentIndex];
  const filtered = useMemo(
    () => gpus.filter((item) => filterMap[item.slug].includes(filter)),
    [filter],
  );

  const move = (direction: -1 | 1) => {
    setCurrentIndex((value) => (value + direction + gpus.length) % gpus.length);
  };

  return (
    <main id="main" className="subpage-main">
      <section className="catalog-hero">
        <div className="subpage-kicker">GEFORCE / PRODUCT EXPLORER</div>
        <div className="catalog-heading">
          <h1>
            {language === "en" ? (
              <>
                FOUR CARDS.
                <br />
                <span>ONE BLACKWELL CORE.</span>
              </>
            ) : (
              <>
                ЧЕТЫРЕ КАРТЫ.
                <br />
                <span>ОДНО ЯДРО BLACKWELL.</span>
              </>
            )}
          </h1>
          <p>
            {language === "en"
              ? "Move through four distinct partner-design reconstructions with the arrows. Rotate each card, zoom in, or open the internal layer view."
              : "Переключайте стрелками четыре разные реконструкции партнёрских дизайнов. Вращайте карту, приближайте её или включите разбор внутренних слоёв."}
          </p>
        </div>

        <div className="catalog-carousel">
          <button
            className="carousel-arrow previous"
            type="button"
            onClick={() => move(-1)}
            aria-label={language === "en" ? "Previous GPU" : "Предыдущая видеокарта"}
          >
            ←
          </button>
          <div className="carousel-copy">
            <div className="carousel-counter">
              <span>0{currentIndex + 1}</span>
              <i />
              <span>04</span>
            </div>
            <span className="carousel-tier">{gpu.tier}</span>
            <h2>{gpu.model}</h2>
            <p>{gpu.useCase[language]}</p>
            <div className="carousel-key-specs">
              <div>
                <span>CUDA CORES</span>
                <strong>{gpu.cudaCores.toLocaleString("en-US")}</strong>
              </div>
              <div>
                <span>MEMORY</span>
                <strong>{gpu.vram}</strong>
              </div>
              <div>
                <span>AI PERFORMANCE</span>
                <strong>{gpu.aiTops.toLocaleString("en-US")} TOPS</strong>
              </div>
            </div>
            <div className="carousel-actions">
              <Link
                className="button button-primary"
                href={`/explorer?gpu=${gpu.slug}`}
                target="_blank"
                rel="noreferrer"
              >
                {language === "en" ? "Open dedicated 3D Lab" : "Открыть отдельный 3D Lab"}{" "}
                <span>↗</span>
              </Link>
              <Link className="button button-primary" href={`/geforce/${gpu.slug}`}>
                {language === "en" ? "Full specifications" : "Все характеристики"}{" "}
                <span>↗</span>
              </Link>
              <Link className="button button-ghost" href="/compare">
                {language === "en" ? "Compare" : "Сравнить"}
              </Link>
            </div>
            <small className="concept-note">
              {language === "en"
                ? `${gpu.boardDesign.modelName} visual-language reconstruction; original procedural geometry, not official CAD.`
                : `Реконструкция визуального языка ${gpu.boardDesign.modelName}; самостоятельная процедурная геометрия, не официальный CAD.`}
            </small>
          </div>
          <div className="carousel-stage">
            <LazyGpuViewer gpu={gpu} compact />
          </div>
          <button
            className="carousel-arrow next"
            type="button"
            onClick={() => move(1)}
            aria-label={language === "en" ? "Next GPU" : "Следующая видеокарта"}
          >
            →
          </button>
        </div>

        <div className="carousel-dots" aria-label="Choose GPU">
          {gpus.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              className={index === currentIndex ? "active" : ""}
              onClick={() => setCurrentIndex(index)}
              aria-label={item.model}
              aria-current={index === currentIndex}
            >
              <span style={{ "--gpu-accent": item.accent } as CSSProperties} />
              {item.model}
            </button>
          ))}
        </div>
      </section>

      <section className="section catalog-grid-section">
        <div className="section-heading compact-heading">
          <div>
            <span className="section-index">FILTER / WORKLOAD FIT</span>
            <h2>
              {language === "en" ? (
                <>
                  CHOOSE BY
                  <br />
                  <em>CONSTRAINTS.</em>
                </>
              ) : (
                <>
                  ВЫБИРАЙТЕ
                  <br />
                  <em>ПО ОГРАНИЧЕНИЯМ.</em>
                </>
              )}
            </h2>
          </div>
          <p>
            {language === "en"
              ? "These are broad workload-fit categories, not FPS guarantees. Software, settings, CPU and model size still matter."
              : "Это общие категории пригодности, а не гарантии FPS. ПО, настройки, CPU и размер модели всё ещё имеют значение."}
          </p>
        </div>

        <div className="filter-row" role="group" aria-label="Filter GPUs">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? "active" : ""}
              onClick={() => setFilter(item.id)}
            >
              {item[language]}
            </button>
          ))}
        </div>

        <div className="catalog-product-grid" aria-live="polite">
          {filtered.map((item) => (
            <article key={item.slug} className="catalog-product">
              <div
                className="catalog-product-visual"
                style={{ "--gpu-accent": item.accent } as CSSProperties}
              >
                <GpuSilhouette gpu={item} compact />
                <span>{item.boardDesign.brand} / PROCEDURAL RECONSTRUCTION</span>
              </div>
              <div className="catalog-product-info">
                <span>{item.tier}</span>
                <h3>{item.model}</h3>
                <p>{item.useCase[language]}</p>
                <dl>
                  <div>
                    <dt>CUDA</dt>
                    <dd>{item.cudaCores.toLocaleString("en-US")}</dd>
                  </div>
                  <div>
                    <dt>VRAM</dt>
                    <dd>{item.vram}</dd>
                  </div>
                  <div>
                    <dt>TGP</dt>
                    <dd>{item.tgp} W</dd>
                  </div>
                  <div>
                    <dt>{language === "en" ? "Launch MSRP" : "Стартовая MSRP"}</dt>
                    <dd>${item.launchMsrp}</dd>
                  </div>
                </dl>
                <div className="catalog-product-actions">
                  <Link
                    href={`/explorer?gpu=${item.slug}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {language === "en" ? "Open 3D Lab" : "Открыть 3D Lab"} <span>↗</span>
                  </Link>
                  <Link href={`/geforce/${item.slug}`}>
                    {language === "en" ? "Specifications" : "Характеристики"} <span>↗</span>
                  </Link>
                  <a href={item.buyUrl} target="_blank" rel="noreferrer">
                    {language === "en" ? "Check availability" : "Проверить наличие"}{" "}
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

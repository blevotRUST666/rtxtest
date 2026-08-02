"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { accessedAt, gpus, sharedSpecs } from "@/data/gpus";
import { LazyGpuViewer } from "./LazyGpuViewer";
import { useLanguage } from "./LanguageProvider";

export function GpuLabPage() {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(3);
  const [exploded, setExploded] = useState(false);
  const gpu = gpus[currentIndex];

  const selectGpu = useCallback((index: number) => {
    const nextIndex = (index + gpus.length) % gpus.length;
    setCurrentIndex(nextIndex);
    setExploded(false);

    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("gpu", gpus[nextIndex].slug);
      window.history.replaceState(null, "", url);
    }
  }, []);

  const move = useCallback(
    (direction: -1 | 1) => selectGpu(currentIndex + direction),
    [currentIndex, selectGpu],
  );

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("gpu");
    const requestedIndex = gpus.findIndex((item) => item.slug === requested);
    if (requestedIndex >= 0) {
      queueMicrotask(() => setCurrentIndex(requestedIndex));
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input, select, textarea, [contenteditable='true']")) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [move]);

  const quickSpecs = useMemo(
    () => [
      {
        label: "CUDA CORES",
        value: gpu.cudaCores.toLocaleString("en-US"),
        detail: language === "en" ? "Parallel processing cores" : "Параллельные вычислительные ядра",
      },
      {
        label: "MEMORY",
        value: gpu.vram,
        detail: `${gpu.memoryBus} · ${gpu.bandwidth}`,
      },
      {
        label: "AI ENGINE",
        value: `${gpu.aiTops.toLocaleString("en-US")} TOPS`,
        detail: `${sharedSpecs.tensor} Tensor Cores`,
      },
      {
        label: "RT ENGINE",
        value: `${gpu.rtTflops} TFLOPS`,
        detail: `${sharedSpecs.rt} RT Cores`,
      },
      {
        label: "CLOCK",
        value: gpu.boostClock,
        detail: `${language === "en" ? "Base" : "Базовая"} ${gpu.baseClock}`,
      },
      {
        label: "POWER",
        value: `${gpu.tgp} W`,
        detail: `${gpu.systemPower} W ${language === "en" ? "recommended system" : "рекомендовано для системы"}`,
      },
    ],
    [gpu, language],
  );

  return (
    <main
      id="main"
      className="subpage-main gpu-lab-page"
      style={{ "--gpu-accent": gpu.accent } as CSSProperties}
    >
      <section className="gpu-lab-shell">
        <div className="gpu-lab-masthead">
          <div>
            <span className="gpu-lab-status">
              <i />
              GPU LAB / 360° EXPLORER
            </span>
            <h1>
              {language === "en" ? "THE CARD. UNINTERRUPTED." : "ВИДЕОКАРТА. БЕЗ ОГРАНИЧЕНИЙ."}
            </h1>
          </div>
          <div className="gpu-lab-intro">
            <p>
              {language === "en"
                ? "A dedicated workspace for orbiting four distinct partner-design reconstructions, opening their component layers and checking verified desktop GPU specifications."
                : "Отдельное пространство для вращения четырёх разных реконструкций партнёрских дизайнов, разбора слоёв и просмотра проверенных характеристик настольного GPU."}
            </p>
            <span>
              {language === "en"
                ? "Use ← → on screen or keyboard to switch cards"
                : "Переключайте карты стрелками ← → на экране или клавиатуре"}
            </span>
          </div>
        </div>

        <div className="gpu-lab-workspace">
          <nav className="gpu-lab-index" aria-label={language === "en" ? "Choose GPU" : "Выбрать GPU"}>
            {gpus.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                className={index === currentIndex ? "active" : ""}
                onClick={() => selectGpu(index)}
                aria-current={index === currentIndex}
              >
                <span>0{index + 1}</span>
                <strong>{item.model}</strong>
                <small>{item.boardDesign.brand} / {item.vram.split(" ")[0]} GB</small>
              </button>
            ))}
          </nav>

          <div className="gpu-lab-stage">
            <button
              type="button"
              className="gpu-lab-arrow gpu-lab-arrow-left"
              onClick={() => move(-1)}
              aria-label={language === "en" ? "Previous graphics card" : "Предыдущая видеокарта"}
            >
              <span>←</span>
              <small>{language === "en" ? "PREV" : "НАЗАД"}</small>
            </button>

            <div className="gpu-lab-viewport" aria-live="polite">
              <LazyGpuViewer
                gpu={gpu}
                exploded={exploded}
                onExplodedChange={setExploded}
              />

              <div className="gpu-lab-view-switch" role="group" aria-label={language === "en" ? "Viewer mode" : "Режим просмотра"}>
                <button
                  type="button"
                  className={!exploded ? "active" : ""}
                  onClick={() => setExploded(false)}
                  aria-pressed={!exploded}
                >
                  <span>360°</span>
                  {language === "en" ? "Exterior" : "Снаружи"}
                </button>
                <button
                  type="button"
                  className={exploded ? "active" : ""}
                  onClick={() => setExploded(true)}
                  aria-pressed={exploded}
                >
                  <span>◫</span>
                  {language === "en" ? "Inside / layers" : "Внутри / слои"}
                </button>
              </div>
            </div>

            <button
              type="button"
              className="gpu-lab-arrow gpu-lab-arrow-right"
              onClick={() => move(1)}
              aria-label={language === "en" ? "Next graphics card" : "Следующая видеокарта"}
            >
              <small>{language === "en" ? "NEXT" : "ВПЕРЁД"}</small>
              <span>→</span>
            </button>
          </div>

          <aside className="gpu-lab-specs" aria-label={`${gpu.model} key specifications`}>
            <div className="gpu-lab-product">
              <span>{gpu.tier}</span>
              <small>{gpu.boardDesign.brand} / PARTNER DESIGN</small>
              <h2>{gpu.model}</h2>
              <p>{gpu.tagline[language]}</p>
              <p className="gpu-lab-board-name">{gpu.boardDesign.modelName}</p>
            </div>
            <div className="gpu-lab-spec-list">
              {quickSpecs.map((spec) => (
                <div key={spec.label}>
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                  <small>{spec.detail}</small>
                </div>
              ))}
            </div>
            <div className="gpu-lab-links">
              <Link href={`/geforce/${gpu.slug}`}>
                {language === "en" ? "Full specifications" : "Все характеристики"} <span>↗</span>
              </Link>
              <a href={gpu.sourceUrl} target="_blank" rel="noreferrer">
                {language === "en" ? "Official NVIDIA source" : "Официальный источник NVIDIA"}{" "}
                <span>↗</span>
              </a>
              <a href={gpu.boardDesign.officialUrl} target="_blank" rel="noreferrer">
                {language === "en" ? "Official board-design source" : "Официальный источник дизайна"}{" "}
                <span>↗</span>
              </a>
            </div>
            <small className="gpu-lab-checked">
              {language === "en" ? "Desktop GPU data checked" : "Данные настольного GPU проверены"}{" "}
              {accessedAt}
            </small>
          </aside>
        </div>

        <div className="gpu-lab-anatomy">
          <div>
            <span>01 / {language === "en" ? "ROTATE" : "ВРАЩЕНИЕ"}</span>
            <strong>{language === "en" ? "Inspect every angle" : "Осмотрите со всех сторон"}</strong>
            <p>
              {language === "en"
                ? "Drag with one finger or the mouse. Pinch or scroll to zoom; the camera remains constrained around the card."
                : "Вращайте одним пальцем или мышью. Масштабируйте щипком или колёсиком; камера остаётся возле карты."}
            </p>
          </div>
          <div>
            <span>02 / {language === "en" ? "INSIDE" : "ВНУТРИ"}</span>
            <strong>{language === "en" ? "Open the layer view" : "Откройте разбор слоёв"}</strong>
            <p>
              {language === "en"
                ? "Select “Inside / layers” to separate the shroud, fans, fin stack, heatpipes, PCB, memory and Blackwell GPU."
                : "Выберите «Внутри / слои», чтобы раздвинуть кожух, вентиляторы, радиатор, тепловые трубки, плату, память и GPU Blackwell."}
            </p>
          </div>
          <div>
            <span>03 / {language === "en" ? "VERIFY" : "ПРОВЕРКА"}</span>
            <strong>{language === "en" ? "Specs keep their source" : "Характеристики со ссылкой"}</strong>
            <p>
              {language === "en"
                ? "CUDA cores and engine figures stay tied to NVIDIA’s official desktop GPU source. The exterior identity is separately tied to the board partner’s product page."
                : "CUDA-ядра и показатели GPU привязаны к официальному источнику NVIDIA. Внешний дизайн отдельно связан со страницей партнёрской модели."}
            </p>
          </div>
        </div>

        <div className="gpu-lab-disclaimer">
          <span>ACCURACY / MODEL STATUS</span>
          <p>
            {language === "en"
              ? "Each object is an original procedural reconstruction of the selected ASUS or MSI visual language, built from public product references. No supplied photograph is displayed or bundled. Geometry, materials and internal placement are explanatory—not manufacturer CAD or a measurement-accurate digital twin."
              : "Каждый объект — самостоятельная процедурная реконструкция выбранного визуального языка ASUS или MSI по публичным страницам продуктов. Присланные фотографии не показываются и не входят в проект. Геометрия, материалы и внутреннее расположение пояснительные — это не CAD производителя и не точный цифровой двойник."}
          </p>
        </div>
      </section>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { gpus, sharedSpecs, type Gpu } from "@/data/gpus";
import { useLanguage } from "./LanguageProvider";

type Row = {
  label: { en: string; ru: string };
  value: (gpu: Gpu) => string;
};

const rows: Row[] = [
  { label: { en: "CUDA Cores", ru: "CUDA-ядра" }, value: (gpu) => gpu.cudaCores.toLocaleString("en-US") },
  { label: { en: "Tensor Cores", ru: "Tensor Cores" }, value: () => sharedSpecs.tensor },
  { label: { en: "RT Cores", ru: "RT Cores" }, value: () => sharedSpecs.rt },
  { label: { en: "AI TOPS", ru: "AI TOPS" }, value: (gpu) => gpu.aiTops.toLocaleString("en-US") },
  { label: { en: "RT TFLOPS", ru: "RT TFLOPS" }, value: (gpu) => String(gpu.rtTflops) },
  { label: { en: "Memory", ru: "Память" }, value: (gpu) => gpu.vram },
  { label: { en: "Memory interface", ru: "Шина памяти" }, value: (gpu) => gpu.memoryBus },
  { label: { en: "Memory bandwidth", ru: "Пропускная способность" }, value: (gpu) => gpu.bandwidth },
  { label: { en: "Base / Boost", ru: "Базовая / Boost" }, value: (gpu) => `${gpu.baseClock} / ${gpu.boostClock}` },
  { label: { en: "Total Graphics Power", ru: "Total Graphics Power" }, value: (gpu) => `${gpu.tgp} W` },
  { label: { en: "Required system power", ru: "Мощность системы" }, value: (gpu) => `${gpu.systemPower} W` },
  { label: { en: "Dimensions", ru: "Размеры" }, value: (gpu) => gpu.dimensions },
  { label: { en: "Slots", ru: "Слоты" }, value: (gpu) => gpu.slots },
  { label: { en: "NVENC / NVDEC", ru: "NVENC / NVDEC" }, value: (gpu) => `${gpu.nvenc} / ${gpu.nvdec}` },
  { label: { en: "Launch MSRP (US)", ru: "Стартовая MSRP (США)" }, value: (gpu) => `$${gpu.launchMsrp}` },
  { label: { en: "Broad workload fit", ru: "Общая пригодность" }, value: (gpu) => gpu.tier },
];

export function ComparePage() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(() => gpus.map((gpu) => gpu.slug));
  const active = useMemo(
    () => gpus.filter((gpu) => selected.includes(gpu.slug)),
    [selected],
  );

  const toggle = (slug: string) => {
    setSelected((current) => {
      if (current.includes(slug)) {
        return current.length === 1 ? current : current.filter((item) => item !== slug);
      }
      return [...current, slug].slice(-4);
    });
  };

  return (
    <main id="main" className="subpage-main compare-page">
      <section className="compare-hero">
        <span className="subpage-kicker">GEFORCE / COMPARE</span>
        <h1>
          {language === "en" ? (
            <>
              COMPARE THE
              <br />
              <span>COMPUTE ENVELOPE.</span>
            </>
          ) : (
            <>
              СРАВНИТЕ
              <br />
              <span>ВЫЧИСЛИТЕЛЬНЫЙ ПРОФИЛЬ.</span>
            </>
          )}
        </h1>
        <p>
          {language === "en"
            ? "Select one to four desktop GPUs. Higher compute, memory and power are different trade-offs—not a single universal ranking."
            : "Выберите от одного до четырёх настольных GPU. Вычисления, память и питание — разные компромиссы, а не единый рейтинг."}
        </p>
        <div className="compare-selectors" role="group" aria-label="Select GPUs to compare">
          {gpus.map((gpu) => {
            const checked = selected.includes(gpu.slug);
            return (
              <button
                type="button"
                key={gpu.slug}
                onClick={() => toggle(gpu.slug)}
                className={checked ? "selected" : ""}
                aria-pressed={checked}
              >
                <span className="selector-check">{checked ? "✓" : "+"}</span>
                <span>
                  <small>{gpu.tier}</small>
                  <strong>{gpu.model}</strong>
                </span>
                <i>{gpu.vram.split(" ")[0]} GB</i>
              </button>
            );
          })}
        </div>
      </section>

      <section className="compare-summary">
        <div className="summary-heading">
          <span className="section-index">01 / RELATIVE SCALE</span>
          <h2>{language === "en" ? "COMPUTE, MEMORY, POWER." : "ВЫЧИСЛЕНИЯ, ПАМЯТЬ, ПИТАНИЕ."}</h2>
        </div>
        <div className="compare-bars">
          {active.map((gpu) => (
            <article key={gpu.slug}>
              <div className="compare-bar-head">
                <strong>{gpu.model}</strong>
                <span>{gpu.cudaCores.toLocaleString("en-US")} CUDA</span>
              </div>
              <div className="metric-line">
                <span>{language === "en" ? "CUDA scale" : "Масштаб CUDA"}</span>
                <i><b style={{ width: `${(gpu.cudaCores / 21760) * 100}%` }} /></i>
              </div>
              <div className="metric-line">
                <span>VRAM</span>
                <i><b style={{ width: `${(Number.parseInt(gpu.vram) / 32) * 100}%` }} /></i>
              </div>
              <div className="metric-line power">
                <span>TGP</span>
                <i><b style={{ width: `${(gpu.tgp / 575) * 100}%` }} /></i>
              </div>
            </article>
          ))}
        </div>
        <p className="compare-disclaimer">
          {language === "en"
            ? "Bar lengths normalize official hardware specifications within these four cards. They are not application benchmarks."
            : "Длина полос нормализует официальные аппаратные характеристики среди этих четырёх карт. Это не бенчмарки приложений."}
        </p>
      </section>

      <section className="comparison-table-section">
        <div className="summary-heading">
          <span className="section-index">02 / FULL SPECIFICATION MATRIX</span>
          <h2>{language === "en" ? "READ EVERY DIFFERENCE." : "УВИДЬТЕ КАЖДОЕ ОТЛИЧИЕ."}</h2>
        </div>

        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>{language === "en" ? "Specification" : "Характеристика"}</th>
                {active.map((gpu) => (
                  <th key={gpu.slug}>
                    <small>{gpu.tier}</small>
                    <strong>{gpu.model}</strong>
                    <Link href={`/geforce/${gpu.slug}`}>
                      {language === "en" ? "Open" : "Открыть"} ↗
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label.en}>
                  <th scope="row">{row.label[language]}</th>
                  {active.map((gpu) => (
                    <td key={gpu.slug}>{row.value(gpu)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mobile-compare-stack">
          {active.map((gpu) => (
            <article key={gpu.slug}>
              <header>
                <span>{gpu.tier}</span>
                <h3>{gpu.model}</h3>
                <Link href={`/geforce/${gpu.slug}`}>3D ↗</Link>
              </header>
              <dl>
                {rows.map((row) => (
                  <div key={row.label.en}>
                    <dt>{row.label[language]}</dt>
                    <dd>{row.value(gpu)}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="comparison-cta">
        <div>
          <span className="section-index">03 / NEXT STEP</span>
          <h2>{language === "en" ? "CHECK THE CURRENT MARKET." : "ПРОВЕРЬТЕ ТЕКУЩИЙ РЫНОК."}</h2>
          <p>
            {language === "en"
              ? "Launch MSRP is historical product context. The shop section sends you to official availability sources without pretending to be a checkout."
              : "Стартовая MSRP — исторический контекст продукта. Раздел покупки ведёт к официальным источникам наличия и не имитирует оформление заказа."}
          </p>
        </div>
        <Link className="button button-primary" href="/shop">
          {language === "en" ? "Open shop guide" : "Открыть гид по покупке"} →
        </Link>
      </section>
    </main>
  );
}

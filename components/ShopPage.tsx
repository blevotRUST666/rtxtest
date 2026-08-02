"use client";

import Link from "next/link";
import { useState } from "react";
import { accessedAt, gpus } from "@/data/gpus";
import { useLanguage } from "./LanguageProvider";

const regions = [
  { id: "us", label: "United States", note: "USD launch MSRP shown" },
  { id: "eu", label: "European Union", note: "Check local VAT-inclusive pricing" },
  { id: "se", label: "Sweden", note: "Check SEK pricing at an official retailer" },
] as const;

export function ShopPage() {
  const { language } = useLanguage();
  const [region, setRegion] = useState<(typeof regions)[number]["id"]>("us");
  const activeRegion = regions.find((item) => item.id === region) ?? regions[0];

  return (
    <main id="main" className="subpage-main shop-page">
      <section className="shop-hero">
        <span className="subpage-kicker">GEFORCE / BUYING GUIDE</span>
        <h1>
          {language === "en" ? (
            <>
              CHOOSE THE GPU.
              <br />
              <span>VERIFY THE MARKET.</span>
            </>
          ) : (
            <>
              ВЫБЕРИТЕ GPU.
              <br />
              <span>ПРОВЕРЬТЕ РЫНОК.</span>
            </>
          )}
        </h1>
        <p>
          {language === "en"
            ? "This concept does not process payments or claim live inventory. It gives you verified launch context, system requirements and official outbound links."
            : "Этот концепт не принимает платежи и не заявляет о наличии в реальном времени. Он показывает проверенный стартовый контекст, требования к системе и официальные внешние ссылки."}
        </p>
        <div className="region-control">
          <label htmlFor="region">{language === "en" ? "Shopping region" : "Регион покупки"}</label>
          <select id="region" value={region} onChange={(event) => setRegion(event.target.value as typeof region)}>
            {regions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
          <span>{activeRegion.note}</span>
        </div>
      </section>

      <section className="shop-products">
        {gpus.map((gpu, index) => (
          <article key={gpu.slug} className="shop-product">
            <div className="shop-product-index">0{index + 1}</div>
            <div className="shop-product-title">
              <span>{gpu.tier}</span>
              <h2>{gpu.model}</h2>
              <p>{gpu.useCase[language]}</p>
            </div>
            <div className="shop-product-fit">
              <div>
                <span>VRAM</span>
                <strong>{gpu.vram}</strong>
              </div>
              <div>
                <span>TGP</span>
                <strong>{gpu.tgp} W</strong>
              </div>
              <div>
                <span>{language === "en" ? "SYSTEM POWER" : "МОЩНОСТЬ СИСТЕМЫ"}</span>
                <strong>{gpu.systemPower} W</strong>
              </div>
            </div>
            <div className="shop-product-price">
              <span>{language === "en" ? "US LAUNCH MSRP" : "СТАРТОВАЯ MSRP В США"}</span>
              <strong>${gpu.launchMsrp}</strong>
              <small>
                {region === "us"
                  ? language === "en"
                    ? "Historical launch price; not live inventory."
                    : "Историческая стартовая цена; не текущее наличие."
                  : language === "en"
                    ? "Do not convert directly; taxes and regional pricing differ."
                    : "Не переводите напрямую в другую валюту: налоги и региональные цены отличаются."}
              </small>
            </div>
            <div className="shop-product-actions">
              <a className="button button-primary" href={gpu.buyUrl} target="_blank" rel="noreferrer">
                {language === "en" ? "Check current price" : "Проверить текущую цену"} ↗
              </a>
              <Link className="button button-ghost" href={`/geforce/${gpu.slug}`}>
                {language === "en" ? "3D + specs" : "3D + характеристики"}
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="purchase-checklist">
        <div>
          <span className="section-index">02 / BEFORE YOU BUY</span>
          <h2>{language === "en" ? "VERIFY THE COMPLETE SYSTEM." : "ПРОВЕРЬТЕ ВСЮ СИСТЕМУ."}</h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <div>
              <strong>{language === "en" ? "Physical clearance" : "Физические размеры"}</strong>
              <p>
                {language === "en"
                  ? "Partner cards can be longer, taller or thicker than NVIDIA’s reference specifications."
                  : "Партнёрские карты могут быть длиннее, выше или толще референсных спецификаций NVIDIA."}
              </p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <strong>{language === "en" ? "Power delivery" : "Питание"}</strong>
              <p>
                {language === "en"
                  ? "Check PSU capacity, connector type, cable routing and the requirements of the complete system."
                  : "Проверьте мощность PSU, тип разъёма, прокладку кабеля и требования всей системы."}
              </p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <strong>{language === "en" ? "Actual workload" : "Реальная задача"}</strong>
              <p>
                {language === "en"
                  ? "For local AI, VRAM capacity can matter more than a headline compute figure. For games, check independent benchmarks for your settings."
                  : "Для локального AI объём VRAM может быть важнее общей вычислительной цифры. Для игр смотрите независимые тесты с вашими настройками."}
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="shop-integrity-note">
        <span>DATA / {accessedAt}</span>
        <p>
          {language === "en"
            ? "No stock state is shown because this site has no official commerce API. Every purchase button leaves this concept for NVIDIA’s marketplace."
            : "Статус наличия не показан, потому что у сайта нет официального commerce API. Каждая кнопка покупки переводит с концепта на площадку NVIDIA."}
        </p>
        <Link href="/compare">{language === "en" ? "Compare before buying" : "Сравнить перед покупкой"} →</Link>
      </section>
    </main>
  );
}

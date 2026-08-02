"use client";

import Link from "next/link";
import { accessedAt } from "@/data/gpus";
import { useLanguage } from "./LanguageProvider";

export function SiteFooter() {
  const { language } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="footer-wordmark">NVIDIA / RTX 50</div>
          <p>
            {language === "en"
              ? "An independent interaction and product-design study."
              : "Независимое исследование интерактивного и продуктового дизайна."}
          </p>
        </div>
        <div className="footer-links">
          <Link href="/compare">{language === "en" ? "Compare" : "Сравнение"}</Link>
          <Link href="/technologies">{language === "en" ? "Technologies" : "Технологии"}</Link>
          <Link href="/shop">{language === "en" ? "Shop" : "Покупка"}</Link>
          <a href="https://www.nvidia.com/en-us/geforce/" target="_blank" rel="noreferrer">
            NVIDIA.com ↗
          </a>
        </div>
      </div>
      <div className="footer-legal">
        <p>
          Unofficial design concept. NVIDIA, GeForce and related trademarks
          belong to NVIDIA Corporation.
        </p>
        <p>
          {language === "en" ? "Specifications checked" : "Характеристики проверены"}:{" "}
          {accessedAt}
        </p>
      </div>
    </footer>
  );
}

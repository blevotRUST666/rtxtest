"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siNvidia } from "simple-icons";
import { useLanguage } from "./LanguageProvider";

const links = [
  { href: "/#series", en: "RTX 50 Series", ru: "RTX 50 Series" },
  { href: "/explorer", en: "3D Lab ↗", ru: "3D Lab ↗", newTab: true },
  { href: "/technologies", en: "Technologies", ru: "Технологии" },
  { href: "/compare", en: "Compare", ru: "Сравнение" },
  { href: "/shop", en: "Shop", ru: "Покупка" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        {language === "en" ? "Skip to content" : "Перейти к содержимому"}
      </a>
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="NVIDIA RTX concept home">
          <span className="brand-chip official-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="presentation">
              <path d={siNvidia.path} />
            </svg>
          </span>
          <span className="brand-name">NVIDIA</span>
          <span className="brand-divider" />
          <span className="brand-series">GEFORCE RTX</span>
        </Link>

        <nav
          id="primary-navigation"
          className={open ? "nav-links is-open" : "nav-links"}
          aria-label={language === "en" ? "Primary navigation" : "Основная навигация"}
        >
          {links.map((link) => {
            const active =
              link.href.startsWith("/#")
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                target={link.newTab ? "_blank" : undefined}
                rel={link.newTab ? "noreferrer" : undefined}
                className={active ? "nav-link active" : "nav-link"}
                onClick={() => setOpen(false)}
              >
                {link[language]}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions">
          <div className="language-switch" aria-label="Language">
            <button
              type="button"
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
            <button
              type="button"
              className={language === "ru" ? "active" : ""}
              onClick={() => setLanguage("ru")}
              aria-pressed={language === "ru"}
            >
              RU
            </button>
          </div>
          <button
            type="button"
            className="menu-toggle"
            aria-label={
              open
                ? language === "en"
                  ? "Close menu"
                  : "Закрыть меню"
                : language === "en"
                  ? "Open menu"
                  : "Открыть меню"
            }
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

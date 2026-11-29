"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/language-provider";
import { LOCALE_LABELS } from "@/lib/i18n-home";
import type { Locale } from "@/lib/i18n-home";

// Your logo file, placed in the /public folder
const LOGO_SRC = "/logo.png";

const LOCALES: Locale[] = ["en", "fr", "ar"];
// Order must match the order of these sections on the page
const NAV_IDS = ["home", "how-it-works", "for-teachers", "contact"] as const;

export default function Navbar() {
  const { t, locale, setLocale } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current: string = NAV_IDS[0];
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = NAV_IDS[NAV_IDS.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const links = [
    { id: "home", label: t("home.navHome") },
    { id: "how-it-works", label: t("home.navHow") },
    { id: "for-teachers", label: t("home.navTeachers") },
    { id: "contact", label: t("home.navContact") },
  ];

  return (
    <header className="header">
      <div className="nav-container">
        <Link className="brand" href="/" aria-label="Mynalingo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_SRC} alt="Mynalingo" />
        </Link>

        <nav
          className={menuOpen ? "main-nav open" : "main-nav"}
          aria-label="Main navigation"
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "active" : undefined}
              aria-current={active === l.id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <div className="mobile-auth">
            <Link className="text-button" href="/login">
              {t("home.login")}
            </Link>
            <Link className="button button-dark button-small" href="/register">
              {t("home.register")}
            </Link>
          </div>
        </nav>

        <div className="nav-actions">
          <label className="language-select">
            <span className="sr-only">Language</span>
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
            >
              {LOCALES.map((l) => (
                <option key={l} value={l}>
                  {LOCALE_LABELS[l]}
                </option>
              ))}
            </select>
          </label>
          <Link className="text-button" href="/login">
            {t("home.login")}
          </Link>
          <Link className="button button-dark button-small" href="/register">
            {t("home.register")}
          </Link>
        </div>

        <button
          className={menuOpen ? "menu-toggle open" : "menu-toggle"}
          type="button"
          aria-expanded={menuOpen}
          aria-label={t("home.menu")}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
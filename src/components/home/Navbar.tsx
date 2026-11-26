"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/app/language-provider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { t } = useLanguage();
  const [user, setUser] = useState<{ fullName: string; role: string } | null>(null);
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {}
    }
    setMounted(true);
  }, []);

  function handleLogout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    setUser(null);
    setMobileOpen(false);
  }

  const links = [
    { href: "#how-it-works", label: t("home.navHow") },
    { href: "#teachers", label: t("home.navTeachers") },
    { href: "#podcasts", label: t("home.navPodcasts") },
    { href: "#games", label: t("home.navGames") },
    { href: "/faq", label: t("home.navFaq") },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-myna-charcoal/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-myna-yellow flex items-center justify-center overflow-hidden border border-myna-charcoal/20">
            <img src="/myna-logo.png" alt="Myna Lingo" className="w-full h-full object-cover" />
          </div>
          <span className="font-display font-bold text-lg text-myna-charcoal hidden sm:inline">
            MYNA LINGO
          </span>
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-myna-charcoal/70">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-myna-charcoal transition">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />

          {mounted && (
            <>
              {user ? (
                <>
                  <a
                    href="/student"
                    className="hidden sm:inline px-4 py-2 rounded-full text-sm font-medium text-myna-charcoal hover:bg-myna-yellow/30 transition"
                  >
                    {t("home.hi")}, {user.fullName.split(" ")[0]}
                  </a>
                  <button
                    onClick={handleLogout}
                    className="hidden sm:inline px-4 py-2 rounded-full text-sm font-medium text-myna-charcoal hover:bg-myna-yellow/30 transition"
                  >
                    {t("home.logOut")}
                  </button>
                </>
              ) : (
                <>
                  <a
                    href="/login"
                    className="hidden sm:inline px-4 py-2 rounded-full text-sm font-medium text-myna-charcoal hover:bg-myna-yellow/30 transition"
                  >
                    {t("home.logIn")}
                  </a>
                  <a
                    href="/register"
                    className="hidden sm:inline px-5 py-2 rounded-full text-sm font-semibold bg-myna-orange text-white hover:bg-myna-orange/90 transition"
                  >
                    {t("home.signUp")}
                  </a>
                </>
              )}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="md:hidden p-2 rounded-lg text-myna-charcoal hover:bg-myna-yellow/30 transition"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </>
          )}
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-myna-charcoal/10 bg-cream px-6 py-4 space-y-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-myna-charcoal/80 hover:bg-myna-yellow/30 transition"
            >
              {l.label}
            </a>
          ))}

          {mounted && (
            <div className="pt-3 mt-2 border-t border-myna-charcoal/10 space-y-1">
              {user ? (
                <>
                  <a
                    href="/student"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm font-semibold text-myna-charcoal hover:bg-myna-yellow/30 transition"
                  >
                    {t("home.hi")}, {user.fullName.split(" ")[0]}
                  </a>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-start px-3 py-2 rounded-lg text-sm font-semibold text-myna-charcoal hover:bg-myna-yellow/30 transition"
                  >
                    {t("home.logOut")}
                  </button>
                </>
              ) : (
                <>
                  <a
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm font-semibold text-myna-charcoal hover:bg-myna-yellow/30 transition"
                  >
                    {t("home.logIn")}
                  </a>
                  <a
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm font-semibold bg-myna-orange text-white text-center"
                  >
                    {t("home.signUp")}
                  </a>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE;
  const contactAddress = process.env.NEXT_PUBLIC_CONTACT_ADDRESS;
  const hasContact = Boolean(contactEmail || contactPhone || contactAddress);

  return (
    <footer className="bg-myna-charcoal text-myna-cream px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div
          className={
            hasContact
              ? "grid gap-10 md:grid-cols-3"
              : "grid gap-10 md:grid-cols-2"
          }
        >
          {/* Brand + tagline */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-myna-yellow flex items-center justify-center overflow-hidden">
                <img
                  src="/myna-logo.png"
                  alt="Myna Lingo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-bold">MYNA LINGO</span>
            </Link>
            <p className="text-sm text-myna-cream/60 mt-3 max-w-xs leading-relaxed">
              {t("home.footerTagline")}
            </p>
          </div>

          {/* Legal links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-myna-cream/50 mb-3">
              {t("footer.legal")}
            </p>
            <ul className="space-y-2 text-sm text-myna-cream/70">
              <li>
                <Link href="/terms" className="hover:text-white transition">
                  {t("legal.termsTitle")}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white transition"
                >
                  {t("legal.privacyTitle")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact — rendered only when at least one env var is set */}
          {hasContact && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-myna-cream/50 mb-3">
                {t("footer.contactTitle")}
              </p>
              <ul className="space-y-2 text-sm text-myna-cream/70">
                {contactEmail && (
                  <li>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="hover:text-white transition break-all"
                    >
                      {contactEmail}
                    </a>
                  </li>
                )}
                {contactPhone && (
                  <li>
                    <a
                      href={`tel:${contactPhone}`}
                      className="hover:text-white transition"
                    >
                      {contactPhone}
                    </a>
                  </li>
                )}
                {contactAddress && (
                  <li className="leading-relaxed whitespace-pre-line">
                    {contactAddress}
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-10 pt-6 border-t border-myna-cream/10 text-xs text-myna-cream/40 text-center md:text-end">
          {t("home.footerRights", { year })}
        </div>
      </div>
    </footer>
  );
}
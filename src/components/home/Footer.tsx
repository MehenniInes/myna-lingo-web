"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";

// Your logo file, placed in the /public folder
const LOGO_SRC = "/logo.png";
// TODO: replace with your real contact email
const CONTACT_EMAIL = "contact@your-domain.com";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer" id="contact">
      <div className="page-container footer-grid">
        <div className="footer-brand">
          <Link className="brand" href="/" aria-label="Mynalingo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_SRC} alt="Mynalingo" />
          </Link>
          <p>{t("home.footerTagline")}</p>
        </div>
        <div className="footer-links">
          <h3>{t("home.footerExplore")}</h3>
          <a href="#how-it-works">{t("home.navHow")}</a>
          <a href="#for-teachers">{t("home.navTeachers")}</a>
          <Link href="/find-teacher">{t("home.findTeacher")}</Link>
          <Link href="/faq">{t("home.navFaq")}</Link>
        </div>
        <div className="footer-links">
          <h3>{t("home.footerContact")}</h3>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <div className="footer-links">
          <h3>{t("home.footerLegal")}</h3>
          <Link href="/terms">{t("home.terms")}</Link>
          <Link href="/privacy">{t("home.privacy")}</Link>
        </div>
      </div>
      <div className="page-container footer-bottom">
        <span>{t("home.footerRights", { year: new Date().getFullYear() })}</span>
        <span>{t("home.footerSlogan")}</span>
      </div>
    </footer>
  );
}
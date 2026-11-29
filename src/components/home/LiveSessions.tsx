"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";
import Arrow from "./Arrow";

export default function LiveSessions() {
  const { t } = useLanguage();

  return (
    <section className="section live-learning-section" id="live-lessons">
      <div className="page-container">
        <div className="live-learning-heading" data-reveal>
          <div>
            <p className="eyebrow light">{t("home.sessionsEyebrow")}</p>
            <h2>{t("home.sessionsTitle")}</h2>
          </div>
          <div>
            <p>{t("home.sessionsBody")}</p>
            <Link className="button button-cream" href="/find-teacher">
              {t("home.sessionsCta")} <Arrow />
            </Link>
          </div>
        </div>

        <div className="live-session-grid">
          <article className="live-session-card chat-session" data-reveal>
            <div className="session-card-copy">
              <span className="session-number">01</span>
              <p className="session-label">{t("home.chatLabel")}</p>
              <h3>{t("home.chatTitle")}</h3>
              <p>{t("home.chatBody")}</p>
            </div>
            <div className="chat-preview" aria-hidden="true">
              <span className="preview-label">{t("home.previewChat")}</span>
              <div className="message message-teacher">
                <i />
                <span>{t("home.chatMsg1")}</span>
              </div>
              <div className="message message-learner">
                <span>{t("home.chatMsg2")}</span>
              </div>
              <div className="typing-row">
                <span />
                <span />
                <span />
              </div>
            </div>
          </article>

          <article
            className="live-session-card call-session"
            data-reveal
            style={{ animationDelay: "0.12s" }}
          >
            <div className="session-card-copy">
              <span className="session-number">02</span>
              <p className="session-label">{t("home.callLabel")}</p>
              <h3>{t("home.callTitle")}</h3>
              <p>{t("home.callBody")}</p>
            </div>
            <div className="call-preview" aria-hidden="true">
              <span className="preview-label">{t("home.previewCall")}</span>
              <div className="call-orbit">
                <span className="call-monogram">MN</span>
                <i className="call-wave wave-one" />
                <i className="call-wave wave-two" />
              </div>
              <div className="sound-bars">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <p>{t("home.callProgress")}</p>
            </div>
          </article>
        </div>

        <div className="availability-note" data-reveal>
          <span className="availability-pulse" />
          <p>{t("home.availNote")}</p>
          <Link className="inline-link inline-link-light" href="/find-teacher">
            {t("home.viewTeachers")} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
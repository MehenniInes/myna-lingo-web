"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useLanguage } from "@/app/language-provider";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function ForgotPasswordPage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api("/auth/forgot-password", {
        method: "POST",
        body: { email },
      });
    } catch {
      // Swallowed on purpose: backend always returns the generic
      // "If this email exists..." message, so surfacing errors here would let
      // an attacker distinguish registered vs. unregistered emails (or probe
      // the endpoint). The success state is shown regardless.
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  }

  return (
    <main className="min-h-screen bg-cream px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 gap-4 flex-wrap">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-myna-yellow">
              <span className="font-display text-lg font-bold text-myna-charcoal">M</span>
            </div>
            <span className="font-display text-lg font-bold text-myna-charcoal tracking-wide">
              MYNALINGO
            </span>
          </Link>
          <LanguageSwitcher />
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-sm p-8">
            <div className="mb-8">
              <h1 className="font-display text-3xl font-bold text-myna-charcoal">
                {t("fp.title")}
              </h1>
              <p className="text-myna-charcoal/60 text-sm mt-1">
                {t("fp.subtitle")}
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl bg-myna-orange/10 px-4 py-4 text-start text-sm font-semibold text-myna-charcoal">
                {t("fp.success")}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-start text-xs font-bold uppercase tracking-wider text-myna-orange"
                  >
                    {t("login.email")}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-myna-charcoal/20 bg-white px-4 py-3 text-start text-sm font-medium text-myna-charcoal outline-none transition placeholder:text-myna-charcoal/40 hover:border-myna-charcoal/30 focus:border-myna-orange focus:ring-2 focus:ring-myna-orange/30"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 rounded-full bg-myna-orange text-white font-semibold text-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? t("fp.submitting") : t("fp.submit")}
                </button>
              </form>
            )}

            <p className="mt-6 text-center text-sm text-myna-charcoal/60">
              <Link
                href="/login"
                className="font-semibold text-myna-orange hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-myna-orange focus-visible:ring-offset-2"
              >
                {t("fp.backToLogin")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
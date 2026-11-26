"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { useLanguage } from "@/app/language-provider";
import LanguageSwitcher from "@/components/LanguageSwitcher";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const token = searchParams.get("token") ?? "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Redirect to /login after showing the success message for a beat.
  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => router.push("/login"), 2000);
    return () => clearTimeout(timer);
  }, [success, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (newPassword.length < 6) {
      setError(t("rp.errShort"));
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(t("rp.errMismatch"));
      return;
    }

    setLoading(true);
    try {
      await api("/auth/reset-password", {
        method: "POST",
        body: { token, newPassword },
      });
      setSuccess(true);
    } catch {
      // Backend returns one generic message for missing/expired/used tokens,
      // and any 400 from this endpoint means the token is unusable.
      setError(t("rp.errInvalid"));
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <div className="bg-white rounded-3xl shadow-sm p-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-myna-charcoal">
            {t("rp.title")}
          </h1>
        </div>
        <div className="rounded-2xl bg-myna-orange/10 px-4 py-4 text-start text-sm font-semibold text-myna-orange">
          {t("rp.missingToken")}
        </div>
        <p className="mt-6 text-center text-sm text-myna-charcoal/60">
          <Link
            href="/login"
            className="font-semibold text-myna-orange hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-myna-orange focus-visible:ring-offset-2"
          >
            {t("rp.backToLogin")}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm p-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-myna-charcoal">
          {t("rp.title")}
        </h1>
        <p className="text-myna-charcoal/60 text-sm mt-1">{t("rp.subtitle")}</p>
      </div>

      {success ? (
        <div className="rounded-2xl bg-myna-orange/10 px-4 py-4 text-start text-sm font-semibold text-myna-charcoal">
          {t("rp.success")}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="newPassword"
              className="mb-2 block text-start text-xs font-bold uppercase tracking-wider text-myna-orange"
            >
              {t("rp.newPassword")}
            </label>
            <div className="relative">
              <input
                id="newPassword"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-2xl border border-myna-charcoal/20 bg-white px-4 py-3 pe-20 text-start text-sm font-medium text-myna-charcoal outline-none transition placeholder:text-myna-charcoal/40 hover:border-myna-charcoal/30 focus:border-myna-orange focus:ring-2 focus:ring-myna-orange/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-xs font-semibold text-myna-charcoal/60 transition hover:text-myna-charcoal"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-start text-xs font-bold uppercase tracking-wider text-myna-orange"
            >
              {t("rp.confirmPassword")}
            </label>
            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-2xl border border-myna-charcoal/20 bg-white px-4 py-3 text-start text-sm font-medium text-myna-charcoal outline-none transition placeholder:text-myna-charcoal/40 hover:border-myna-charcoal/30 focus:border-myna-orange focus:ring-2 focus:ring-myna-orange/30"
            />
          </div>

          {error && (
            <div className="rounded-2xl bg-myna-orange/10 px-4 py-3 text-start text-sm font-semibold text-myna-orange">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 rounded-full bg-myna-orange text-white font-semibold text-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? t("rp.submitting") : t("rp.submit")}
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-myna-charcoal/60">
        <Link
          href="/login"
          className="font-semibold text-myna-orange hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-myna-orange focus-visible:ring-offset-2"
        >
          {t("rp.backToLogin")}
        </Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  const { t } = useLanguage();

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
          <Suspense
            fallback={
              <div className="bg-white rounded-3xl shadow-sm p-8 text-center text-sm text-myna-charcoal/60">
                {t("common.loading")}
              </div>
            }
          >
            <ResetPasswordForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
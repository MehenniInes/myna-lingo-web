"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { useLanguage } from "@/app/language-provider";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("accessToken")) {
      const stored = localStorage.getItem("user");
      const u = stored ? JSON.parse(stored) : null;
      if (u?.role === "STUDENT") router.push("/student");
      else if (u?.role === "PARENT") router.push("/parent");
      else if (u?.role === "TEACHER") router.push("/teacher");
      else if (u?.role === "ADMIN") router.push("/admin");
      else router.push("/");
    } else {
      setChecking(false);
    }
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await api<{ accessToken: string; user: any }>("/auth/login", {
        method: "POST",
        body: { email, password },
      });

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "STUDENT") router.push("/student");
      else if (data.user.role === "PARENT") router.push("/parent");
      else if (data.user.role === "TEACHER") router.push("/teacher");
      else if (data.user.role === "ADMIN") router.push("/admin");
      else router.push("/");
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return <main className="min-h-screen flex items-center justify-center">{t("login.loggingIn")}</main>;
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
                {t("login.welcomeBack")}
              </h1>
              <p className="text-myna-charcoal/60 text-sm mt-1">
                Continue your language-learning journey.
              </p>
            </div>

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

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-start text-xs font-bold uppercase tracking-wider text-myna-orange"
                >
                  {t("login.password")}
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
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

              {error && (
                <div className="rounded-2xl bg-myna-orange/10 px-4 py-3 text-start text-sm font-semibold text-myna-orange">
                  {error}
                </div>
              )}

              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-myna-orange hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-myna-orange focus-visible:ring-offset-2"
                >
                  {t("login.forgotPassword")}
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 rounded-full bg-myna-orange text-white font-semibold text-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? t("login.loggingIn") : `${t("login.logIn")} →`}
              </button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-myna-charcoal/10" />
              <span className="text-xs font-semibold uppercase tracking-wider text-myna-charcoal/40">
                or
              </span>
              <div className="h-px flex-1 bg-myna-charcoal/10" />
            </div>

            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 px-5 py-2 rounded-full border border-myna-charcoal/20 text-sm font-semibold text-myna-charcoal hover:bg-cream"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-myna-charcoal/20 text-xs font-bold">
                G
              </span>
              Continue with Google
            </button>

            <p className="mt-6 text-center text-sm text-myna-charcoal/60">
              {t("login.noAccount")}{" "}
              <Link
                href="/register"
                className="font-semibold text-myna-orange hover:underline"
              >
                {t("login.signUp")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
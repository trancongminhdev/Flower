"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { SocialAuthButtons } from "./social-auth-buttons";

type AuthMode = "login" | "register" | "forgot";
type ErrorKey =
  | "fullNameRequired"
  | "identifierRequiredForgot"
  | "identifierRequired"
  | "identifierInvalid"
  | "passwordRequired"
  | "passwordMinLength";

interface FormErrors {
  fullName?: ErrorKey;
  identifier?: ErrorKey;
  password?: ErrorKey;
}

type BannerState =
  | { type: "login"; value: string }
  | { type: "register"; value: string }
  | { type: "forgot"; value: string }
  | { type: "social"; value: "Google" | "Facebook" };

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
  return emailRegex.test(trimmed) || phoneRegex.test(trimmed.replace(/\s+/g, ""));
}

export function LoginForm() {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");

  const [mode, setMode] = useState<AuthMode>("login");
  const [fullName, setFullName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [banner, setBanner] = useState<BannerState | null>(null);

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setErrors({});
    setBanner(null);
    setShowPassword(false);
  }

  function clearFieldError(field: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      return { ...prev, [field]: undefined };
    });
  }

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};

    if (mode === "register" && fullName.trim().length < 2) {
      nextErrors.fullName = "fullNameRequired";
    }

    if (!identifier.trim()) {
      nextErrors.identifier =
        mode === "forgot" ? "identifierRequiredForgot" : "identifierRequired";
    } else if (!isValidEmailOrPhone(identifier)) {
      nextErrors.identifier = "identifierInvalid";
    }

    if (mode !== "forgot") {
      if (!password) {
        nextErrors.password = "passwordRequired";
      } else if (password.length < 6) {
        nextErrors.password = "passwordMinLength";
      }
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBanner(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const submittedIdentifier = identifier.trim();
    const submittedFullName = fullName.trim();

    window.setTimeout(() => {
      setIsSubmitting(false);

      if (mode === "login") {
        setBanner({ type: "login", value: submittedIdentifier });
      } else if (mode === "register") {
        setBanner({ type: "register", value: submittedFullName });
      } else {
        setBanner({ type: "forgot", value: submittedIdentifier });
      }
    }, 850);
  }

  function handleSocialSelect(provider: "Google" | "Facebook") {
    setErrors({});
    setBanner({ type: "social", value: provider });
  }

  function resolveBannerContent(state: BannerState) {
    if (state.type === "login") {
      return {
        tone: "success" as const,
        title: t("banners.loginSuccessTitle"),
        description: t("banners.loginSuccessDesc", { value: state.value }),
      };
    }
    if (state.type === "register") {
      return {
        tone: "success" as const,
        title: t("banners.registerSuccessTitle"),
        description: t("banners.registerSuccessDesc", { value: state.value }),
      };
    }
    if (state.type === "forgot") {
      return {
        tone: "info" as const,
        title: t("banners.forgotInfoTitle"),
        description: t("banners.forgotInfoDesc", { value: state.value }),
      };
    }
    return {
      tone: "info" as const,
      title: t("banners.socialTitle", { provider: state.value }),
      description: t("banners.socialDesc", { provider: state.value }),
    };
  }

  const current = {
    title: t(`modes.${mode}.title`),
    subtitle: t(`modes.${mode}.subtitle`),
    cta: t(`modes.${mode}.cta`),
  };

  const resolvedBanner = banner ? resolveBannerContent(banner) : null;

  return (
    <div className="w-full max-w-102.5 mx-auto">
      <div className="mb-7 animate-fade-up">
        {mode === "forgot" && (
          <button
            type="button"
            onClick={() => switchMode("login")}
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-rose-primary transition-colors hover:text-rose-primary-hover cursor-pointer"
          >
            <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
              <path
                d="M12.5 5L7.5 10L12.5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {t("backToLogin")}
          </button>
        )}
        <h1 className="font-display text-[32px] sm:text-[34px] font-semibold leading-[1.15] tracking-tight text-plum-ink">
          {current.title}
        </h1>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-plum-muted">
          {current.subtitle}
        </p>
      </div>

      {resolvedBanner && (
        <div
          role="status"
          aria-live="polite"
          className={`mb-5 flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm animate-fade-up ${
            resolvedBanner.tone === "success"
              ? "border-rose-border-strong bg-rose-tint text-plum-ink"
              : "border-rose-border bg-[#FFF9FB] text-plum-ink"
          }`}
        >
          <span
            className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rose-primary text-white"
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5">
              <path
                d="M3.5 8.2L6.6 11.2L12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-rose-deep">{resolvedBanner.title}</p>
            <p className="mt-0.5 text-[13px] leading-snug text-plum-body">
              {resolvedBanner.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBanner(null)}
            aria-label={tCommon("closeNotification")}
            className="shrink-0 rounded-lg p-1 text-plum-muted transition-colors hover:bg-rose-soft hover:text-plum-ink cursor-pointer"
          >
            <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4 animate-fade-up-delayed">
        {mode === "register" && (
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-[13px] font-medium text-plum-body"
            >
              {t("fields.fullNameLabel")}
            </label>
            <div className="relative">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-plum-muted"
                aria-hidden="true"
              >
                <svg viewBox="0 0 20 20" fill="none" className="size-4.5">
                  <circle cx="10" cy="6.8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="M3.8 16.5C4.5 13.7 7 12.2 10 12.2C13 12.2 15.5 13.7 16.2 16.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  clearFieldError("fullName");
                }}
                placeholder={t("fields.fullNamePlaceholder")}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                className={`h-12 w-full rounded-xl border bg-[#FDF8FA] pl-11 pr-4 text-[14.5px] text-plum-ink placeholder:text-[#A98A99] transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.fullName
                    ? "border-[#D93B6E] focus:border-[#D93B6E] focus:ring-[#E84C88]/15"
                    : "border-rose-border hover:border-rose-border-strong focus:border-rose-primary focus:ring-rose-primary/15"
                }`}
              />
            </div>
            {errors.fullName && (
              <p id="fullName-error" className="mt-1.5 text-[12.5px] font-medium text-[#C82E61]">
                {t(`errors.${errors.fullName}`)}
              </p>
            )}
          </div>
        )}

        <div>
          <label
            htmlFor="identifier"
            className="mb-1.5 block text-[13px] font-medium text-plum-body"
          >
            {t("fields.identifierLabel")}
          </label>
          <div className="relative">
            <span
              className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-plum-muted"
              aria-hidden="true"
            >
              <svg viewBox="0 0 20 20" fill="none" className="size-4.5">
                <rect
                  x="2.5"
                  y="4.2"
                  width="15"
                  height="11.6"
                  rx="2.4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M3.3 5.4L9.2 10.1C9.67 10.48 10.33 10.48 10.8 10.1L16.7 5.4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <input
              id="identifier"
              name="identifier"
              type="text"
              inputMode="email"
              autoComplete="username"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                clearFieldError("identifier");
              }}
              placeholder={t("fields.identifierPlaceholder")}
              aria-invalid={Boolean(errors.identifier)}
              aria-describedby={errors.identifier ? "identifier-error" : undefined}
              className={`h-12 w-full rounded-xl border bg-[#FDF8FA] pl-11 pr-4 text-[14.5px] text-plum-ink placeholder:text-[#A98A99] transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4 ${
                errors.identifier
                  ? "border-[#D93B6E] focus:border-[#D93B6E] focus:ring-[#E84C88]/15"
                  : "border-rose-border hover:border-rose-border-strong focus:border-rose-primary focus:ring-rose-primary/15"
              }`}
            />
          </div>
          {errors.identifier && (
            <p id="identifier-error" className="mt-1.5 text-[12.5px] font-medium text-[#C82E61]">
              {t(`errors.${errors.identifier}`)}
            </p>
          )}
        </div>

        {mode !== "forgot" && (
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="password"
                className="block text-[13px] font-medium text-plum-body"
              >
                {t("fields.passwordLabel")}
              </label>
              {mode === "login" && (
                <button
                  type="button"
                  onClick={() => switchMode("forgot")}
                  className="text-[12.5px] font-medium text-rose-primary transition-colors hover:text-rose-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-primary rounded cursor-pointer"
                >
                  {t("fields.forgotPassword")}
                </button>
              )}
            </div>
            <div className="relative">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-plum-muted"
                aria-hidden="true"
              >
                <svg viewBox="0 0 20 20" fill="none" className="size-4.5">
                  <rect
                    x="4"
                    y="9"
                    width="12"
                    height="8"
                    rx="2.2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M6.8 9V6.8C6.8 5.03 8.23 3.6 10 3.6C11.77 3.6 13.2 5.03 13.2 6.8V9"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError("password");
                }}
                placeholder={
                  mode === "login"
                    ? t("fields.passwordPlaceholderLogin")
                    : t("fields.passwordPlaceholderRegister")
                }
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "password-error" : undefined}
                className={`h-12 w-full rounded-xl border bg-[#FDF8FA] pl-11 pr-11 text-[14.5px] text-plum-ink placeholder:text-[#A98A99] transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.password
                    ? "border-[#D93B6E] focus:border-[#D93B6E] focus:ring-[#E84C88]/15"
                    : "border-rose-border hover:border-rose-border-strong focus:border-rose-primary focus:ring-rose-primary/15"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? t("fields.hidePassword") : t("fields.showPassword")}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-plum-muted transition-colors hover:text-rose-primary focus-visible:outline-2 focus-visible:outline-rose-primary cursor-pointer"
              >
                {showPassword ? (
                  <svg viewBox="0 0 20 20" fill="none" className="size-4.5" aria-hidden="true">
                    <path
                      d="M3.2 3.2L16.8 16.8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M8.5 5.1C9 5 9.5 4.9 10 4.9C13.7 4.9 16.5 7.4 17.8 10C17.2 11.2 16.3 12.3 15.1 13.2M12.3 12.4C11.7 12.9 10.9 13.2 10 13.2C8.2 13.2 6.8 11.8 6.8 10C6.8 9.1 7.1 8.3 7.6 7.7M5.1 6.7C3.8 7.6 2.8 8.7 2.2 10C3.5 12.6 6.3 15.1 10 15.1C11 15.1 11.9 14.9 12.7 14.6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 20 20" fill="none" className="size-4.5" aria-hidden="true">
                    <path
                      d="M2.2 10C3.5 7.4 6.3 4.9 10 4.9C13.7 4.9 16.5 7.4 17.8 10C16.5 12.6 13.7 15.1 10 15.1C6.3 15.1 3.5 12.6 2.2 10Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <circle cx="10" cy="10" r="2.7" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && (
              <p id="password-error" className="mt-1.5 text-[12.5px] font-medium text-[#C82E61]">
                {t(`errors.${errors.password}`)}
              </p>
            )}
          </div>
        )}

        {mode === "login" && (
          <div className="pt-0.5">
            <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
              <span className="relative flex size-4.5 items-center justify-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="peer sr-only"
                />
                <span className="size-4.5 rounded-md border border-rose-border-strong bg-white transition-all duration-150 peer-checked:border-rose-primary peer-checked:bg-rose-primary peer-focus-visible:ring-4 peer-focus-visible:ring-rose-primary/20" />
                <svg
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute size-3 text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100"
                >
                  <path
                    d="M2.8 7.2L5.6 10L11.2 4.2"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-[13.5px] text-plum-body">{t("fields.rememberMe")}</span>
            </label>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#EF5B96] via-[#E84C88] to-[#D63875] px-5 text-[15px] font-semibold text-white shadow-rose-button transition-all duration-200 hover:-translate-y-0.5 hover:brightness-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-primary active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="size-4.5 animate-spin"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  className="opacity-30"
                />
                <path
                  d="M21 12a9 9 0 0 0-9-9"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
              <span>{t("submitting")}</span>
            </>
          ) : (
            <>
              <span>{current.cta}</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path
                  d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </>
          )}
        </button>

        {mode !== "forgot" && (
          <>
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-rose-border/85" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3.5 text-[12.5px] font-medium text-plum-muted">
                  {t("divider")}
                </span>
              </div>
            </div>

            <SocialAuthButtons onSelect={handleSocialSelect} disabled={isSubmitting} />
          </>
        )}
      </form>

      <p className="mt-7 text-center text-[13.5px] text-plum-muted">
        {mode === "login" ? (
          <>
            {t("footer.noAccount")}{" "}
            <button
              type="button"
              onClick={() => switchMode("register")}
              className="font-semibold text-rose-primary underline-offset-4 transition-colors hover:text-rose-primary-hover hover:underline cursor-pointer"
            >
              {t("footer.registerNow")}
            </button>
          </>
        ) : mode === "register" ? (
          <>
            {t("footer.hasAccount")}{" "}
            <button
              type="button"
              onClick={() => switchMode("login")}
              className="font-semibold text-rose-primary underline-offset-4 transition-colors hover:text-rose-primary-hover hover:underline cursor-pointer"
            >
              {t("footer.login")}
            </button>
          </>
        ) : (
          <>
            {t("footer.rememberPassword")}{" "}
            <button
              type="button"
              onClick={() => switchMode("login")}
              className="font-semibold text-rose-primary underline-offset-4 transition-colors hover:text-rose-primary-hover hover:underline cursor-pointer"
            >
              {t("footer.loginNow")}
            </button>
          </>
        )}
      </p>
    </div>
  );
}

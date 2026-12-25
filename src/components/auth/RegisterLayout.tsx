"use client";

import Image from "next/image";
import arrowRightIcon from "@public/images/auth/icon/arrow-right.svg";
import checkBadgeIcon from "@public/images/auth/icon/check-badge.svg";
import closeIcon from "@public/images/auth/icon/close.svg";
import lockIcon from "@public/images/auth/icon/lock.svg";
import mailIcon from "@public/images/auth/icon/mail.svg";
import spinnerIcon from "@public/images/auth/icon/spinner.svg";
import userIcon from "@public/images/auth/icon/user.svg";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useTranslations } from "next-intl";
import { SocialAuthButtons } from "./SocialAuthButtons";
import { InputForm } from "@/components/common/hook-form";
import {
  BannerType,
  RegisterFormValues,
  OnSwitchMode,
} from "@/shared/type/auth.type";

export function RegisterLayout({
  onSwitchMode,
}: {
  onSwitchMode: OnSwitchMode;
}) {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [banner, setBanner] = useState<BannerType | null>(null);

  const schema = yup.object({
    fullName: yup.string().min(2, t("errors.fullNameRequired")),
    identifier: yup
      .string()
      .required(t("errors.identifierRequired"))
      .test("identifierFormat", t("errors.identifierInvalid"), (value) =>
        value
          ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ||
            /^(0|\+84)[0-9]{9,10}$/.test(value.replace(/\s+/g, ""))
          : false,
      ),
    password: yup
      .string()
      .required(t("errors.passwordRequired"))
      .min(6, t("errors.passwordMinLength")),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(schema) as unknown as Resolver<RegisterFormValues>,
    defaultValues: { fullName: "", identifier: "", password: "" },
    mode: "onChange",
  });

  function handleSocialSelect() {
    clearErrors();
    setBanner("social");
  }

  const onSubmit = () => {
    setBanner(null);
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setBanner("register");
    }, 850);
  };

  const current = {
    title: t("modes.register.title"),
    subtitle: t("modes.register.subtitle"),
    cta: t("modes.register.cta"),
  };

  const resolvedBanner = banner
    ? banner === "register"
      ? {
          tone: "success" as const,
          title: t("banners.registerSuccessTitle"),
          description: t("banners.registerSuccessDesc"),
        }
      : {
          tone: "info" as const,
          title: t("banners.socialTitle"),
          description: t("banners.socialDesc"),
        }
    : null;

  return (
    <div className="w-full max-w-102.5 mx-auto">
      <div className="mb-7 animate-fade-up">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-plum-ink">
          {current.title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-plum-muted">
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
              : "border-rose-border bg-rose-cream text-plum-ink"
          }`}
        >
          <span
            className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rose-primary text-white"
            aria-hidden="true"
          >
            <Image src={checkBadgeIcon} width={16} height={16} alt="" aria-hidden="true" className="size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-rose-deep">
              {resolvedBanner.title}
            </p>
            <p className="mt-0.5 text-sm leading-snug text-plum-body">
              {resolvedBanner.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBanner(null)}
            aria-label={tCommon("closeNotification")}
            className="shrink-0 rounded-lg p-1 text-plum-muted transition-colors hover:bg-rose-soft hover:text-plum-ink cursor-pointer"
          >
            <Image src={closeIcon} width={16} height={16} alt="" aria-hidden="true" className="size-4" />
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-4 animate-fade-up-delayed"
      >
        <InputForm
          name="fullName"
          label={t("fields.fullNameLabel")}
          placeholder={t("fields.fullNamePlaceholder")}
          autoComplete="name"
          required
          prefix={
            <Image src={userIcon} width={16} height={16} alt="" aria-hidden="true" className="size-4.5" />
          }
          register={register}
          errors={errors}
        />

        <InputForm
          name="identifier"
          label={t("fields.identifierLabel")}
          placeholder={t("fields.identifierPlaceholder")}
          inputMode="email"
          autoComplete="username"
          required
          prefix={
            <Image src={mailIcon} width={16} height={16} alt="" aria-hidden="true" className="size-4.5" />
          }
          register={register}
          errors={errors}
        />

        <InputForm
          name="password"
          label={t("fields.passwordLabel")}
          type="password"
          autoComplete="new-password"
          placeholder={t("fields.passwordPlaceholderRegister")}
          prefix={
            <Image src={lockIcon} width={16} height={16} alt="" aria-hidden="true" className="size-4.5" />
          }
          register={register}
          errors={errors}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-rose-cta-from via-rose-cta-via to-rose-cta-to px-5 text-sm font-semibold text-white shadow-rose-button transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-primary active:translate-y-0 active:scale-95 disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Image src={spinnerIcon} width={16} height={16} alt="" aria-hidden="true" className="size-4.5 animate-spin" />
              <span>{t("submitting")}</span>
            </>
          ) : (
            <>
              <span>{current.cta}</span>
              <Image src={arrowRightIcon} width={16} height={16} alt="" aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-rose-border/85" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-3.5 text-xs font-medium text-plum-muted">
              {t("divider")}
            </span>
          </div>
        </div>

        <SocialAuthButtons
          onSelect={handleSocialSelect}
          disabled={isSubmitting}
        />
      </form>

      <p className="mt-7 text-center text-sm text-plum-muted">
        {t("footer.hasAccount")}{" "}
        <button
          type="button"
          onClick={() => onSwitchMode("login")}
          className="font-semibold text-rose-primary underline-offset-4 transition-colors hover:text-rose-primary-hover hover:underline cursor-pointer"
        >
          {t("footer.login")}
        </button>
      </p>
    </div>
  );
}

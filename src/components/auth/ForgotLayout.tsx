"use client";

import Image from "next/image";
import arrowRightIcon from "@public/images/auth/icon/arrow-right.svg";
import backArrowIcon from "@public/images/auth/icon/back-arrow.svg";
import checkBadgeIcon from "@public/images/auth/icon/check-badge.svg";
import mailIcon from "@public/images/auth/icon/mail.svg";
import spinnerIcon from "@public/images/auth/icon/spinner.svg";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useTranslations } from "next-intl";
import { InputForm } from "@/components/common/hook-form";
import {
  BannerType,
  ForgotFormValues,
  OnSwitchMode,
} from "@/shared/type/auth.type";

export function ForgotLayout({
  onSwitchMode,
}: {
  onSwitchMode: OnSwitchMode;
}) {
  const t = useTranslations("auth");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [banner, setBanner] = useState<BannerType | null>(null);

  const schema = yup.object({
    identifier: yup
      .string()
      .required(t("errors.identifierRequiredForgot"))
      .test("identifierFormat", t("errors.identifierInvalid"), (value) =>
        value
          ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ||
            /^(0|\+84)[0-9]{9,10}$/.test(value.replace(/\s+/g, ""))
          : false,
      ),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotFormValues>({
    resolver: yupResolver(schema) as unknown as Resolver<ForgotFormValues>,
    defaultValues: { identifier: "" },
    mode: "onChange",
  });

  const onSubmit = () => {
    setBanner(null);
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setBanner("forgot");
    }, 850);
  };

  const current = {
    title: t("modes.forgot.title"),
    subtitle: t("modes.forgot.subtitle"),
    cta: t("modes.forgot.cta"),
  };

  const resolvedBanner = banner
    ? {
        tone: "info" as const,
        title: t("banners.forgotInfoTitle"),
        description: t("banners.forgotInfoDesc"),
      }
    : null;

  return (
    <div className="w-full max-w-102.5 mx-auto">
      <div className="mb-7 animate-fade-up">
        <button
          type="button"
          onClick={() => onSwitchMode("login")}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-rose-primary transition-colors hover:text-rose-primary-hover cursor-pointer"
        >
          <Image src={backArrowIcon} width={16} height={16} alt="" aria-hidden="true" className="size-4" />
          {t("backToLogin")}
        </button>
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
          className="mb-5 flex items-start gap-3 rounded-2xl border border-rose-border bg-rose-cream px-4 py-3.5 text-sm animate-fade-up text-plum-ink"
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
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-4 animate-fade-up-delayed"
      >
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
      </form>

      <p className="mt-7 text-center text-sm text-plum-muted">
        {t("footer.rememberPassword")}{" "}
        <button
          type="button"
          onClick={() => onSwitchMode("login")}
          className="font-semibold text-rose-primary underline-offset-4 transition-colors hover:text-rose-primary-hover hover:underline cursor-pointer"
        >
          {t("footer.loginNow")}
        </button>
      </p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { InputForm } from "@/components/common/hook-form";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/home/icon/arrow-right.svg";
import checkIcon from "@public/images/home/icon/check.svg";

type NewsletterFormValues = {
  email: string;
};

export function NewsletterForm() {
  const t = useTranslations("home.newsletter.form");
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewsletterFormValues>({
    defaultValues: { email: "" },
  });

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-3 rounded-2xl border border-rose-border bg-rose-tint px-5 py-4 text-sm text-rose-deep"
      >
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-rose-primary shadow-sm">
          <MaskIcon src={checkIcon} className="size-4" />
        </span>
        <p>{t("success")}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(() => setSubmitted(true))}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <label htmlFor="email" className="sr-only">
        {t("emailLabel")}
      </label>
      <div className="flex-1">
        <InputForm<NewsletterFormValues>
          name="email"
          label=""
          variant="pill"
          type="email"
          autoComplete="email"
          required
          placeholder={t("emailPlaceholder")}
          register={register}
          errors={errors}
        />
      </div>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-rose-cta-from via-rose-cta-via to-rose-cta-to px-6 text-sm font-semibold text-white shadow-rose-button transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
      >
        {t("submit")}
        <MaskIcon src={arrowRightIcon} className="size-4" />
      </button>
    </form>
  );
}

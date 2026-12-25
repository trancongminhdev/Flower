"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { InputForm, SelectForm, TextareaForm } from "@/components/common/hook-form";
import { MaskIcon } from "@/components/common/MaskIcon";
import checkIcon from "@public/images/home/icon/check.svg";

const occasions = [
  "birthday",
  "wedding",
  "anniversary",
  "opening",
  "other",
] as const;

type ContactFormValues = {
  name: string;
  phone: string;
  occasion: (typeof occasions)[number];
  message: string;
};

export function ContactForm() {
  const t = useTranslations("home.contact.form");
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: "",
      phone: "",
      occasion: "birthday",
      message: "",
    },
  });

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-rose-border bg-rose-cream px-6 py-12 text-center"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-rose-soft text-rose-primary">
          <MaskIcon src={checkIcon} className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-2xl font-semibold text-plum-ink">
            {t("successTitle")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-plum-body">
            {t("successDescription")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="inline-flex h-11 items-center justify-center rounded-full border border-rose-primary px-5 text-sm font-semibold text-rose-primary transition-colors hover:bg-rose-tint cursor-pointer"
        >
          {t("sendAnother")}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(() => setSubmitted(true))}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <InputForm<ContactFormValues>
          name="name"
          label={t("nameLabel")}
          type="text"
          required
          placeholder={t("namePlaceholder")}
          register={register}
          errors={errors}
        />
        <InputForm<ContactFormValues>
          name="phone"
          label={t("phoneLabel")}
          type="tel"
          required
          placeholder={t("phonePlaceholder")}
          register={register}
          errors={errors}
        />
      </div>

      <SelectForm<ContactFormValues>
        name="occasion"
        label={t("occasionLabel")}
        register={register}
        errors={errors}
      >
        {occasions.map((occasion) => (
          <option key={occasion} value={occasion}>
            {t(`occasions.${occasion}`)}
          </option>
        ))}
      </SelectForm>

      <TextareaForm<ContactFormValues>
        name="message"
        label={t("messageLabel")}
        rows={4}
        required
        placeholder={t("messagePlaceholder")}
        register={register}
        errors={errors}
      />

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-rose-cta-from via-rose-cta-via to-rose-cta-to px-6 text-sm font-semibold text-white shadow-rose-button transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
      >
        {t("submit")}
      </button>
    </form>
  );
}

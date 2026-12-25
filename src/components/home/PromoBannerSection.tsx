import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n";
import { PINK_BOUQUET } from "@/shared/constants/images";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/home/icon/arrow-right.svg";
import checkIcon from "@public/images/home/icon/check.svg";

const benefitKeys = [
  "orderMinimum",
  "freeDelivery",
  "handwrittenCard",
] as const;

export default async function PromoBannerSection() {
  const t = await getTranslations("home.promo");

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-4xl bg-linear-to-br from-rose-deep via-rose-primary to-rose-light p-8 text-white shadow-floral-lift sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-20 size-72 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-plum-deep/30 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wide text-white ring-1 ring-white/25">
                {t("badge")}
              </span>
              <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {t("title")}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                {t("description")}
              </p>

              <ul className="mt-6 space-y-3 text-sm text-white/90">
                {benefitKeys.map((key) => (
                  <li key={key} className="flex items-center gap-3">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/20">
                      <MaskIcon src={checkIcon} className="size-3.5" />
                    </span>
                    {t(`benefits.${key}`)}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/collections"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-rose-deep shadow-sm transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  {t("cta")}
                  <MaskIcon src={arrowRightIcon} className="size-4" />
                </Link>
                <p className="text-xs text-white/70">{t("note")}</p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rotate-3 rounded-4xl border border-white/20"
              />
              <div className="relative aspect-4/5 overflow-hidden rounded-3xl border-4 border-white/25 bg-rose-soft shadow-2xl">
                <Image
                  src={PINK_BOUQUET}
                  alt={t("imageAlt")}
                  fill
                  sizes="(max-width: 1024px) 80vw, 380px"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute -left-4 top-6 rounded-2xl bg-white px-4 py-3 text-center text-rose-deep shadow-floral-card">
                <p className="font-display text-2xl font-semibold leading-none">
                  {t("discount")}
                </p>
                <p className="mt-1 text-xs font-medium text-plum-muted">
                  {t("discountLabel")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

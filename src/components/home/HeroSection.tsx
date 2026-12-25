import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n";
import { PINK_BOUQUET } from "@/shared/constants/images";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/home/icon/arrow-right.svg";
import flowerIcon from "@public/images/home/icon/flower.svg";
import sparklesIcon from "@public/images/home/icon/sparkles.svg";
import titleUnderlineIcon from "@public/images/home/icon/title-underline.svg";
import truckIcon from "@public/images/home/icon/truck.svg";

export default async function HeroSection() {
  const t = await getTranslations("home.hero");

  const stats = [
    {
      value: t("stats.delivered.value"),
      label: t("stats.delivered.label"),
    },
    {
      value: t("stats.rating.value"),
      label: t("stats.rating.label"),
    },
    {
      value: t("stats.experience.value"),
      label: t("stats.experience.label"),
    },
  ];

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-rose-blush/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-rose-soft/70 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div className="max-w-xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-border bg-white/90 px-4 py-2 text-xs font-semibold tracking-wide text-rose-deep shadow-sm backdrop-blur">
            <MaskIcon src={sparklesIcon} className="size-3.5 text-rose-primary" />
            {t("badge")}
          </div>

          <h1 className="mt-6 font-display text-4xl font-medium leading-tight tracking-tight text-plum-ink sm:text-5xl xl:text-6xl">
            {t("titleLine1")}
            <span className="relative mt-1 block italic text-rose-primary">
              {t("titleLine2")}
              <Image
                src={titleUnderlineIcon}
                alt=""
                aria-hidden="true"
                width={300}
                height={12}
                className="absolute -bottom-2 left-0 h-3 w-full"
              />
            </span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-plum-body sm:text-lg">
            {t("description")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/collections"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-rose-cta-from via-rose-cta-via to-rose-cta-to px-7 text-sm font-semibold text-white shadow-rose-button transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              {t("ctaPrimary")}
              <MaskIcon src={arrowRightIcon} className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-rose-border-strong bg-white/80 px-7 text-sm font-semibold text-plum-ink transition-colors duration-200 hover:border-rose-primary hover:bg-white hover:text-rose-deep cursor-pointer"
            >
              {t("ctaSecondary")}
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-rose-border/70 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-semibold tracking-tight text-plum-ink">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-plum-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative isolate mx-auto w-full max-w-md animate-fade-up-delayed lg:max-w-lg">
          <div
            aria-hidden="true"
            className="absolute inset-8 -z-10 rotate-6 rounded-4xl bg-linear-to-br from-rose-soft to-rose-blush/70"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-8 -left-6 -z-10 size-44 rounded-full bg-rose-blush/50 blur-2xl"
          />

          <div className="relative aspect-3/4 overflow-hidden rounded-4xl border border-white/80 bg-rose-soft shadow-floral-lift">
            <Image
              src={PINK_BOUQUET}
              alt={t("imageAlt")}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 90vw, 500px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-plum-deep/30 via-transparent to-transparent"
            />
          </div>

          <div className="absolute left-3 top-6 z-10 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-floral-card backdrop-blur sm:-left-6">
            <span className="flex size-10 items-center justify-center rounded-xl bg-rose-tint text-rose-primary">
              <MaskIcon src={flowerIcon} className="size-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-plum-ink">
                {t("fresh.title")}
              </p>
              <p className="mt-0.5 text-xs text-plum-muted">
                {t("fresh.description")}
              </p>
            </div>
          </div>

          <div className="absolute bottom-6 right-3 z-10 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-floral-card backdrop-blur sm:-right-6">
            <span className="flex size-10 items-center justify-center rounded-xl bg-rose-tint text-rose-primary">
              <MaskIcon src={truckIcon} className="size-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-plum-ink">
                {t("delivery.title")}
              </p>
              <p className="mt-0.5 text-xs text-plum-muted">
                {t("delivery.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

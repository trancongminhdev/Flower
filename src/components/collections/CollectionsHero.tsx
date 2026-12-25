import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n";
import { PINK_BOUQUET } from "@/shared/constants/images";
import { MaskIcon } from "@/components/common/MaskIcon";
import chevronRightIcon from "@public/images/collections/icon/chevron-right.svg";
import flowerIcon from "@public/images/collections/icon/flower.svg";
import sparklesIcon from "@public/images/collections/icon/sparkles.svg";

export async function CollectionsHero() {
  const t = await getTranslations("collections");

  const stats = [
    {
      value: t("hero.stats.designsValue"),
      label: t("hero.stats.designsLabel"),
    },
    {
      value: t("hero.stats.freshValue"),
      label: t("hero.stats.freshLabel"),
    },
    {
      value: t("hero.stats.deliveryValue"),
      label: t("hero.stats.deliveryLabel"),
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-rose-border/60 bg-rose-tint py-10 sm:py-14 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-6 size-72 rounded-full bg-rose-blush/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-rose-soft/70 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label={t("hero.breadcrumbAria")} className="flex items-center gap-1.5 text-xs font-medium text-plum-muted sm:text-sm">
          <Link href="/" className="transition-colors hover:text-rose-primary">
            {t("hero.breadcrumbHome")}
          </Link>
          <MaskIcon src={chevronRightIcon} className="size-3.5 text-rose-border-strong" />
          <span aria-current="page" className="text-plum-ink">
            {t("hero.breadcrumbCurrent")}
          </span>
        </nav>

        <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-16">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-border bg-white/90 px-4 py-2 text-xs font-semibold tracking-wide text-rose-deep shadow-sm backdrop-blur">
              <MaskIcon src={sparklesIcon} className="size-3.5 text-rose-primary" />
              {t("hero.eyebrow")}
            </span>

            <h1 className="mt-5 font-display text-4xl font-medium leading-tight tracking-tight text-plum-ink sm:text-5xl xl:text-6xl">
              {t("hero.title")}
              <span className="mt-1 block italic text-rose-primary">
                {t("hero.titleAccent")}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-plum-body sm:text-base">
              {t("hero.description")}
            </p>

            <div className="mt-8 grid max-w-lg grid-cols-3 divide-x divide-rose-border/80 rounded-2xl border border-rose-border/80 bg-white/80 px-2 py-4 shadow-sm backdrop-blur">
              {stats.map((stat) => (
                <div key={stat.label} className="px-3 text-center">
                  <p className="font-display text-2xl font-semibold tracking-tight text-rose-deep sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-2xs leading-snug text-plum-muted sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative isolate mx-auto w-full max-w-lg animate-fade-up-delayed">
            <div
              aria-hidden="true"
              className="absolute inset-6 -z-10 rotate-3 rounded-4xl bg-linear-to-br from-rose-soft to-rose-blush/70"
            />
            <div className="relative aspect-4/3 overflow-hidden rounded-4xl border border-white/80 bg-rose-soft shadow-floral-lift sm:aspect-16/11">
              <Image
                src={PINK_BOUQUET}
                alt={t("hero.imageAlt")}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-plum-deep/45 via-transparent to-transparent"
              />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-rose-deep shadow-sm backdrop-blur">
                <MaskIcon src={flowerIcon} className="size-3.5 text-rose-primary" />
                {t("hero.atelierBadge")}
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/40 bg-white/90 p-3.5 shadow-floral-card backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-xs">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-rose-tint text-rose-primary">
                  <MaskIcon src={flowerIcon} className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-plum-ink">
                    {t("hero.sealTitle")}
                  </p>
                  <p className="mt-0.5 text-xs text-plum-muted">
                    {t("hero.sealSubtitle")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

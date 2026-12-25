import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n";
import { PINK_BOUQUET } from "@/shared/constants/images";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/home/icon/arrow-right.svg";
import checkIcon from "@public/images/home/icon/check.svg";
import flowerIcon from "@public/images/home/icon/flower.svg";

const commitmentKeys = ["fresh", "artisan", "onTime"] as const;

export default async function AboutSection() {
  const t = await getTranslations("home.about");

  return (
    <section
      id="cau-chuyen"
      className="scroll-mt-28 overflow-hidden bg-rose-tint py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative isolate mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -left-6 -top-6 -z-10 size-40 rounded-full bg-rose-blush/50 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -right-6 -z-10 size-56 rounded-4xl bg-white/70"
          />
          <div className="relative aspect-4/5 overflow-hidden rounded-4xl border border-white/80 bg-rose-soft shadow-floral-lift">
            <Image
              src={PINK_BOUQUET}
              alt={t("imageAlt")}
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-plum-deep/25 via-transparent to-transparent"
            />
          </div>

          <div className="absolute left-4 top-5 rounded-full border border-white/80 bg-white/90 px-4 py-1.5 text-xs font-semibold text-rose-deep shadow-sm backdrop-blur sm:-left-5">
            {t("since")}
          </div>

          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-white/80 bg-white px-4 py-3 shadow-floral-card sm:-right-5">
            <span className="flex size-11 items-center justify-center rounded-xl bg-rose-tint text-rose-primary">
              <MaskIcon src={flowerIcon} className="size-5" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold leading-none text-plum-ink">
                {t("statValue")}
              </p>
              <p className="mt-1 text-xs text-plum-muted">{t("statLabel")}</p>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />

          <p className="mt-6 text-sm leading-relaxed text-plum-body sm:text-base">
            {t("paragraph")}
          </p>

          <ul className="mt-7 space-y-3">
            {commitmentKeys.map((key) => (
              <li
                key={key}
                className="flex items-start gap-3 text-sm leading-relaxed text-plum-body"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-rose-primary shadow-sm">
                  <MaskIcon src={checkIcon} className="size-3.5" />
                </span>
                {t(`commitments.${key}`)}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-rose-primary bg-white px-7 text-sm font-semibold text-rose-primary transition-colors duration-200 hover:bg-rose-soft cursor-pointer"
            >
              {t("cta")}
              <MaskIcon src={arrowRightIcon} className="size-4" />
            </Link>
            <p className="text-xs text-plum-muted">{t("note")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

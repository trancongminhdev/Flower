import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n";
import { PINK_BOUQUET } from "@/shared/constants/images";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/home/icon/arrow-right.svg";
import arrowUpRightIcon from "@public/images/home/icon/arrow-up-right.svg";
import flowerIcon from "@public/images/home/icon/flower.svg";
import giftIcon from "@public/images/home/icon/gift.svg";
import heartIcon from "@public/images/home/icon/heart.svg";
import leafIcon from "@public/images/home/icon/leaf.svg";
import ringsIcon from "@public/images/home/icon/rings.svg";
import sparklesIcon from "@public/images/home/icon/sparkles.svg";

const categories = [
  {
    key: "wedding",
    icon: ringsIcon,
    position: "object-top",
    span: "lg:col-span-2",
  },
  {
    key: "birthday",
    icon: giftIcon,
    position: "object-center",
    span: "",
  },
  {
    key: "opening",
    icon: sparklesIcon,
    position: "object-bottom",
    span: "",
  },
  {
    key: "mother",
    icon: flowerIcon,
    position: "object-center",
    span: "",
  },
  {
    key: "anniversary",
    icon: heartIcon,
    position: "object-top",
    span: "lg:col-span-2",
  },
  {
    key: "condolence",
    icon: leafIcon,
    position: "object-bottom",
    span: "",
  },
] as const;

export default async function CategoriesSection() {
  const t = await getTranslations("home.categories");

  return (
    <section
      id="dip-tang"
      className="relative isolate scroll-mt-28 overflow-hidden bg-plum-deep py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 size-80 rounded-full bg-rose-primary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-10 size-96 rounded-full bg-rose-light/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
          action={
            <Link
              href="/collections"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-rose-light hover:bg-white/10"
            >
              {t("viewAll")}
              <MaskIcon src={arrowRightIcon} className="size-4" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-60">
          {categories.map((category) => (
            <Link
              key={category.key}
              href="/collections"
              className={`group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-plum-ink p-6 transition-colors duration-300 hover:border-rose-light/50 lg:min-h-0 ${category.span}`}
            >
              <Image
                src={PINK_BOUQUET}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`object-cover opacity-60 transition-opacity duration-300 group-hover:opacity-80 ${category.position}`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-plum-deep via-plum-deep/55 to-plum-deep/10"
              />

              <span className="relative inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                <MaskIcon src={category.icon} className="size-3.5 text-rose-light" />
                {t(`items.${category.key}.count`)}
              </span>
              <h3 className="relative mt-3 font-display text-2xl font-medium text-white sm:text-3xl">
                {t(`items.${category.key}.label`)}
              </h3>
              <p className="relative mt-1.5 text-sm text-rose-soft/75">
                {t(`items.${category.key}.description`)}
              </p>
              <span className="relative mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-rose-light">
                {t("viewCollection")}
                <MaskIcon src={arrowUpRightIcon} className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

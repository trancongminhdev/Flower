import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/collections/icon/arrow-right.svg";
import flowerIcon from "@public/images/collections/icon/flower.svg";
import sparklesIcon from "@public/images/collections/icon/sparkles.svg";

export async function CollectionsCta() {
  const t = await getTranslations("collections.cta");

  return (
    <section className="bg-rose-canvas py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-4xl bg-linear-to-br from-rose-deep via-rose-primary to-rose-light p-8 text-white shadow-floral-lift sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-20 size-72 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-plum-deep/30 blur-3xl"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wide text-white ring-1 ring-white/25">
                <MaskIcon src={sparklesIcon} className="size-3.5" />
                {t("eyebrow")}
              </span>
              <h2 className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                {t("title")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {t("description")}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href={{ pathname: "/", hash: "lien-he" }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-rose-deep shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                <MaskIcon src={flowerIcon} className="size-4" />
                {t("primary")}
              </Link>
              <Link
                href={{ pathname: "/collections", hash: "collection-grid" }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/70 hover:bg-white/20"
              >
                {t("secondary")}
                <MaskIcon src={arrowRightIcon} className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

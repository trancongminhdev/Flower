"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/shared/i18n";
import { PINK_BOUQUET } from "@/shared/constants/images";
import { formatPrice, type Product } from "@/shared/data/products";
import { MaskIcon } from "@/components/common/MaskIcon";
import heartIcon from "@public/images/common/icon/heart.svg";
import starIcon from "@public/images/common/icon/star.svg";

const positionClass = {
  top: "object-top",
  center: "object-center",
  bottom: "object-bottom",
} as const;

const toneClass = {
  rose: "bg-rose-soft/50",
  cream: "bg-rose-cream",
  blush: "bg-rose-blush/30",
  tint: "bg-rose-tint",
} as const;

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const t = useTranslations("home.products");
  const locale = useLocale();
  const [wishlisted, setWishlisted] = useState(false);

  const productHref = `/collections/${product.id}`;
  const title = t(`${product.key}.title`);
  const category = t(`${product.key}.category`);
  const badge = product.badge ? t(`${product.key}.badge`) : null;
  const price = formatPrice(product.price, locale);
  const oldPrice = product.oldPrice
    ? formatPrice(product.oldPrice, locale)
    : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-rose-border/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose-border-strong hover:shadow-floral-card">
      <div
        className={`relative aspect-square overflow-hidden ${toneClass[product.tone]}`}
      >
        <Image
          src={PINK_BOUQUET}
          alt={title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${positionClass[product.position]}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-plum-deep/15 via-transparent to-transparent"
        />
        <Link
          href={productHref}
          aria-label={t("card.viewAria", { title })}
          className="absolute inset-0"
        />
        {badge && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-rose-deep shadow-sm backdrop-blur">
            {badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => setWishlisted((value) => !value)}
          aria-label={t("card.wishlistAria", { title })}
          aria-pressed={wishlisted}
          className={`absolute top-3 right-3 z-10 inline-flex size-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-colors cursor-pointer ${
            wishlisted
              ? "text-rose-primary"
              : "text-plum-body hover:bg-white hover:text-rose-primary"
          }`}
        >
          <MaskIcon src={heartIcon} className="size-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-plum-muted">
          {category}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-plum-ink sm:text-xl">
          <Link
            href={productHref}
            className="transition-colors hover:text-rose-primary"
          >
            {title}
          </Link>
        </h3>
        <div className="mt-2 flex items-center gap-1.5 text-xs text-plum-muted">
          <MaskIcon src={starIcon} className="size-3.5 text-rose-primary" />
          <span className="font-semibold text-plum-ink">{product.rating}</span>
          <span aria-hidden="true">·</span>
          <span>{t("card.sold", { count: product.sold })}</span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3 border-t border-rose-border/60 pt-3.5">
          <div className="flex flex-col">
            {oldPrice && (
              <span className="text-xs text-plum-muted line-through">
                {oldPrice}
              </span>
            )}
            <span className="text-lg font-bold text-rose-primary sm:text-xl">
              {price}
            </span>
          </div>
          <Link
            href={productHref}
            className="inline-flex h-9 items-center justify-center rounded-full bg-rose-tint px-4 text-xs font-semibold text-rose-deep transition-colors hover:bg-rose-primary hover:text-white sm:h-10 sm:px-5"
          >
            {t("card.choose")}
          </Link>
        </div>
      </div>
    </article>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/shared/i18n";
import { PINK_BOUQUET } from "@/shared/constants/images";
import { formatPrice, type Product } from "@/shared/data/products";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/collections/icon/arrow-right.svg";
import checkIcon from "@public/images/collections/icon/check.svg";
import chevronDownIcon from "@public/images/collections/icon/chevron-down.svg";
import chevronRightIcon from "@public/images/collections/icon/chevron-right.svg";
import flowerIcon from "@public/images/collections/icon/flower.svg";
import heartIcon from "@public/images/collections/icon/heart.svg";
import heartFilledIcon from "@public/images/collections/icon/heart-filled.svg";
import leafIcon from "@public/images/collections/icon/leaf.svg";
import minusIcon from "@public/images/collections/icon/minus.svg";
import plusIcon from "@public/images/collections/icon/plus.svg";
import shieldIcon from "@public/images/collections/icon/shield.svg";
import shoppingBagIcon from "@public/images/collections/icon/shopping-bag.svg";
import starIcon from "@public/images/collections/icon/star.svg";
import truckIcon from "@public/images/collections/icon/truck.svg";

const galleryViews = [
  {
    position: "object-top",
    tone: "bg-rose-soft/50",
    labelKey: "detail.viewToneTop",
  },
  {
    position: "object-center",
    tone: "bg-rose-cream",
    labelKey: "detail.viewToneCenter",
  },
  {
    position: "object-bottom",
    tone: "bg-rose-blush/30",
    labelKey: "detail.viewToneBottom",
  },
  {
    position: "object-center",
    tone: "bg-rose-tint",
    labelKey: "detail.viewToneRose",
  },
] as const;

type SizeKey = "standard" | "deluxe" | "grand";

const sizeKeys: SizeKey[] = ["standard", "deluxe", "grand"];

const sizeDelta: Record<SizeKey, number> = {
  standard: 0,
  deluxe: 120000,
  grand: 280000,
};

const benefitKeys = ["delivery", "fresh", "card"] as const;

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const t = useTranslations("collections");
  const tHome = useTranslations("home.products");
  const locale = useLocale();

  const [activeView, setActiveView] = useState(0);
  const [size, setSize] = useState<SizeKey>("standard");
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [cartMessage, setCartMessage] = useState<string | null>(null);

  const title = tHome(`${product.key}.title`);
  const category = tHome(`${product.key}.category`);
  const badge = product.badge ? tHome(`${product.key}.badge`) : null;
  const unitPrice = product.price + sizeDelta[size];
  const totalPrice = unitPrice * quantity;
  const oldPrice =
    product.oldPrice && size === "standard"
      ? formatPrice(product.oldPrice, locale)
      : null;
  const view = galleryViews[activeView];

  function handleAddToCart() {
    setCartMessage(t("detail.added", { quantity }));
  }

  return (
    <section className="relative overflow-hidden bg-rose-canvas py-8 sm:py-12 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 size-72 rounded-full bg-rose-blush/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-rose-soft/60 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label={t("detail.breadcrumbAria")}
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-plum-muted sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-rose-primary">
            {t("detail.breadcrumbHome")}
          </Link>
          <MaskIcon
            src={chevronRightIcon}
            className="size-3.5 text-rose-border-strong"
          />
          <Link
            href="/collections"
            className="transition-colors hover:text-rose-primary"
          >
            {t("detail.breadcrumbCollections")}
          </Link>
          <MaskIcon
            src={chevronRightIcon}
            className="size-3.5 text-rose-border-strong"
          />
          <span aria-current="page" className="text-plum-ink">
            {title}
          </span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div
              className={`relative aspect-4/5 overflow-hidden rounded-4xl border border-white/80 shadow-floral-lift ${view.tone}`}
            >
              <Image
                src={PINK_BOUQUET}
                alt={t("detail.galleryAria", { title })}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 560px"
                className={`object-cover transition-all duration-500 ${view.position}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-plum-deep/25 via-transparent to-transparent"
              />
              {badge && (
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-rose-deep shadow-sm backdrop-blur sm:text-sm">
                  {badge}
                </span>
              )}
              <button
                type="button"
                onClick={() => setWishlisted((value) => !value)}
                aria-label={
                  wishlisted ? t("detail.wishlisted") : t("detail.wishlist")
                }
                aria-pressed={wishlisted}
                className={`absolute right-5 top-5 inline-flex size-11 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-colors cursor-pointer ${
                  wishlisted
                    ? "text-rose-primary"
                    : "text-plum-body hover:bg-white hover:text-rose-primary"
                }`}
              >
                <MaskIcon
                  src={wishlisted ? heartFilledIcon : heartIcon}
                  className="size-5"
                />
              </button>
              <span className="absolute bottom-5 left-5 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-medium text-plum-body backdrop-blur">
                {t(view.labelKey)}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {galleryViews.map((item, index) => (
                <button
                  key={item.labelKey}
                  type="button"
                  onClick={() => setActiveView(index)}
                  aria-label={t("detail.thumbnailAria", {
                    index: index + 1,
                    title,
                  })}
                  aria-pressed={activeView === index}
                  className={`relative aspect-square overflow-hidden rounded-2xl border-2 transition-all cursor-pointer ${item.tone} ${
                    activeView === index
                      ? "border-rose-primary shadow-floral-soft"
                      : "border-transparent opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={PINK_BOUQUET}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="140px"
                    className={`object-cover ${item.position}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="inline-flex items-center gap-2 rounded-full border border-rose-border bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-rose-deep">
              <MaskIcon src={flowerIcon} className="size-3.5 text-rose-primary" />
              {category}
            </p>

            <h1 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-plum-ink sm:text-5xl">
              {title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-plum-muted">
              <div
                className="flex items-center gap-1 text-rose-primary"
                aria-label={t("detail.ratingAria", { rating: product.rating })}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <MaskIcon key={star} src={starIcon} className="size-4" />
                ))}
              </div>
              <span className="font-semibold text-plum-ink">
                {product.rating}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t("detail.sold", { count: product.sold })}</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-plum-body sm:text-base">
              {t(`products.${product.key}.description`)}
            </p>

            <div className="mt-6 flex items-end gap-3 border-y border-rose-border/70 py-5">
              <span className="text-3xl font-bold text-rose-primary sm:text-4xl">
                {formatPrice(unitPrice, locale)}
              </span>
              {oldPrice && (
                <span className="pb-1 text-sm text-plum-muted line-through sm:text-base">
                  {oldPrice}
                </span>
              )}
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold text-plum-ink">
                {t("detail.sizeLabel")}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {sizeKeys.map((key) => {
                  const isActive = size === key;
                  const delta = sizeDelta[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSize(key)}
                      aria-pressed={isActive}
                      className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                        isActive
                          ? "border-rose-primary bg-white shadow-floral-soft"
                          : "border-rose-border/80 bg-white/70 hover:border-rose-border-strong"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2 text-sm font-semibold text-plum-ink">
                        {t(`detail.sizes.${key}.label`)}
                        {delta > 0 && (
                          <span className="text-xs font-semibold text-rose-primary">
                            {t("detail.sizeDeltaNote", {
                              amount: formatPrice(delta, locale),
                            })}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs text-plum-muted">
                        {t(`detail.sizes.${key}.note`)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="w-full sm:w-auto">
                <p className="text-sm font-semibold text-plum-ink">
                  {t("detail.quantity")}
                </p>
                <div className="mt-3 inline-flex h-12 items-center rounded-full border border-rose-border bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    disabled={quantity <= 1}
                    aria-label={t("detail.decreaseQty")}
                    className="inline-flex size-10 items-center justify-center rounded-full text-plum-body transition-colors hover:bg-rose-tint hover:text-rose-primary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <MaskIcon src={minusIcon} className="size-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-plum-ink">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.min(10, value + 1))}
                    disabled={quantity >= 10}
                    aria-label={t("detail.increaseQty")}
                    className="inline-flex size-10 items-center justify-center rounded-full text-plum-body transition-colors hover:bg-rose-tint hover:text-rose-primary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <MaskIcon src={plusIcon} className="size-4" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex h-12 w-full min-w-0 items-center justify-center gap-2 rounded-full bg-linear-to-r from-rose-cta-from via-rose-cta-via to-rose-cta-to px-6 text-sm font-semibold text-white shadow-rose-button transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer sm:flex-1"
              >
                <MaskIcon src={shoppingBagIcon} className="size-4.5" />
                <span>{t("detail.addToCart")}</span>
                <span className="hidden font-bold sm:inline">
                  · {formatPrice(totalPrice, locale)}
                </span>
              </button>
            </div>

            {cartMessage && (
              <p
                role="status"
                className="mt-4 flex items-center gap-2 rounded-xl border border-rose-border bg-rose-tint px-4 py-3 text-sm font-medium text-rose-deep"
              >
                <MaskIcon src={checkIcon} className="size-4 shrink-0" />
                {cartMessage}
              </p>
            )}

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-plum-muted sm:text-sm">
              <MaskIcon
                src={truckIcon}
                className="mt-0.5 size-4 shrink-0 text-rose-primary"
              />
              {t("detail.deliveryNote")}
            </p>

            <ul className="mt-5 grid gap-2.5 rounded-2xl border border-rose-border/70 bg-white p-4 sm:p-5">
              {benefitKeys.map((key) => (
                <li
                  key={key}
                  className="flex items-start gap-2.5 text-sm text-plum-body"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rose-tint text-rose-primary">
                    <MaskIcon src={checkIcon} className="size-3" />
                  </span>
                  {t(`detail.benefits.${key}`)}
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3">
              <details className="group rounded-2xl border border-rose-border/80 bg-white p-4 open:shadow-floral-soft">
                <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-plum-ink">
                  <span className="inline-flex items-center gap-2">
                    <MaskIcon
                      src={leafIcon}
                      className="size-4 text-rose-primary"
                    />
                    {t("detail.detailsTitle")}
                  </span>
                  <MaskIcon
                    src={chevronDownIcon}
                    className="size-4 text-plum-muted transition-transform group-open:rotate-180"
                  />
                </summary>
                <dl className="mt-4 space-y-3 border-t border-rose-border/60 pt-4 text-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="text-plum-muted">
                      {t("detail.details.category")}
                    </dt>
                    <dd className="font-medium text-plum-ink">{category}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="text-plum-muted">
                      {t("detail.details.occasion")}
                    </dt>
                    <dd className="font-medium text-plum-ink">
                      {t(`products.${product.key}.occasion`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-plum-muted">
                      {t("detail.details.care")}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-plum-body">
                      {t("detail.details.careValue")}
                    </dd>
                  </div>
                </dl>
              </details>

              <details className="group rounded-2xl border border-rose-border/80 bg-white p-4 open:shadow-floral-soft">
                <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-plum-ink">
                  <span className="inline-flex items-center gap-2">
                    <MaskIcon
                      src={shieldIcon}
                      className="size-4 text-rose-primary"
                    />
                    {t("detail.deliveryTitle")}
                  </span>
                  <MaskIcon
                    src={chevronDownIcon}
                    className="size-4 text-plum-muted transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-4 border-t border-rose-border/60 pt-4 text-sm leading-relaxed text-plum-body">
                  {t("detail.deliveryInfo")}
                </p>
              </details>
            </div>

            <Link
              href="/collections"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-rose-primary transition-colors hover:text-rose-primary-hover"
            >
              {t("detail.viewAll")}
              <MaskIcon src={arrowRightIcon} className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

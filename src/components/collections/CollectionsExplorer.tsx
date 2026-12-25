"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLocale, useTranslations } from "next-intl";
import { InputForm, SelectForm } from "@/components/common/hook-form";
import { ProductCard } from "@/components/common/ProductCard";
import { MaskIcon } from "@/components/common/MaskIcon";
import {
  formatPrice,
  type Product,
  type ProductCategoryKey,
} from "@/shared/data/products";
import arrowRightIcon from "@public/images/collections/icon/arrow-right.svg";
import closeIcon from "@public/images/collections/icon/close.svg";
import flowerIcon from "@public/images/collections/icon/flower.svg";
import searchIcon from "@public/images/collections/icon/search.svg";
import slidersIcon from "@public/images/collections/icon/sliders.svg";

type PriceKey = "all" | "under" | "mid" | "over";
type SortKey = "featured" | "priceAsc" | "priceDesc" | "rating" | "bestSelling";

interface FilterFormValues {
  query: string;
  sort: SortKey;
}

const CATEGORY_KEYS: ProductCategoryKey[] = [
  "roses",
  "peonies",
  "hydrangeas",
  "seasonal",
  "sunflowers",
  "orchids",
];

const PRICE_KEYS: PriceKey[] = ["all", "under", "mid", "over"];
const SORT_KEYS: SortKey[] = [
  "featured",
  "priceAsc",
  "priceDesc",
  "rating",
  "bestSelling",
];

const PAGE_SIZE = 8;

function matchesPrice(price: number, range: PriceKey) {
  if (range === "under") return price < 400000;
  if (range === "mid") return price >= 400000 && price <= 550000;
  if (range === "over") return price > 550000;
  return true;
}

interface CollectionsExplorerProps {
  products: Product[];
}

export function CollectionsExplorer({ products }: CollectionsExplorerProps) {
  const t = useTranslations("collections");
  const tHome = useTranslations("home.products");
  const locale = useLocale();

  const {
    register,
    control,
    reset,
    formState: { errors },
  } = useForm<FilterFormValues>({
    defaultValues: { query: "", sort: "featured" },
  });

  const [category, setCategory] = useState<"all" | ProductCategoryKey>("all");
  const [price, setPrice] = useState<PriceKey>("all");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const pendingScrollRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      pendingScrollRef.current?.();
    };
  }, []);

  const query = useWatch({ control, name: "query" }) ?? "";
  const sort = useWatch({ control, name: "sort" }) ?? "featured";
  const normalizedQuery = query.trim().toLowerCase();

  const priceLabels: Record<PriceKey, string> = {
    all: t("filters.all"),
    under: t("filters.prices.under", {
      amount: formatPrice(400000, locale),
    }),
    mid: t("filters.prices.mid", {
      min: formatPrice(400000, locale),
      max: formatPrice(550000, locale),
    }),
    over: t("filters.prices.over", {
      amount: formatPrice(550000, locale),
    }),
  };

  const filteredProducts = products
    .filter((product) => category === "all" || product.categoryKey === category)
    .filter((product) => matchesPrice(product.price, price))
    .filter((product) => {
      if (!normalizedQuery) return true;
      const title = tHome(`${product.key}.title`).toLowerCase();
      const categoryLabel = t(
        `filters.categories.${product.categoryKey}`,
      ).toLowerCase();
      return (
        title.includes(normalizedQuery) ||
        categoryLabel.includes(normalizedQuery)
      );
    })
    .sort((a, b) => {
      if (sort === "priceAsc") return a.price - b.price;
      if (sort === "priceDesc") return b.price - a.price;
      if (sort === "rating") return Number(b.rating) - Number(a.rating);
      if (sort === "bestSelling") return b.soldValue - a.soldValue;
      return 0;
    });

  const shownProducts = filteredProducts.slice(0, visibleCount);
  const activeFilterCount =
    (category !== "all" ? 1 : 0) +
    (price !== "all" ? 1 : 0) +
    (normalizedQuery ? 1 : 0);
  const hasActiveFilter =
    activeFilterCount > 0 || sort !== "featured";

  const resultLabel =
    filteredProducts.length === 1
      ? t("toolbar.resultsOne")
      : t("toolbar.results", { count: filteredProducts.length });

  function handleFilterChange(apply: () => void) {
    pendingScrollRef.current?.();

    const target = document.getElementById("collection-grid");
    if (!target) {
      apply();
      return;
    }

    const targetOffset = target.getBoundingClientRect().top;
    if (Math.abs(targetOffset - 112) < 4) {
      apply();
      return;
    }

    let finished = false;
    let fallbackTimer: number | null = null;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.removeEventListener("scrollend", finish);
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
      pendingScrollRef.current = null;
      apply();
    };

    pendingScrollRef.current = () => {
      finished = true;
      window.removeEventListener("scrollend", finish);
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
    };

    window.addEventListener("scrollend", finish);
    fallbackTimer = window.setTimeout(finish, 1200);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleCategory(nextCategory: "all" | ProductCategoryKey) {
    handleFilterChange(() => {
      setCategory(nextCategory);
      setVisibleCount(PAGE_SIZE);
    });
  }

  function handlePrice(nextPrice: PriceKey) {
    handleFilterChange(() => {
      setPrice(nextPrice);
      setVisibleCount(PAGE_SIZE);
    });
  }

  function handleReset() {
    reset({ query: "", sort: "featured" });
    setCategory("all");
    setPrice("all");
    setVisibleCount(PAGE_SIZE);
    setFiltersOpen(false);
  }

  return (
    <section
      id="collection-grid"
      className="scroll-mt-28 bg-rose-canvas py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={(event) => event.preventDefault()}
          className="rounded-3xl border border-rose-border/80 bg-white p-4 shadow-floral-soft sm:p-5"
        >
          <div className="grid gap-4 lg:grid-cols-4 lg:items-end">
            <div className="lg:col-span-2">
              <InputForm
                name="query"
                label={t("toolbar.searchLabel")}
                register={register}
                errors={errors}
                placeholder={t("toolbar.searchPlaceholder")}
                prefix={<MaskIcon src={searchIcon} className="size-4.5" />}
              />
            </div>
            <div>
              <SelectForm
                name="sort"
                label={t("toolbar.sortLabel")}
                register={register}
                errors={errors}
              >
                {SORT_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`filters.sortOptions.${key}`)}
                  </option>
                ))}
              </SelectForm>
            </div>
            <button
              type="button"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-controls="collection-filters"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-rose-border bg-rose-cream px-5 text-sm font-semibold text-plum-ink transition-colors hover:border-rose-border-strong hover:bg-rose-tint lg:hidden"
            >
              <MaskIcon src={slidersIcon} className="size-4.5 text-rose-primary" />
              {filtersOpen ? t("toolbar.filterClose") : t("toolbar.filterToggle")}
              {activeFilterCount > 0 && (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-rose-primary text-xs font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </form>

        <div className="mt-8 grid gap-8 lg:grid-cols-4">
          <aside
            id="collection-filters"
            className={`${filtersOpen ? "block" : "hidden lg:block"} lg:col-span-1`}
          >
            <div className="rounded-3xl border border-rose-border/80 bg-white p-5 shadow-floral-soft sm:p-6 lg:sticky lg:top-28">
              <div className="flex items-center justify-between gap-3 lg:hidden">
                <h2 className="font-display text-xl font-semibold text-plum-ink">
                  {t("toolbar.filterToggle")}
                </h2>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label={t("toolbar.filterClose")}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-rose-border text-plum-body transition-colors hover:border-rose-border-strong hover:text-rose-primary"
                >
                  <MaskIcon src={closeIcon} className="size-4" />
                </button>
              </div>

              <div className="mt-5 lg:mt-0">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-plum-muted">
                  {t("filters.categoryTitle")}
                </h3>
                <div
                  role="group"
                  aria-label={t("filters.categoriesAria")}
                  className="mt-3 flex flex-wrap gap-2 lg:flex-col"
                >
                  {(["all", ...CATEGORY_KEYS] as const).map((key) => {
                    const isActive = category === key;
                    const count =
                      key === "all"
                        ? products.length
                        : products.filter(
                            (product) => product.categoryKey === key,
                          ).length;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleCategory(key)}
                        aria-pressed={isActive}
                        className={`inline-flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                          isActive
                            ? "border-rose-primary bg-rose-tint text-rose-deep"
                            : "border-rose-border/70 bg-white text-plum-body hover:border-rose-border-strong hover:bg-rose-tint/60"
                        }`}
                      >
                        <span>
                          {key === "all"
                            ? t("filters.all")
                            : t(`filters.categories.${key}`)}
                        </span>
                        <span
                          className={`text-xs ${
                            isActive ? "text-rose-primary" : "text-plum-muted"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 border-t border-rose-border/60 pt-6">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-plum-muted">
                  {t("filters.priceTitle")}
                </h3>
                <div
                  role="group"
                  aria-label={t("filters.pricesAria")}
                  className="mt-3 flex flex-wrap gap-2 lg:flex-col"
                >
                  {PRICE_KEYS.map((key) => {
                    const isActive = price === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handlePrice(key)}
                        aria-pressed={isActive}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                          isActive
                            ? "border-rose-primary bg-rose-tint text-rose-deep"
                            : "border-rose-border/70 bg-white text-plum-body hover:border-rose-border-strong hover:bg-rose-tint/60"
                        }`}
                      >
                        {priceLabels[key]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-display text-2xl font-semibold text-plum-ink sm:text-3xl">
                  {resultLabel}
                </p>
                {filteredProducts.length > 0 && (
                  <p className="mt-1 text-xs text-plum-muted sm:text-sm">
                    {t("toolbar.showing", {
                      shown: shownProducts.length,
                      total: filteredProducts.length,
                    })}
                  </p>
                )}
              </div>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-rose-border-strong bg-white px-4 text-xs font-semibold text-rose-deep transition-colors hover:border-rose-primary hover:bg-rose-tint sm:text-sm"
                >
                  <MaskIcon src={closeIcon} className="size-3.5" />
                  {t("toolbar.clear")}
                </button>
              )}
            </div>

            {shownProducts.length > 0 ? (
              <>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {shownProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      priority={index < 3}
                    />
                  ))}
                </div>

                {shownProducts.length < filteredProducts.length && (
                  <div className="mt-10 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((count) => count + 4)}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-rose-border-strong bg-white px-7 text-sm font-semibold text-rose-deep shadow-sm transition-colors hover:border-rose-primary hover:bg-rose-tint"
                    >
                      {t("toolbar.showMore")}
                      <MaskIcon src={arrowRightIcon} className="size-4" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-6 rounded-3xl border border-dashed border-rose-border-strong bg-white p-10 text-center sm:p-14">
                <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-rose-tint text-rose-primary">
                  <MaskIcon src={flowerIcon} className="size-7" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-plum-ink">
                  {t("toolbar.emptyTitle")}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-plum-body">
                  {t("toolbar.emptyDescription")}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-rose-primary px-6 text-sm font-semibold text-white shadow-rose-button transition-colors hover:bg-rose-primary-hover"
                >
                  {t("toolbar.emptyCta")}
                  <MaskIcon src={arrowRightIcon} className="size-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n";
import type { Product } from "@/shared/data/products";
import { ProductCard } from "@/components/common/ProductCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/collections/icon/arrow-right.svg";

interface RelatedProductsProps {
  products: Product[];
}

export async function RelatedProducts({ products }: RelatedProductsProps) {
  const t = await getTranslations("collections.detail");

  return (
    <section className="bg-rose-tint py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("relatedEyebrow")}
          title={t("relatedTitle")}
          description={t("relatedDescription")}
          action={
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 rounded-full border border-rose-border-strong bg-white px-5 py-2.5 text-sm font-semibold text-rose-primary transition-colors hover:border-rose-primary hover:bg-rose-soft"
            >
              {t("viewAll")}
              <MaskIcon src={arrowRightIcon} className="size-4" />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/common/ProductCard";
import { featuredProducts } from "@/shared/data/products";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/home/icon/arrow-right.svg";

export default async function FeaturedCollections() {
  const t = await getTranslations("home.featured");

  return (
    <section
      id="san-pham"
      className="scroll-mt-28 bg-rose-tint py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-360 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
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

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

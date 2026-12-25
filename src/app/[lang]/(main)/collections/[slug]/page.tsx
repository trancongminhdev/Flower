import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { SiteHeader } from "@/components/common/SiteHeader";
import { SiteFooter } from "@/components/common/SiteFooter";
import { ProductDetail } from "@/components/collections/ProductDetail";
import { RelatedProducts } from "@/components/collections/RelatedProducts";
import { allProducts } from "@/shared/data/products";

interface ProductPageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return allProducts.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = allProducts.find((item) => item.id === slug);
  if (!product) return {};

  const tHome = await getTranslations("home.products");
  const t = await getTranslations("collections");
  const title = tHome(`${product.key}.title`);

  return {
    title: `${title} | Vườn Hường`,
    description: t(`products.${product.key}.description`),
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = allProducts.find((item) => item.id === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts
    .filter((item) => item.categoryKey === product.categoryKey && item.id !== product.id)
    .concat(
      allProducts.filter(
        (item) => item.categoryKey !== product.categoryKey && item.id !== product.id,
      ),
    )
    .slice(0, 4);

  return (
    <main className="floral-backdrop relative flex min-h-dvh w-full flex-col overflow-x-clip">
      <SiteHeader />
      <ProductDetail product={product} />
      <RelatedProducts products={relatedProducts} />
      <SiteFooter />
    </main>
  );
}

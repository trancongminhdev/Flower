import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SiteHeader } from "@/components/common/SiteHeader";
import { SiteFooter } from "@/components/common/SiteFooter";
import { CollectionsHero } from "@/components/collections/CollectionsHero";
import { CollectionsExplorer } from "@/components/collections/CollectionsExplorer";
import { CollectionsPerks } from "@/components/collections/CollectionsPerks";
import { CollectionsCta } from "@/components/collections/CollectionsCta";
import { allProducts } from "@/shared/data/products";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("collections.meta");
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function CollectionsPage() {
  return (
    <main className="floral-backdrop relative flex min-h-dvh w-full flex-col overflow-x-clip">
      <SiteHeader />
      <CollectionsHero />
      <CollectionsExplorer products={allProducts} />
      <CollectionsPerks />
      <CollectionsCta />
      <SiteFooter />
    </main>
  );
}

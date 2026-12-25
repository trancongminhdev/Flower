import { getTranslations } from "next-intl/server";
import { MaskIcon } from "@/components/common/MaskIcon";
import flowerIcon from "@public/images/collections/icon/flower.svg";
import giftIcon from "@public/images/collections/icon/gift.svg";
import truckIcon from "@public/images/collections/icon/truck.svg";

const perkItems = [
  { key: "delivery", icon: truckIcon },
  { key: "fresh", icon: flowerIcon },
  { key: "card", icon: giftIcon },
] as const;

export async function CollectionsPerks() {
  const t = await getTranslations("collections.perks");

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-primary">
              <span className="h-px w-6 bg-rose-primary/60" aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-plum-ink sm:text-4xl">
              {t("title")}
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {perkItems.map((item) => (
            <article
              key={item.key}
              className="group rounded-3xl border border-rose-border/80 bg-rose-cream p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose-border-strong hover:shadow-floral-card"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-rose-tint text-rose-primary transition-colors group-hover:bg-rose-primary group-hover:text-white">
                <MaskIcon src={item.icon} className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-plum-ink">
                {t(`items.${item.key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-plum-body">
                {t(`items.${item.key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

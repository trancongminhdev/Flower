import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MaskIcon } from "@/components/common/MaskIcon";
import starIcon from "@public/images/home/icon/star.svg";

const testimonials = [
  { key: "item1", initials: "LA", rating: 5 },
  { key: "item2", initials: "MĐ", rating: 5 },
  { key: "item3", initials: "TT", rating: 5 },
] as const;

export default async function Testimonials() {
  const t = await getTranslations("home.testimonials");

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-3">
          {testimonials.map((item) => {
            const name = t(`items.${item.key}.name`);
            return (
              <figure
                key={item.key}
                className="flex h-full flex-col rounded-3xl border border-rose-border/80 bg-rose-cream p-7 shadow-sm"
              >
                <div
                  className="flex items-center gap-1 text-rose-primary"
                  aria-label={t("ratingAria", { rating: item.rating })}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <MaskIcon src={starIcon}
                      key={star}
                      className={`size-4 ${
                        star <= item.rating
                          ? "text-rose-primary"
                          : "text-rose-border"
                      }`}
                    />
                  ))}
                </div>

                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-plum-body sm:text-base">
                  “{t(`items.${item.key}.quote`)}”
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-rose-border/60 pt-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-rose-primary to-rose-light font-display text-base font-semibold text-white">
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-plum-ink">{name}</p>
                    <p className="mt-0.5 text-xs text-plum-muted">
                      {t(`items.${item.key}.role`)}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

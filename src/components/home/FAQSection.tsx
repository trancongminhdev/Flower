import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/home/icon/arrow-right.svg";
import plusIcon from "@public/images/home/icon/plus.svg";

const faqKeys = ["q1", "q2", "q3", "q4", "q5"] as const;

export default async function FAQSection() {
  const t = await getTranslations("home.faq");

  return (
    <section id="faq" className="scroll-mt-28 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow={t("eyebrow")}
                title={t("title")}
                description={t("description")}
              />
              <Link
                href="/contact"
                className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-rose-primary bg-white px-6 text-sm font-semibold text-rose-primary transition-colors hover:bg-rose-soft"
              >
                {t("cta")}
                <MaskIcon src={arrowRightIcon} className="size-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {faqKeys.map((key) => (
              <details
                key={key}
                className="group rounded-2xl border border-rose-border/80 bg-rose-cream/70 p-5 transition-colors open:border-rose-border-strong open:bg-white open:shadow-floral-soft"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-semibold text-plum-ink sm:text-lg">
                  {t(`items.${key}.question`)}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-rose-tint text-rose-primary transition-transform duration-200 group-open:rotate-45">
                    <MaskIcon src={plusIcon} className="size-4" />
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-plum-body">
                  {t(`items.${key}.answer`)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

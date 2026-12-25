import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MaskIcon } from "@/components/common/MaskIcon";
import giftIcon from "@public/images/home/icon/gift.svg";
import sparklesIcon from "@public/images/home/icon/sparkles.svg";
import truckIcon from "@public/images/home/icon/truck.svg";

const steps = [
  { key: "step1", number: "01", icon: sparklesIcon },
  { key: "step2", number: "02", icon: giftIcon },
  { key: "step3", number: "03", icon: truckIcon },
] as const;

export default async function HowItWorks() {
  const t = await getTranslations("home.howItWorks");

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="relative rounded-3xl border border-rose-border/80 bg-white/90 p-7 shadow-floral-soft backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-rose-tint text-rose-primary">
                  <MaskIcon src={step.icon} className="size-5" />
                </span>
                <span className="font-display text-3xl font-semibold italic text-rose-border-strong">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-plum-ink">
                {t(`steps.${step.key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-plum-body">
                {t(`steps.${step.key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { getTranslations } from "next-intl/server";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { MaskIcon } from "@/components/common/MaskIcon";
import giftIcon from "@public/images/home/icon/gift.svg";

export default async function Newsletter() {
  const t = await getTranslations("home.newsletter");

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-4xl border border-rose-border bg-white p-8 shadow-floral-soft sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-rose-soft/70 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-10 size-56 rounded-full bg-rose-blush/30 blur-2xl"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-primary">
                <span className="h-px w-6 bg-rose-primary/60" aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-plum-ink sm:text-4xl">
                {t("title")}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-plum-body sm:text-base">
                {t("description")}
              </p>
            </div>

            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-rose-tint px-3.5 py-1.5 text-xs font-semibold text-rose-deep">
                <MaskIcon src={giftIcon} className="size-4" />
                {t("badge")}
              </div>
              <NewsletterForm />
              <p className="mt-3 text-xs text-plum-muted">
                {t("disclaimer")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

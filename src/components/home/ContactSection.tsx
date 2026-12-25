import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactForm } from "@/components/home/ContactForm";
import { MaskIcon } from "@/components/common/MaskIcon";
import clockIcon from "@public/images/home/icon/clock.svg";
import mailIcon from "@public/images/home/icon/mail.svg";
import mapPinIcon from "@public/images/home/icon/map-pin.svg";
import phoneIcon from "@public/images/home/icon/phone.svg";

const contactItems = [
  { key: "hotline", href: "tel:19008868", icon: phoneIcon },
  { key: "email", href: "mailto:lienhe@vuonhuong.com", icon: mailIcon },
  { key: "store", href: undefined, icon: mapPinIcon },
  { key: "hours", href: undefined, icon: clockIcon },
] as const;

export default async function ContactSection() {
  const t = await getTranslations("home.contact");

  return (
    <section
      id="lien-he"
      className="scroll-mt-28 bg-rose-tint py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={t("title")}
              description={t("description")}
            />

            <ul className="mt-8 space-y-4">
              {contactItems.map((item) => {
                const label = t(`info.${item.key}.label`);
                const value = t(`info.${item.key}.value`);
                return (
                  <li
                    key={item.key}
                    className="flex items-start gap-4 rounded-2xl border border-rose-border/70 bg-white/80 p-4 shadow-sm backdrop-blur-sm"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-tint text-rose-primary">
                      <MaskIcon src={item.icon} className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-plum-muted">
                        {label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-1 block text-sm font-medium text-plum-ink transition-colors hover:text-rose-primary"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm font-medium text-plum-ink">
                          {value}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-4xl border border-rose-border/80 bg-white p-6 shadow-floral-soft sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-plum-ink">
              {t("formTitle")}
            </h3>
            <p className="mt-2 text-sm text-plum-body">{t("formDescription")}</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

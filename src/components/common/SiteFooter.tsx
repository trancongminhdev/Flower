import { getTranslations } from "next-intl/server";
import { FloralLogo } from "@/components/common/FloralLogo";
import { Link } from "@/shared/i18n";
import { MaskIcon } from "@/components/common/MaskIcon";
import clockIcon from "@public/images/common/icon/clock.svg";
import facebookIcon from "@public/images/common/icon/facebook.svg";
import instagramIcon from "@public/images/common/icon/instagram.svg";
import mailIcon from "@public/images/common/icon/mail.svg";
import mapPinIcon from "@public/images/common/icon/map-pin.svg";
import phoneIcon from "@public/images/common/icon/phone.svg";

const paymentMethods = ["Visa", "Mastercard", "MoMo", "COD"];

export async function SiteFooter() {
  const t = await getTranslations("home.footer");
  const tNav = await getTranslations("home.header");
  const tContact = await getTranslations("home.contact");

  const exploreLinks = [
    { href: "/", label: tNav("nav.home") },
    { href: { pathname: "/", hash: "dip-tang" }, label: tNav("nav.occasions") },
    { href: "/collections", label: tNav("nav.collections") },
    { href: { pathname: "/", hash: "cau-chuyen" }, label: tNav("nav.story") },
  ];

  const supportLinks = [
    { href: { pathname: "/", hash: "faq" }, label: t("support.faq") },
    { href: { pathname: "/", hash: "lien-he" }, label: t("support.contact") },
    { href: "/delivery", label: t("support.delivery") },
    { href: "/login", label: t("support.login") },
    { href: "/register", label: t("support.register") },
  ];

  return (
    <footer className="bg-plum-deep text-rose-soft">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <FloralLogo variant="light" size="sm" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-rose-soft/70">
              {t("description")}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("instagramAria")}
                className="flex size-9 items-center justify-center rounded-full border border-white/15 text-rose-soft transition-colors hover:border-rose-light hover:text-white"
              >
                <MaskIcon src={instagramIcon} className="size-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("facebookAria")}
                className="flex size-9 items-center justify-center rounded-full border border-white/15 text-rose-soft transition-colors hover:border-rose-light hover:text-white"
              >
                <MaskIcon src={facebookIcon} className="size-4" />
              </a>
              <a
                href="tel:19008868"
                aria-label={t("hotlineAria")}
                className="flex size-9 items-center justify-center rounded-full border border-white/15 text-rose-soft transition-colors hover:border-rose-light hover:text-white"
              >
                <MaskIcon src={phoneIcon} className="size-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              {t("exploreTitle")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-rose-soft/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              {t("supportTitle")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-rose-soft/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              {t("contactTitle")}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-rose-soft/70">
              <li className="flex items-start gap-3">
                <MaskIcon src={phoneIcon} className="mt-0.5 size-4 shrink-0 text-rose-light" />
                <a
                  href="tel:19008868"
                  className="transition-colors hover:text-white"
                >
                  {tContact("info.hotline.value")}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MaskIcon src={mailIcon} className="mt-0.5 size-4 shrink-0 text-rose-light" />
                <a
                  href="mailto:lienhe@vuonhuong.com"
                  className="transition-colors hover:text-white"
                >
                  {tContact("info.email.value")}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MaskIcon src={mapPinIcon} className="mt-0.5 size-4 shrink-0 text-rose-light" />
                <span>{tContact("info.store.value")}</span>
              </li>
              <li className="flex items-start gap-3">
                <MaskIcon src={clockIcon} className="mt-0.5 size-4 shrink-0 text-rose-light" />
                <span>{tContact("info.hours.value")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-rose-soft/60">{t("copyright")}</p>
          <div className="flex flex-wrap items-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-rose-soft/70"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

import { FloralLogo } from "@/components/auth/floral-logo";
import { LoginForm } from "@/components/auth/login-form";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { Link } from "@/shared/i18n";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import pinkBouquet from "../../../../../public/images/pink-bouquet.jpg";

export default async function LoginPage() {
  const t = await getTranslations("loginPage");
  const tCommon = await getTranslations("common");

  const highlights = [
    { value: t("highlights.ratingValue"), label: t("highlights.ratingLabel") },
    {
      value: t("highlights.deliveredValue"),
      label: t("highlights.deliveredLabel"),
    },
    { value: t("highlights.freshValue"), label: t("highlights.freshLabel") },
  ];

  return (
    <main className="floral-backdrop relative flex min-h-dvh w-full items-center justify-center overflow-x-clip px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Decorative soft ambient rose orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-[#F9BDD5]/45 blur-3xl animate-petal-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-6 size-80 rounded-full bg-[#FCD5E5]/55 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-280 rounded-[28px] border border-rose-border/80 bg-white/90 p-2.5 shadow-floral-card backdrop-blur-md sm:rounded-4xl sm:p-3.5">
        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] bg-white sm:rounded-[26px] lg:min-h-167.5 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left Panel: Editorial Pink Floral Showcase (Desktop) */}
          <section
            aria-label={t("showcaseAria")}
            className="relative hidden overflow-hidden rounded-[22px] bg-[#F3DCE4] lg:flex lg:flex-col lg:justify-between"
          >
            <Image
              src={pinkBouquet}
              alt={t("imageAltDesktop")}
              fill
              sizes="(max-width: 1023px) 100vw, 560px"
              placeholder="blur"
              preload
              fetchPriority="high"
              className="object-cover object-[center_48%] transition-transform duration-700 hover:scale-[1.02]"
            />

            {/* Bottom warm plum-rose scrim for crisp editorial legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#361124]/88 via-[#361124]/42 to-transparent"
            />

            {/* Top Overlay Bar */}
            <div className="relative z-10 flex items-center justify-between gap-3 p-6">
              <div className="rounded-2xl bg-white/80 px-3.5 py-2 shadow-sm ring-1 ring-white/90 backdrop-blur-md">
                <FloralLogo variant="dark" size="sm" />
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/82 px-3.5 py-1.5 text-xs font-semibold text-rose-deep shadow-sm ring-1 ring-white/90 backdrop-blur-md">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-rose-primary opacity-65" />
                  <span className="relative inline-flex size-2 rounded-full bg-rose-primary" />
                </span>
                {t("deliveryBadge")}
              </div>
            </div>

            {/* Bottom Editorial Quote & Highlights */}
            <div className="relative z-10 p-7 text-white">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/95 ring-1 ring-white/25 backdrop-blur-sm">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="size-3"
                  aria-hidden="true"
                >
                  <path
                    d="M8 1.8L9.6 6.2L14 7.8L9.6 9.4L8 13.8L6.4 9.4L2 7.8L6.4 6.2L8 1.8Z"
                    fill="currentColor"
                  />
                </svg>
                {t("collectionBadge")}
              </span>

              <h2 className="mt-3.5 max-w-95 font-display text-[32px] font-medium leading-[1.18] tracking-tight text-white">
                {t("heroTitlePrefix")}{" "}
                <span className="italic text-[#FFD4E5]">
                  {t("heroTitleAccent")}
                </span>
              </h2>
              <p className="mt-2.5 max-w-90 text-[13.5px] leading-relaxed text-white/85">
                {t("heroSubtitle")}
              </p>

              <div className="mt-5 grid grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/20 bg-white/12 px-2 py-3 backdrop-blur-md">
                {highlights.map((item) => (
                  <div key={item.label} className="px-3 text-center">
                    <p className="text-base font-semibold tracking-tight text-white">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/80">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Right Panel: Clean Modern Login Form */}
          <section
            aria-label={t("formAria")}
            className="flex flex-col justify-between bg-white"
          >
            {/* Mobile / Tablet Floral Banner */}
            <div className="relative h-48 overflow-hidden rounded-[18px] bg-[#F3DCE4] sm:h-56 lg:hidden">
              <Image
                src={pinkBouquet}
                alt={t("imageAltMobile")}
                fill
                sizes="(max-width: 1023px) 100vw, 0px"
                placeholder="blur"
                className="object-cover object-[center_52%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#361124]/65 via-[#361124]/10 to-transparent"
              />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                <div className="rounded-xl bg-white/85 px-3 py-1.5 shadow-sm ring-1 ring-white/90 backdrop-blur-md">
                  <FloralLogo variant="dark" size="sm" />
                </div>
                <LanguageSwitcher variant="glass" />
              </div>
              <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-2">
                <p className="font-display text-xl font-medium text-white drop-shadow-sm">
                  {t("mobileTagline")}
                </p>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-rose-deep backdrop-blur-md">
                  <span
                    className="size-1.5 rounded-full bg-rose-primary"
                    aria-hidden="true"
                  />
                  {t("deliveryBadge")}
                </span>
              </div>
            </div>

            {/* Top utility row (Desktop) */}
            <div className="hidden items-center justify-between px-10 pt-8 lg:flex">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-plum-muted transition-colors hover:text-rose-primary"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="size-4"
                  aria-hidden="true"
                >
                  <path
                    d="M12.5 5L7.5 10L12.5 15"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {tCommon("backHome")}
              </Link>

              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-border bg-rose-tint px-3 py-1 text-xs font-medium text-rose-deep">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="size-3.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 14C8 14 2.5 10.6 2.5 6.3C2.5 4.2 4.1 2.7 6 2.7C7 2.7 7.6 3.2 8 3.9C8.4 3.2 9 2.7 10 2.7C11.9 2.7 13.5 4.2 13.5 6.3C13.5 10.6 8 14 8 14Z"
                      fill="currentColor"
                    />
                  </svg>
                  {t("memberBadge")}
                </span>
                <LanguageSwitcher />
              </div>
            </div>

            {/* Form Container */}
            <div className="flex flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-8">
              <LoginForm />
            </div>

            {/* Subtle Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rose-border/60 px-4 py-4 text-xs text-plum-muted sm:px-8 lg:px-10">
              <span>{t("footerCopyright")}</span>
              <Link
                href="/"
                className="font-medium text-rose-primary hover:text-rose-primary-hover lg:hidden"
              >
                {tCommon("backHomeMobile")}
              </Link>
              <div className="hidden items-center gap-4 lg:flex">
                <span>{t("footerHotline")}</span>
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-rose-border-strong"
                />
                <span>{t("footerHours")}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

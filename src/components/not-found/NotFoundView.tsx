import Image from "next/image";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowRightIcon from "@public/images/not-found/icon/arrow-right.svg";
import blossomIcon from "@public/images/not-found/icon/blossom.svg";
import { FloralLogo } from "@/components/common/FloralLogo";
import { Link } from "@/shared/i18n";
import { ROUTERS } from "@/shared/constants/routes";
import { useTranslations } from "next-intl";

export function NotFoundView() {
  const t = useTranslations("notFound");

  return (
    <main className="floral-backdrop relative flex min-h-dvh w-full items-center justify-center overflow-x-clip px-4 py-8 sm:px-6">
      {/* Decorative soft ambient rose orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-rose-blush/45 blur-3xl animate-petal-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-6 size-80 rounded-full bg-rose-blush/55 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-160 rounded-7 border border-rose-border/80 bg-white/90 p-2.5 shadow-floral-card backdrop-blur-md sm:rounded-4xl sm:p-3.5 animate-fade-up">
        <div className="relative flex flex-col overflow-hidden rounded-3xl bg-white sm:rounded-4xl">
          {/* Subtle top pink tint band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-linear-to-b from-rose-tint via-rose-canvas/70 to-transparent"
          />

          {/* Top Bar */}
          <header className="relative z-10 flex items-center justify-center px-5 pt-6 sm:px-8 sm:pt-7">
            <FloralLogo variant="dark" size="sm" />
          </header>

          {/* Main 404 Visual & Copy */}
          <section className="relative z-10 flex flex-col items-center px-6 pt-8 pb-10 text-center sm:px-12 sm:pt-10 sm:pb-12">
            <div
              className="relative flex items-center justify-center gap-2 select-none sm:gap-3"
              aria-hidden="true"
            >
              <span className="font-display text-8xl sm:text-9xl font-bold leading-none tracking-tight bg-linear-to-b from-rose-light via-rose-primary to-rose-primary-active bg-clip-text text-transparent">
                4
              </span>

              {/* Blossom Emblem standing in for "0" */}
              <div className="relative flex size-19.5 sm:size-26 items-center justify-center rounded-full bg-linear-to-br from-rose-tint via-rose-soft to-rose-blush ring-1 ring-rose-border-strong/70 shadow-floral-card animate-petal-drift">
                <Image
                  src={blossomIcon}
                  alt=""
                  aria-hidden="true"
                  width={64}
                  height={64}
                  className="size-12 sm:size-16"
                />
                <span className="absolute -right-2 -top-1 size-3.5 rotate-45 rounded-tl-full rounded-br-full bg-rose-light/80 shadow-sm" />
                <span className="absolute -left-2.5 bottom-3 size-2.5 -rotate-12 rounded-tl-full rounded-br-full bg-rose-blush" />
              </div>

              <span className="font-display text-8xl sm:text-9xl font-bold leading-none tracking-tight bg-linear-to-b from-rose-light via-rose-primary to-rose-primary-active bg-clip-text text-transparent">
                4
              </span>
            </div>

            <span className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-rose-border bg-rose-tint px-3.5 py-1 text-xs font-semibold text-rose-deep">
              <span
                className="size-1.5 rounded-full bg-rose-primary"
                aria-hidden="true"
              />
              {t("badge")}
            </span>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-plum-ink">
              {t("title")}
            </h1>

            <p className="mt-3 max-w-110 text-sm leading-relaxed text-plum-muted">
              {t("description")}
            </p>

            {/* Single Login Button */}
            {/* TODO: sau này check token để điều hướng về trang home hoặc login */}
            <Link
              href={ROUTERS.LOGIN}
              className="group mt-8 inline-flex h-12 w-full sm:w-auto sm:min-w-54 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-rose-cta-from via-rose-cta-via to-rose-cta-to px-7 text-sm font-semibold text-white shadow-rose-button transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-primary active:translate-y-0 active:scale-95"
            >
              <span>{t("backToLogin")}</span>
              <MaskIcon
                src={arrowRightIcon}
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </section>

          {/* Subtle Footer */}
          <footer className="relative z-10 border-t border-rose-border/60 px-6 py-4 text-center text-xs text-plum-muted">
            {t("hint")}
          </footer>
        </div>
      </div>
    </main>
  );
}

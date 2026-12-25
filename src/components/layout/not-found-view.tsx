import { FloralLogo } from "@/components/auth/floral-logo";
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
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-[#F9BDD5]/45 blur-3xl animate-petal-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-6 size-80 rounded-full bg-[#FCD5E5]/55 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-160 rounded-7 border border-rose-border/80 bg-white/90 p-2.5 shadow-floral-card backdrop-blur-md sm:rounded-4xl sm:p-3.5 animate-fade-up">
        <div className="relative flex flex-col overflow-hidden rounded-[22px] bg-white sm:rounded-[26px]">
          {/* Subtle top pink tint band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-linear-to-b from-[#FFF0F5] via-[#FFF7FA]/70 to-transparent"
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
              <span className="font-display text-[84px] sm:text-[116px] font-bold leading-none tracking-tight bg-linear-to-b from-[#F06297] via-[#E84C88] to-[#B82860] bg-clip-text text-transparent">
                4
              </span>

              {/* Blossom Emblem standing in for "0" */}
              <div className="relative flex size-19.5 sm:size-26 items-center justify-center rounded-full bg-linear-to-br from-[#FFF0F5] via-[#FCE0EB] to-[#F7C2D7] ring-1 ring-rose-border-strong/70 shadow-[0_14px_30px_-10px_rgba(232,76,136,0.38)] animate-petal-drift">
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  className="size-12 sm:size-16"
                >
                  <path
                    d="M32 9C37.5 9 40.2 16.5 37.6 24.1C36.4 27.5 34 30 32 30.8C30 30 27.6 27.5 26.4 24.1C23.8 16.5 26.5 9 32 9Z"
                    fill="#E84C88"
                  />
                  <path
                    d="M53.4 24.6C55.1 29.9 49.2 35.1 41.2 34.9C37.6 34.8 34.5 33.2 33 31.4C33.3 29 34.6 25.8 37.6 23.6C43.7 18.8 51.7 19.3 53.4 24.6Z"
                    fill="#F26CA0"
                  />
                  <path
                    d="M45.2 50.6C40.7 53.9 34.1 49.9 31.8 42.3C30.8 38.9 31.3 35.6 32.4 33.5C34.8 33 38.2 33.4 41.2 35.5C47.5 40.1 49.7 47.3 45.2 50.6Z"
                    fill="#E84C88"
                  />
                  <path
                    d="M18.8 50.6C14.3 47.3 16.5 40.1 22.8 35.5C25.8 33.4 29.2 33 31.6 33.5C32.7 35.6 33.2 38.9 32.2 42.3C29.9 49.9 23.3 53.9 18.8 50.6Z"
                    fill="#F47EA8"
                  />
                  <path
                    d="M10.6 24.6C12.3 19.3 20.3 18.8 26.4 23.6C29.4 25.8 30.7 29 31 31.4C29.5 33.2 26.4 34.8 22.8 34.9C14.8 35.1 8.9 29.9 10.6 24.6Z"
                    fill="#D43875"
                  />
                  <circle cx="32" cy="32" r="5.6" fill="#FFF6F9" />
                  <circle cx="32" cy="32" r="2.4" fill="#F29CBD" />
                </svg>
                <span className="absolute -right-2 -top-1 size-3.5 rotate-45 rounded-tl-full rounded-br-full bg-rose-light/80 shadow-sm" />
                <span className="absolute -left-2.5 bottom-3 size-2.5 -rotate-12 rounded-tl-full rounded-br-full bg-[#F9BDD5]" />
              </div>

              <span className="font-display text-[84px] sm:text-[116px] font-bold leading-none tracking-tight bg-linear-to-b from-[#F06297] via-[#E84C88] to-[#B82860] bg-clip-text text-transparent">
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

            <h1 className="mt-4 font-display text-[28px] sm:text-[34px] font-semibold leading-[1.2] tracking-tight text-plum-ink">
              {t("title")}
            </h1>

            <p className="mt-3 max-w-110 text-[14.5px] leading-relaxed text-plum-muted">
              {t("description")}
            </p>

            {/* Single Login Button */}
            {/* TODO: sau này check token để điều hướng về trang home hoặc login */}
            <Link
              href={ROUTERS.LOGIN}
              className="group mt-8 inline-flex h-12 w-full sm:w-auto sm:min-w-54 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#EF5B96] via-[#E84C88] to-[#D63875] px-7 text-[14.5px] font-semibold text-white shadow-rose-button transition-all duration-200 hover:-translate-y-0.5 hover:brightness-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-primary active:translate-y-0 active:scale-[0.99]"
            >
              <span>{t("backToLogin")}</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path
                  d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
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

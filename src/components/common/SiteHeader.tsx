import { getTranslations } from "next-intl/server";
import { FloralLogo } from "@/components/common/FloralLogo";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { Link } from "@/shared/i18n";
import { MobileMenu } from "@/components/common/MobileMenu";
import { HeaderNav } from "@/components/common/HeaderNav";
import { MaskIcon } from "@/components/common/MaskIcon";
import { SITE_NAV } from "@/shared/constants/nav";
import searchIcon from "@public/images/common/icon/search.svg";
import bagIcon from "@public/images/common/icon/shopping-bag.svg";
import sparklesIcon from "@public/images/common/icon/sparkles.svg";
import userIcon from "@public/images/common/icon/user.svg";

export async function SiteHeader() {
  const t = await getTranslations("home.header");
  const tContact = await getTranslations("home.contact");

  const links = SITE_NAV.map((item) => ({
    ...item,
    label: t(`nav.${item.key}`),
  }));

  return (
    <>
      <div className="bg-plum-deep text-rose-soft">
        <div className="mx-auto flex min-h-10 max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-sm sm:px-6 lg:justify-between lg:px-8 lg:text-left">
          <p className="flex items-center gap-2">
            <MaskIcon src={sparklesIcon} className="size-4 shrink-0 text-rose-light" />
            {t("announcement")}
          </p>
          <p className="hidden text-rose-soft/70 lg:block">
            {t("hotlineLabel")}{" "}
            <a
              href="tel:19008868"
              className="font-semibold text-white transition-colors hover:text-rose-light"
            >
              {tContact("info.hotline.value")}
            </a>
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full border-b border-rose-border/70 bg-white/90 backdrop-blur-xl">
        <div className="relative mx-auto flex h-22 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label={t("brandHomeAria")}>
            <FloralLogo variant="dark" size="md" />
          </Link>

          <HeaderNav links={links} ariaLabel={t("mainNavAria")} />

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/collections"
              aria-label={t("searchAria")}
              className="hidden size-11 items-center justify-center rounded-full text-plum-body transition-colors hover:bg-rose-tint hover:text-rose-primary sm:inline-flex"
            >
              <MaskIcon src={searchIcon} className="size-6" />
            </Link>
            <Link
              href="/login"
              aria-label={t("accountAria")}
              className="hidden size-11 items-center justify-center rounded-full text-plum-body transition-colors hover:bg-rose-tint hover:text-rose-primary md:inline-flex"
            >
              <MaskIcon src={userIcon} className="size-6" />
            </Link>
            <Link
              href="/collections"
              aria-label={t("cartAria", { count: 2 })}
              className="relative inline-flex size-11 items-center justify-center rounded-full text-plum-body transition-colors hover:bg-rose-tint hover:text-rose-primary"
            >
              <MaskIcon src={bagIcon} className="size-6" />
              <span className="absolute right-0.5 top-0.5 flex size-5.5 items-center justify-center rounded-full bg-rose-primary text-xs font-bold text-white ring-2 ring-white">
                2
              </span>
            </Link>
            <div className="hidden md:block">
              <LanguageSwitcher variant="soft" size="md" />
            </div>
            <MobileMenu links={links} />
          </div>
        </div>
      </header>
    </>
  );
}

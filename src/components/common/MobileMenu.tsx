"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { Link } from "@/shared/i18n";
import { MaskIcon } from "@/components/common/MaskIcon";
import type { SiteNavItem } from "@/shared/constants/nav";
import closeIcon from "@public/images/common/icon/close.svg";
import menuIcon from "@public/images/common/icon/menu.svg";

type NavLink = SiteNavItem & { label: string };

interface MobileMenuProps {
  links: NavLink[];
}

export function MobileMenu({ links }: MobileMenuProps) {
  const t = useTranslations("home.header");
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="site-mobile-menu"
        aria-label={open ? t("mobileMenu.close") : t("mobileMenu.open")}
        className="inline-flex size-11 items-center justify-center rounded-full border border-rose-border bg-white text-plum-ink transition-colors hover:border-rose-border-strong hover:text-rose-primary"
      >
        {open ? (
          <MaskIcon src={closeIcon} className="size-6" />
        ) : (
          <MaskIcon src={menuIcon} className="size-6" />
        )}
      </button>

      {open && (
        <div
          id="site-mobile-menu"
          className="absolute inset-x-0 top-full border-b border-rose-border/80 bg-white/95 px-4 py-5 shadow-floral-card backdrop-blur-xl sm:px-6"
        >
          <nav
            aria-label={t("mobileMenu.navAria")}
            className="flex flex-col gap-1"
          >
            {links.map((link) => {
              const href = link.hash
                ? { pathname: link.pathname, hash: link.hash }
                : link.pathname;

              return (
                <Link
                  key={link.key}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-plum-body transition-colors hover:bg-rose-tint hover:text-rose-primary"
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-rose-border/70 pt-4">
            <div className="flex items-center justify-between gap-3">
              <LanguageSwitcher variant="soft" size="md" />
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="text-base font-medium text-plum-body transition-colors hover:text-rose-primary"
              >
                {t("login")}
              </Link>
            </div>
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="inline-flex h-12 items-center justify-center rounded-full bg-linear-to-r from-rose-cta-from via-rose-cta-via to-rose-cta-to px-5 text-base font-semibold text-white shadow-rose-button"
            >
              {t("register")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

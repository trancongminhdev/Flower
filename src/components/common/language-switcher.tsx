"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  LOCALE_LABELS,
  routing,
  usePathname,
  useRouter,
  type Locale,
} from "@/shared/i18n";

interface LanguageSwitcherProps {
  variant?: "soft" | "glass";
}

export function LanguageSwitcher({ variant = "soft" }: LanguageSwitcherProps) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("common");
  const [isPending, startTransition] = useTransition();

  const isGlass = variant === "glass";

  function handleSwitch(nextLocale: Locale) {
    if (nextLocale === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <div
      role="group"
      aria-label={t("languageSwitcherLabel")}
      className={`inline-flex items-center rounded-full p-0.5 transition-colors ${
        isGlass
          ? "bg-white/85 ring-1 ring-white/90 shadow-sm backdrop-blur-md"
          : "border border-rose-border bg-rose-tint"
      }`}
    >
      {routing.locales.map((code) => {
        const active = locale === code;
        const label = LOCALE_LABELS[code];

        return (
          <button
            key={code}
            type="button"
            disabled={isPending}
            onClick={() => handleSwitch(code)}
            aria-pressed={active}
            title={label.name}
            className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-primary disabled:opacity-70 cursor-pointer ${
              active
                ? "bg-white text-rose-deep shadow-[0_2px_8px_-2px_rgba(232,76,136,0.3)] ring-1 ring-rose-border/70"
                : "text-plum-muted hover:text-rose-primary"
            }`}
          >
            {label.short}
          </button>
        );
      })}
    </div>
  );
}

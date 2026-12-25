"use client";

import { useEffect, useState } from "react";
import { Link, usePathname } from "@/shared/i18n";
import type { SiteNavItem, SiteNavKey } from "@/shared/constants/nav";

type NavLink = SiteNavItem & { label: string };

interface HeaderNavProps {
  links: NavLink[];
  ariaLabel: string;
}

export function HeaderNav({ links, ariaLabel }: HeaderNavProps) {
  const pathname = usePathname();
  const [scrollKey, setScrollKey] = useState<SiteNavKey>("home");
  const activeKey =
    pathname === "/"
      ? scrollKey
      : pathname.startsWith("/collections")
        ? "collections"
        : "";

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = links
      .map((link) => {
        const element = document.getElementById(link.sectionId);
        return element ? { key: link.key, element } : null;
      })
      .filter(
        (section): section is { key: SiteNavKey; element: HTMLElement } =>
          section !== null,
      );

    let frame = 0;

    const updateActive = () => {
      frame = 0;
      const offset = window.scrollY + 140;
      let current: SiteNavKey = "home";

      for (const section of sections) {
        const top = section.element.getBoundingClientRect().top + window.scrollY;
        if (top <= offset) {
          current = section.key;
        }
      }

      setScrollKey(current);
    };

    const scheduleUpdate = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [links, pathname]);

  return (
    <nav aria-label={ariaLabel} className="hidden items-center gap-1 lg:flex">
      {links.map((link) => {
        const isActive = activeKey === link.key;
        const href = link.hash
          ? { pathname: link.pathname, hash: link.hash }
          : link.pathname;

        return (
          <Link
            key={link.key}
            href={href}
            onClick={() => setScrollKey(link.key)}
            aria-current={isActive ? "page" : undefined}
            className={
              isActive
                ? "rounded-full bg-rose-tint px-4 py-2 text-base font-semibold text-rose-primary"
                : "rounded-full px-4 py-2 text-base font-medium text-plum-body transition-colors hover:bg-rose-tint hover:text-rose-primary"
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

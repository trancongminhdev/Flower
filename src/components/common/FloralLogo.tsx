import Image from "next/image";
import blossomDark from "@public/images/common/icon/blossom-dark.svg";
import blossomLight from "@public/images/common/icon/blossom-light.svg";

interface FloralLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
}

export function FloralLogo({
  variant = "dark",
  size = "md",
}: FloralLogoProps) {
  const isLight = variant === "light";
  const iconBox =
    size === "sm" ? "size-9 rounded-xl" : "size-10 rounded-3.5";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${iconBox} relative flex items-center justify-center shrink-0 transition-transform duration-300 ${
          isLight
            ? "bg-white/20 backdrop-blur-md ring-1 ring-white/35 shadow-sm"
            : "bg-linear-to-br from-rose-soft to-rose-blush ring-1 ring-rose-border/80 shadow-floral-soft"
        }`}
        aria-hidden="true"
      >
        <Image
          src={isLight ? blossomLight : blossomDark}
          alt=""
          aria-hidden="true"
          width={22}
          height={22}
          className={size === "sm" ? "size-5" : "size-5.5"}
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-tight ${
            size === "sm" ? "text-xl" : "text-2xl"
          } ${isLight ? "text-white" : "text-plum-ink"}`}
        >
          Vườn Hường
        </span>
        <span
          className={`mt-1 text-2xs font-medium uppercase tracking-widest ${
            isLight ? "text-white/80" : "text-plum-muted"
          }`}
        >
          Flower Atelier
        </span>
      </div>
    </div>
  );
}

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
            : "bg-linear-to-br from-[#FDE6EF] to-[#F9C6DA] ring-1 ring-rose-border/80 shadow-[0_6px_16px_-6px_rgba(232,76,136,0.35)]"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={size === "sm" ? "size-5" : "size-5.5"}
        >
          {/* Minimal modern 5-petal blossom */}
          <path
            d="M16 5.5C18.5 5.5 19.8 8.8 18.6 12.2C18.1 13.7 17 14.8 16 15.2C15 14.8 13.9 13.7 13.4 12.2C12.2 8.8 13.5 5.5 16 5.5Z"
            fill={isLight ? "#FFFFFF" : "#E84C88"}
          />
          <path
            d="M25.8 12.6C26.6 15 23.9 17.3 20.3 17.2C18.7 17.2 17.3 16.5 16.6 15.7C16.7 14.6 17.3 13.2 18.6 12.2C21.4 10 25 10.2 25.8 12.6Z"
            fill={isLight ? "#FFE4EE" : "#F06297"}
          />
          <path
            d="M22.1 24.3C20.1 25.8 17.1 24 16 20.6C15.5 19.1 15.7 17.6 16.2 16.6C17.3 16.4 18.8 16.6 20.1 17.5C23 19.6 24.1 22.8 22.1 24.3Z"
            fill={isLight ? "#FFD6E6" : "#E84C88"}
          />
          <path
            d="M9.9 24.3C7.9 22.8 9 19.6 11.9 17.5C13.2 16.6 14.7 16.4 15.8 16.6C16.3 17.6 16.5 19.1 16 20.6C14.9 24 11.9 25.8 9.9 24.3Z"
            fill={isLight ? "#FFE4EE" : "#F47EA8"}
          />
          <path
            d="M6.2 12.6C7 10.2 10.6 10 13.4 12.2C14.7 13.2 15.3 14.6 15.4 15.7C14.7 16.5 13.3 17.2 11.7 17.2C8.1 17.3 5.4 15 6.2 12.6Z"
            fill={isLight ? "#FFFFFF" : "#D93B77"}
          />
          <circle
            cx="16"
            cy="16"
            r="2.6"
            fill={isLight ? "#D93B77" : "#FFF6F9"}
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-tight ${
            size === "sm" ? "text-[19px]" : "text-[22px]"
          } ${isLight ? "text-white" : "text-plum-ink"}`}
        >
          Vườn Hường
        </span>
        <span
          className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] ${
            isLight ? "text-white/80" : "text-plum-muted"
          }`}
        >
          Flower Atelier
        </span>
      </div>
    </div>
  );
}

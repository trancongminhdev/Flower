import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  action,
}: SectionHeadingProps) {
  const centered = align === "center";
  const light = tone === "light";

  return (
    <div
      className={
        centered
          ? "mx-auto max-w-2xl text-center"
          : "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
      }
    >
      <div className={centered ? "" : "max-w-2xl"}>
        <p
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${
            light ? "text-rose-light" : "text-rose-primary"
          } ${centered ? "justify-center" : ""}`}
        >
          {!centered && (
            <span
              className={`h-px w-6 ${light ? "bg-rose-light/50" : "bg-rose-primary/60"}`}
              aria-hidden="true"
            />
          )}
          {eyebrow}
          {centered && (
            <span
              className={`h-px w-6 ${light ? "bg-rose-light/50" : "bg-rose-primary/60"}`}
              aria-hidden="true"
            />
          )}
        </p>
        <h2
          className={`mt-3 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
            light ? "text-white" : "text-plum-ink"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-4 text-sm leading-relaxed sm:text-base ${
              light ? "text-rose-soft/75" : "text-plum-body"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {!centered && action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

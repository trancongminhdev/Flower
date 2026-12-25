"use client";

import Image from "next/image";
import eyeIcon from "@public/images/common/icon/eye.svg";
import eyeOffIcon from "@public/images/common/icon/eye-off.svg";
import { useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import type {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import { useTranslations } from "next-intl";

export type InputFormProps<T extends FieldValues = FieldValues> = {
  name: Path<T>;
  label: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  required?: boolean;
  type?: ComponentProps<"input">["type"];
  placeholder?: string;
  inputMode?: ComponentProps<"input">["inputMode"];
  autoComplete?: string;
  variant?: "default" | "pill";
  prefix?: ReactNode;
};

const CONTROL =
  "border text-sm text-plum-ink transition-all duration-200 focus:bg-white focus:outline-hidden focus:ring-4";
const INVALID =
  "border-rose-primary-hover focus:border-rose-primary-hover focus:ring-rose-primary/15";
const NORMAL =
  "border-rose-border hover:border-rose-border-strong focus:border-rose-primary focus:ring-rose-primary/15";

export function InputForm<T extends FieldValues = FieldValues>({
  name,
  label,
  register,
  errors,
  required,
  type = "text",
  placeholder,
  inputMode,
  autoComplete,
  variant = "default",
  prefix,
}: InputFormProps<T>) {
  const t = useTranslations("common");
  const [showPassword, setShowPassword] = useState(false);
  const fieldError = (errors as Record<string, { message?: string }>)[
    name as string
  ];
  const invalid = Boolean(fieldError);
  const id = name as string;
  const isPassword = type === "password";

  const padding =
    variant === "pill"
      ? "rounded-full bg-rose-cream px-5"
      : `rounded-xl bg-rose-canvas ${prefix ? "pl-11" : "pl-4"} ${
          isPassword ? "pr-11" : "pr-4"
        }`;

  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-plum-body"
        >
          {label}
          {required && (
            <span className="ml-1 text-rose-primary-active">*</span>
          )}
        </label>
      )}

      <div className="relative">
        {prefix && (
          <span
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-plum-muted"
            aria-hidden="true"
          >
            {prefix}
          </span>
        )}

        <input
          id={id}
          {...register(name)}
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          inputMode={inputMode}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
          className={`h-12 w-full ${CONTROL} ${
            invalid ? INVALID : NORMAL
          } ${padding} placeholder:text-plum-muted`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? t("hidePassword") : t("showPassword")}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-plum-muted transition-colors hover:text-rose-primary focus-visible:outline-2 focus-visible:outline-rose-primary cursor-pointer"
          >
            <Image
              src={showPassword ? eyeIcon : eyeOffIcon}
              width={16}
              height={16}
              alt=""
              aria-hidden="true"
              className="size-4.5"
            />
          </button>
        )}
      </div>

      {fieldError?.message && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-xs font-medium text-rose-primary-active"
        >
          {fieldError.message}
        </p>
      )}
    </div>
  );
}

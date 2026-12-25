"use client";

import type {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

export type TextareaFormProps<T extends FieldValues = FieldValues> = {
  name: Path<T>;
  label: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  required?: boolean;
  placeholder?: string;
  rows?: number;
};

const CONTROL =
  "border text-sm text-plum-ink transition-all duration-200 focus:bg-white focus:outline-hidden focus:ring-4";
const INVALID =
  "border-rose-primary-hover focus:border-rose-primary-hover focus:ring-rose-primary/15";
const NORMAL =
  "border-rose-border hover:border-rose-border-strong focus:border-rose-primary focus:ring-rose-primary/15";

export function TextareaForm<T extends FieldValues = FieldValues>({
  name,
  label,
  register,
  errors,
  required,
  placeholder,
  rows = 4,
}: TextareaFormProps<T>) {
  const fieldError = (errors as Record<string, { message?: string }>)[
    name as string
  ];
  const invalid = Boolean(fieldError);
  const id = name as string;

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

      <textarea
        id={id}
        {...register(name)}
        rows={rows}
        placeholder={placeholder}
        required={required}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className={`w-full rounded-xl bg-rose-cream px-4 py-3 ${CONTROL} ${
          invalid ? INVALID : NORMAL
        } placeholder:text-plum-muted`}
      />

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

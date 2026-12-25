"use client";

import Image from "next/image";
import checkRememberIcon from "@public/images/common/icon/check-remember.svg";
import type { ReactNode } from "react";
import type { FieldValues, Path, UseFormRegister } from "react-hook-form";

export type CheckboxFormProps<T extends FieldValues = FieldValues> = {
  name: Path<T>;
  label: ReactNode;
  register: UseFormRegister<T>;
};

export function CheckboxForm<T extends FieldValues = FieldValues>({
  name,
  label,
  register,
}: CheckboxFormProps<T>) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
      <span className="relative flex size-4.5 items-center justify-center">
        <input type="checkbox" {...register(name)} className="peer sr-only" />
        <span className="size-4.5 rounded-md border border-rose-border-strong bg-white transition-all duration-150 peer-checked:border-rose-primary peer-checked:bg-rose-primary peer-focus-visible:ring-4 peer-focus-visible:ring-rose-primary/20" />
        <Image
          src={checkRememberIcon}
          width={12}
          height={12}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute size-3 text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100"
        />
      </span>
      <span className="text-sm text-plum-body">{label}</span>
    </label>
  );
}

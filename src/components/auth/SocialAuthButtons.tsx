"use client";

import Image from "next/image";
import facebookIcon from "@public/images/auth/icon/facebook.svg";
import googleIcon from "@public/images/auth/icon/google.svg";

interface SocialAuthButtonsProps {
  onSelect: (provider: "Google" | "Facebook") => void;
  disabled?: boolean;
}

export function SocialAuthButtons({
  onSelect,
  disabled = false,
}: SocialAuthButtonsProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        disabled={disabled}
        onClick={() => onSelect("Google")}
        className="group flex h-11 items-center justify-center gap-2.5 rounded-xl border border-rose-border bg-white px-4 text-sm font-medium text-plum-ink transition-all duration-200 hover:border-rose-border-strong hover:bg-rose-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-primary active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        <Image src={googleIcon} width={16} height={16} alt="" aria-hidden="true" className="size-4.5 shrink-0" />
        <span>Google</span>
      </button>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onSelect("Facebook")}
        className="group flex h-11 items-center justify-center gap-2.5 rounded-xl border border-rose-border bg-white px-4 text-sm font-medium text-plum-ink transition-all duration-200 hover:border-rose-border-strong hover:bg-rose-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-primary active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        <Image src={facebookIcon} width={16} height={16} alt="" aria-hidden="true" className="size-4.5 shrink-0" />
        <span>Facebook</span>
      </button>
    </div>
  );
}

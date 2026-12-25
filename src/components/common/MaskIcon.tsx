import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";

interface MaskIconProps {
  src: StaticImageData;
  className?: string;
}

export function MaskIcon({ src, className = "size-5" }: MaskIconProps) {
  const maskImage = `url(${src.src})`;
  const style: CSSProperties = {
    maskImage,
    maskRepeat: "no-repeat",
    maskPosition: "center",
    maskSize: "contain",
    WebkitMaskImage: maskImage,
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    WebkitMaskSize: "contain",
  };

  return (
    <span
      aria-hidden="true"
      className={`inline-block bg-current ${className}`}
      style={style}
    />
  );
}

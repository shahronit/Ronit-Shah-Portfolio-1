import Image from "next/image";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: { width: 160, height: 36, className: "h-9 w-auto max-w-[200px]" },
  md: { width: 200, height: 44, className: "h-11 w-auto max-w-[240px]" },
} as const;

export function BrandLogo({
  src,
  alt,
  size = "md",
  className,
}: {
  src: string;
  alt: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const dim = SIZES[size];
  return (
    <Image
      src={src}
      alt={alt}
      width={dim.width}
      height={dim.height}
      className={cn("object-contain object-left", dim.className, className)}
    />
  );
}
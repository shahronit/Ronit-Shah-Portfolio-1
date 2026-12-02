import Image from "next/image";
import { cn } from "@/lib/utils";

type WorkCoverImageProps = {
  src: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Use "fill" inside a relative positioned box (default) or fixed aspect hero */
  variant?: "card" | "hero";
};

/** Next.js Image optimization returns 400 for SVG — render public SVG covers with a plain img. */
export function WorkCoverImage({
  src,
  className,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority,
  variant = "card",
}: WorkCoverImageProps) {
  const isSvg = src.toLowerCase().endsWith(".svg");

  if (isSvg) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- SVG covers are static from /public
      <img
        src={src}
        alt=""
        decoding="async"
        className={cn(
          "absolute inset-0 h-full w-full object-cover",
          variant === "hero" && "object-center",
          className
        )}
        fetchPriority={priority ? "high" : undefined}
      />
    );
  }

  return (
    <Image
      src={src}
      alt=""
      fill
      priority={priority}
      sizes={sizes}
      className={cn("object-cover", className)}
    />
  );
}
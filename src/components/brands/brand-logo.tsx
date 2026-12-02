import Image from "next/image";

const SIZES = { sm: { h: 28, w: 120 }, md: { h: 36, w: 150 } } as const;

export function BrandLogo({
  src,
  alt,
  size = "md",
}: {
  src: string;
  alt: string;
  size?: keyof typeof SIZES;
}) {
  const dim = SIZES[size];
  return (
    <Image
      src={src}
      alt={alt}
      width={dim.w}
      height={dim.h}
      className="h-8 w-auto max-w-[150px] object-contain object-left"
    />
  );
}
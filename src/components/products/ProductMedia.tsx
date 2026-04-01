import Image from "next/image";
import { marketingImages } from "@/lib/marketing-images";

type ProductMediaProps = {
  src?: string | null;
  alt: string;
  /** When true, parent must be `relative` with defined size. */
  fill: boolean;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

/**
 * Renders product photography or a soft gradient placeholder.
 * Remote URLs use `unoptimized` so any https host works without `next.config` allowlists.
 */
export function ProductMedia({
  src,
  alt,
  fill,
  sizes,
  className = "",
  imgClassName = "",
  priority = false,
}: ProductMediaProps) {
  const trimmed = src?.trim();
  if (!trimmed) {
    return (
      <Image
        src={marketingImages.shopGrid.src}
        alt={marketingImages.shopGrid.alt}
        fill={fill}
        sizes={sizes}
        priority={priority}
        className={`object-cover object-center ${imgClassName}`.trim()}
      />
    );
  }

  const isLocal = trimmed.startsWith("/");

  return (
    <Image
      src={trimmed}
      alt={alt}
      fill={fill}
      sizes={sizes}
      priority={priority}
      unoptimized={!isLocal}
      className={`object-cover object-center ${imgClassName}`.trim()}
    />
  );
}

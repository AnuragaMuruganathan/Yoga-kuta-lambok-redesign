import type { CSSProperties } from "react";
import manifest from "@/lib/image-manifest.json";

export type ImageName = keyof typeof manifest;

type ResponsiveImageProps = {
  name: ImageName;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  priority?: boolean;
  objectPosition?: CSSProperties["objectPosition"];
  mobileName?: ImageName;
};

export default function ResponsiveImage({
  name,
  alt,
  sizes,
  className,
  eager = false,
  priority = false,
  objectPosition = "center",
  mobileName,
}: ResponsiveImageProps) {
  const image = manifest[name];
  const mobileImage = mobileName ? manifest[mobileName] : null;

  const element = (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={eager ? "sync" : "async"}
      className={className}
      style={{ objectPosition }}
    />
  );

  if (!mobileImage) return element;

  return (
    <picture>
      <source media="(max-width: 1023px)" srcSet={mobileImage.srcSet} sizes="100vw" />
      {element}
    </picture>
  );
}

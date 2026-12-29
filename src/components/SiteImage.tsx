import { withBasePath } from "@/lib/base-path";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
};

export function SiteImage({
  src,
  alt,
  className,
  width,
  height,
  priority = false,
}: SiteImageProps) {
  return (
    // Local static assets must be prefixed for GitHub Pages basePath.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath(src)}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

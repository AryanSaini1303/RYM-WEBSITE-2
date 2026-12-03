import Image from "next/image";
import logo from "../../public/rym-logo.webp";

// The display asset trims the transparent margins from public/logo.png.
export default function BrandLogo({ className, sizes, alt = "RYM Grenergy", onDark = false, eager = false }) {
  const image = (
    <Image
      src={logo}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      className={`block h-auto ${className}`}
    />
  );

  if (onDark) {
    return (
      <span className="inline-flex shrink-0 rounded-lg bg-white px-3 py-2">
        {image}
      </span>
    );
  }

  return image;
}

import Image, { type ImageProps } from "next/image";

// Pre-encoded from the original 760 × 955 still to avoid a cold AVIF conversion.
// Both placements share a candidate. Animated WebP clips bypass the still sources.
const sizes = "(max-width: 767px) min(66vw, 36svh), (max-width: 1100px) 45vw, 560px";
const sources = "/images/intellion-robot-480.avif 480w, /images/intellion-robot-760.avif 760w";

type PosterProps = Pick<ImageProps, "onLoad" | "onError" | "alt"> & {
  clip?: "activation" | "greeting" | null;
  hero?: boolean;
};

export function RobotPoster({ clip, hero, alt, ...props }: PosterProps) {
  return (
    <picture>
      {!clip && <source type="image/avif" srcSet={sources} sizes={sizes} />}
      <Image
        {...props}
        alt={alt}
        src={clip ? `/images/intellion-${clip}.webp` : "/images/intellion-robot.webp"}
        unoptimized
        fill
        className="object-contain"
        loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : "auto"}
        decoding={hero ? "sync" : "async"}
      />
    </picture>
  );
}

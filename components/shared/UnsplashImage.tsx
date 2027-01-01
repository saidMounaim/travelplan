import { readPhoto, UNSPLASH_URL } from "@/lib/photo";

interface UnsplashImageProps {
  image?: string | null;
  alt: string;
  label?: string;
  className?: string;
}

const UnsplashImage = ({
  image,
  alt,
  label = "Photo",
  className,
}: UnsplashImageProps) => {
  const photo = readPhoto(image);
  if (!photo) {
    return null;
  }

  return (
    <figure className={className}>
      {/* Unsplash requires photos to be loaded from its own servers. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={alt}
        loading="lazy"
        className="rounded-2xl bg-muted object-cover w-full aspect-video"
      />
      <figcaption className="mt-2 text-xs text-muted-foreground">
        {label} by{" "}
        <a
          href={photo.profileUrl}
          target="_blank"
          rel="noopener"
          className="underline"
        >
          {photo.name}
        </a>{" "}
        on{" "}
        <a
          href={UNSPLASH_URL}
          target="_blank"
          rel="noopener"
          className="underline"
        >
          Unsplash
        </a>
      </figcaption>
    </figure>
  );
};

export default UnsplashImage;

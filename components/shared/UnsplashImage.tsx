import { readPhoto, UNSPLASH_URL } from "@/lib/photo";

interface UnsplashImageProps {
  image?: string | null;
  alt: string;
  label?: string;
}

const UnsplashImage = ({ image, alt, label = "Photo" }: UnsplashImageProps) => {
  const photo = readPhoto(image);
  if (!photo) {
    return null;
  }

  return (
    <figure className="mb-4">
      {/* Unsplash requires photos to be loaded from its own servers. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={alt}
        loading="lazy"
        className="rounded-md object-cover w-full aspect-video"
      />
      <figcaption className="mt-1 text-xs text-gray-500">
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

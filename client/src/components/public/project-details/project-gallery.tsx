"use client";

import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { TProjectImage } from "@/types/portfolio";

type TProjectGalleryProps = {
  images: TProjectImage[];
  projectName: string;
};

export function ProjectGallery({ images, projectName }: TProjectGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0] || null);

  if (!images.length) {
    return (
      <div className="flex aspect-video items-center justify-center border border-site bg-surface p-8 text-center">
        <div>
          <ImageIcon
            className="mx-auto text-muted"
            size={36}
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <p className="mt-4 text-sm font-medium uppercase tracking-[0.14em] text-highlight">
            Preview Unavailable
          </p>
        </div>
      </div>
    );
  }

  const previewImage = activeImage || images[0];
  const isRemote = previewImage.url.startsWith("http");
  const isWideCapture = previewImage.url.includes("suresale");

  return (
    <div className="animate-editorial-fade delay-2 space-y-4">
      <figure className="overflow-hidden border border-site bg-surface">
        <div
          className={cn(
            "relative w-full overflow-hidden",
            isWideCapture ? "aspect-video sm:aspect-19/7" : "aspect-2/1",
          )}
        >
          <Image
            src={previewImage.url}
            alt={previewImage.altText || projectName}
            fill
            preload
            unoptimized={isRemote}
            sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(100vw - 64px), 1320px"
            className="object-cover object-top"
          />
        </div>
      </figure>

      {images.length > 1 ? (
        <div className="grid grid-cols-3 gap-3 md:grid-cols-5">
          {images.map((image) => {
            const isActive = previewImage.id === image.id;
            const isThumbRemote = image.url.startsWith("http");

            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveImage(image)}
                className={cn(
                  "overflow-hidden border bg-surface transition-opacity",
                  isActive
                    ? "border-(--color-highlight) opacity-100"
                    : "border-site opacity-70 hover:opacity-100",
                )}
              >
                <span className="sr-only">
                  Show {image.altText || projectName}
                </span>

                <Image
                  src={image.url}
                  alt={image.altText || projectName}
                  width={480}
                  height={270}
                  unoptimized={isThumbRemote}
                  className="aspect-video h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

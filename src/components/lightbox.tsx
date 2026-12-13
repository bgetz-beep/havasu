"use client";

import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { GalleryImage } from "@/lib/types";

export function Lightbox({
  images,
  index,
  open,
  onOpenChange,
  onNavigate,
}: {
  images: GalleryImage[];
  index: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (nextIndex: number) => void;
}) {
  if (index < 0 || index >= images.length) return null;
  const image = images[index];
  const prev = () => onNavigate((index - 1 + images.length) % images.length);
  const next = () => onNavigate((index + 1) % images.length);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-5xl bg-primary border-none p-2 text-primary-foreground"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") prev();
          if (e.key === "ArrowRight") next();
        }}
      >
        <DialogTitle className="sr-only">{image.alt}</DialogTitle>
        <div className="relative aspect-video">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-contain"
          />
        </div>
        {(image.caption || image.credit) && (
          <p className="text-sm opacity-80 text-center py-2">
            {image.caption}
            {image.caption && image.credit && " · "}
            {image.credit && <>Photo by {image.credit}</>}
          </p>
        )}
        <div className="absolute inset-y-0 left-2 flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={prev}
            aria-label="Previous image"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </Button>
        </div>
        <div className="absolute inset-y-0 right-2 flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={next}
            aria-label="Next image"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

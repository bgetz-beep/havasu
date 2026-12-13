"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";

function mapsUrl() {
  const q = encodeURIComponent(
    `${SITE.venue.name}, ${SITE.venue.address}, ${SITE.venue.city}, ${SITE.venue.state} ${SITE.venue.zip}`
  );
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

export function DirectionsButton({ label = "Directions" }: { label?: string }) {
  return (
    <Button
      render={<Link href={mapsUrl()} target="_blank" rel="noopener noreferrer" />}
      nativeButton={false}
      variant="outline"
      size="lg"
    >
      <MapPin className="h-4 w-4" />
      {label}
    </Button>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { TICKETS_URL } from "@/lib/config";

const APPEAR_AFTER = 400;

export default function StickyTicketBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > APPEAR_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 bg-accent text-accent-foreground transition-transform pb-[env(safe-area-inset-bottom)] ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link
        href={TICKETS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block px-4 py-4 text-center font-display uppercase tracking-widest text-sm"
      >
        Get Tickets
      </Link>
    </div>
  );
}

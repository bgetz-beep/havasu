"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";

export function MobileMenu({ ticketsUrl }: { ticketsUrl?: string }) {
  const [open, setOpen] = useState(false);
  const items = NAV_ITEMS.map((item) =>
    item.label === "Tickets" && ticketsUrl ? { ...item, href: ticketsUrl } : item
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="font-body text-sm underline underline-offset-4"
      >
        Menu
      </button>
      {open && (
        <div className="fixed inset-0 z-50 bg-cream flex flex-col">
          <div className="flex justify-between items-center p-4 border-b-2 border-charcoal">
            <span className="font-display text-xl">Havasu Stampede</span>
            <button
              onClick={() => setOpen(false)}
              className="font-body text-sm underline underline-offset-4"
            >
              Close
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-5">
            {items.map((item) =>
              item.label === "Tickets" ? (
                <Link
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="bg-terracotta text-cream font-display text-3xl px-5 py-4 inline-block"
                >
                  Buy Tickets ↗
                </Link>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="font-display text-3xl"
                >
                  {item.label}{item.external ? " ↗" : ""}
                </Link>
              )
            )}
          </nav>
        </div>
      )}
    </>
  );
}

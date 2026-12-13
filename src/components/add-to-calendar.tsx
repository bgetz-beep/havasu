"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarPlusIcon, ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CalendarEvent } from "@/lib/calendar";
import { googleUrl, outlookUrl, yahooUrl, icsContent } from "@/lib/calendar";

export function AddToCalendar({
  event,
  label = "Add to Calendar",
}: {
  event: CalendarEvent;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const downloadIcs = () => {
    const blob = new Blob([icsContent(event)], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  type Item = { label: string; href?: string; onClick?: () => void };
  const items: Item[] = [
    { label: "Google Calendar", href: googleUrl(event) },
    { label: "Apple Calendar", onClick: downloadIcs },
    { label: "Outlook", href: outlookUrl(event) },
    { label: "Yahoo Calendar", href: yahooUrl(event) },
    { label: "Download .ics", onClick: downloadIcs },
  ];

  return (
    <div ref={ref} className="relative inline-block">
      <Button
        type="button"
        onClick={() => setOpen((o) => !o)}
        variant="outline"
        size="lg"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <CalendarPlusIcon className="h-4 w-4" />
        {label}
        <ChevronDownIcon
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </Button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 mt-2 min-w-[220px] max-w-[calc(100vw-2rem)] bg-card text-card-foreground rounded-lg shadow-xl border border-border overflow-hidden z-50"
          >
            {items.map((item, i) =>
              item.href ? (
                <a
                  key={i}
                  role="menuitem"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-sm hover:bg-muted transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={i}
                  type="button"
                  role="menuitem"
                  onClick={item.onClick}
                  className="block w-full text-left px-4 py-2.5 text-sm hover:bg-muted transition-colors"
                >
                  {item.label}
                </button>
              ),
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV, SITE } from "@/content/site";
import { TICKETS_URL } from "@/lib/config";

const SCROLL_THRESHOLD = 40;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      animate={{
        backgroundColor: scrolled ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0)",
        borderColor: scrolled ? "var(--border)" : "rgba(229, 229, 229, 0)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur border-b"
    >
      <motion.div
        animate={{ paddingTop: scrolled ? 8 : 20, paddingBottom: scrolled ? 8 : 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="mx-auto max-w-7xl flex items-center justify-between px-4"
      >
        <Link href="/" className="flex items-center gap-3">
          <motion.div
            animate={{ width: scrolled ? 48 : 96, height: scrolled ? 60 : 120 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Image
              src="/images/logo/lhs-logo.jpg"
              alt={SITE.name}
              fill
              priority
              sizes="120px"
              className="object-contain"
            />
          </motion.div>
          <span className="sr-only">{SITE.name}</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-display tracking-wide text-sm uppercase hover:text-accent transition-colors ${
                scrolled ? "text-foreground" : "text-primary-foreground drop-shadow"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={TICKETS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden lg:inline-flex items-center rounded-md px-5 py-2.5 font-display uppercase tracking-widest text-sm transition-colors ${
            scrolled
              ? "bg-accent text-accent-foreground hover:bg-accent/90"
              : "bg-accent text-accent-foreground hover:bg-accent/90 drop-shadow"
          }`}
        >
          Tickets
        </Link>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className={`lg:hidden ${scrolled ? "" : "text-primary-foreground"}`}
                aria-label="Open menu"
              />
            }
          >
            <Menu className="h-6 w-6" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle className="sr-only">{SITE.shortName}</SheetTitle>
              <div className="relative mx-auto h-24 w-40">
                <Image
                  src="/images/logo/lhs-logo.jpg"
                  alt={SITE.name}
                  fill
                  sizes="160px"
                  className="object-contain"
                />
              </div>
            </SheetHeader>
            <nav className="flex flex-col gap-4 mt-6 px-4">
              {NAV.map((item) => (
                <SheetClose
                  key={item.href}
                  render={<Link href={item.href} />}
                  className="font-display tracking-wide text-lg uppercase hover:text-accent transition-colors text-left"
                >
                  {item.label}
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </motion.div>
    </motion.header>
  );
}

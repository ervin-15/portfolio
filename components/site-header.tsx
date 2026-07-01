"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4">
      <div
        className={cn(
          "mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full border px-3 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-4 sm:py-3",
          scrolled ? "border-white/12 bg-slate-950/75 shadow-glow" : "border-white/8 bg-slate-950/50"
        )}
      >
        <Link href="#top" className="group inline-flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-sm font-semibold text-white shadow-lg shadow-sky-500/20">
            JE
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-semibold text-white">John Ervin Javier</span>
            <span className="block text-xs text-slate-400">Portfolio</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <Button href="#contact" size="sm" className="hidden md:inline-flex">
            Contact Me
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-11 w-11 rounded-full px-0 lg:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 bg-slate-950/85 px-3 py-3 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="mx-auto flex h-full max-h-[calc(100vh-1.5rem)] max-w-2xl flex-col overflow-y-auto rounded-3xl border border-white/10 bg-slate-950/90 p-5 shadow-glow"
              initial={{ y: 20, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.98 }}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Navigation</span>
                <Button variant="outline" size="sm" className="h-10 w-10 rounded-full px-0" onClick={() => setOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="mt-8 grid gap-3">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-base text-white transition hover:bg-white/10"
                    >
                      {item.label}
                      <span className="text-slate-400">-&gt;</span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto grid gap-3 pt-8 sm:grid-cols-2">
                <ThemeToggle />
                <Button href="#contact" onClick={() => setOpen(false)}>
                  Contact Me
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "@/components/logo";
import { navLinks } from "@/lib/site-config";
import { cn } from "@/lib/utils";

function AnnouncementBar() {
  return (
    <div className="relative z-10 border-b border-white/10 bg-zinc-900 text-zinc-100 dark:bg-zinc-950">
      <div className="container mx-auto flex items-center justify-center gap-2 px-4 py-2.5 text-center text-xs sm:text-sm">
        <span className="hidden sm:inline-flex items-center rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-blue-400">
          New
        </span>
        <span className="text-zinc-300">
          Limited spots — Book your free AI strategy consultation
        </span>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1 font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap"
        >
          Claim Your Spot
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <AnnouncementBar />
        <div
          className={cn(
            "border-b transition-all duration-300",
            isScrolled
              ? "border-border/60 bg-background/90 backdrop-blur-xl shadow-sm"
              : "border-border/40 bg-background/95 backdrop-blur-md"
          )}
        >
          <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="group shrink-0">
                <Logo />
              </Link>

              <div className="hidden xl:flex items-center gap-0.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      pathname === link.href
                        ? "text-blue-500 bg-blue-500/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <ThemeToggle />
                <Button asChild size="sm" className="hidden sm:inline-flex bg-blue-600 hover:bg-blue-500 shadow-none">
                  <Link href="/contact">Book Consultation</Link>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="xl:hidden"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Toggle menu"
                >
                  {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </nav>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="xl:hidden border-t border-border bg-background"
              >
                <div className="container mx-auto px-4 py-3 space-y-0.5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "block px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
                        pathname === link.href
                          ? "bg-blue-500/10 text-blue-500"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Button asChild className="w-full mt-3 bg-blue-600 hover:bg-blue-500">
                    <Link href="/contact">Book Consultation</Link>
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
      {/* Spacer — matches fixed header height (banner + nav) */}
      <div className="h-[6.5rem]" aria-hidden="true" />
    </>
  );
}

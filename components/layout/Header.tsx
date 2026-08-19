"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { getOlamkalUrl } from "@/lib/olamkal";

const navItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/a-propos" },
  { key: "aestheticMedicine", href: "/medecine-esthetique" },
  { key: "nutrition", href: "/nutrition" },
  { key: "generalMedicine", href: "/medecine-generale" },
  { key: "contact", href: "/contact" },
] as const;

export function Header() {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="font-serif text-xl text-navy" onClick={() => setOpen(false)}>
          {t("siteName")}
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`relative font-sans text-sm transition-colors duration-300 after:absolute after:-bottom-1 after:inset-x-0 after:h-px after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  isActive ? "text-gold after:scale-x-100" : "text-navy/80 hover:text-gold"
                }`}
              >
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LocaleSwitcher />
          <Button href={getOlamkalUrl(locale)} variant="primary" className="!px-5 !py-2.5 text-xs">
            {t("cta.bookAppointment")}
          </Button>
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="text-navy lg:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy/10 bg-ivory px-6 py-6 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`font-sans text-base transition-colors duration-300 ${
                  pathname === item.href ? "text-gold" : "text-navy/80 hover:text-gold"
                }`}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex items-center justify-between gap-4">
            <LocaleSwitcher />
            <Button href={getOlamkalUrl(locale)} variant="primary" className="!px-5 !py-2.5 text-xs">
              {t("cta.bookAppointment")}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

import { useTranslations } from "next-intl";
import { MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";

const navItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/a-propos" },
  { key: "aestheticMedicine", href: "/medecine-esthetique" },
  { key: "nutrition", href: "/nutrition" },
  { key: "generalMedicine", href: "/medecine-generale" },
  { key: "contact", href: "/contact" },
] as const;

export function Footer() {
  const t = useTranslations("common");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy/10 bg-navy text-ivory">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 sm:px-8 lg:grid-cols-3 lg:px-10">
        <div>
          <p className="font-serif text-xl">{t("siteName")}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/70">
            {t("footer.description")}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {t("footer.sitemap")}
          </p>
          <nav className="mt-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="text-sm text-ivory/75 transition-colors duration-300 hover:text-gold"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {t("footer.addressLabel")}
          </p>
          <div className="mt-4 flex items-start gap-3 text-sm text-ivory/75">
            <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" />
            <span>{t("footer.address")}</span>
          </div>
          <div className="mt-3 flex items-center gap-3 text-sm text-ivory/75">
            <Phone size={18} strokeWidth={1.5} className="shrink-0 text-gold" />
            <a
              href={`tel:${t("footer.phone").replace(/\s/g, "")}`}
              className="transition-colors duration-300 hover:text-gold"
            >
              {t("footer.phone")}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-6 py-5 text-center text-xs text-ivory/50 sm:px-8 lg:px-10">
        © {year} {t("siteName")} — {t("footer.rights")}
      </div>
    </footer>
  );
}

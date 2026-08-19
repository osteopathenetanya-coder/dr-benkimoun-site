import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { MapPin, Phone, Clock3, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { getOlamkalUrl } from "@/lib/olamkal";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title") };
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const address = t("address");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${address}, Israel`
  )}`;

  return (
    <>
      <PageHeader eyebrow={tCommon("nav.contact")} title={t("title")} intro={t("intro")} />

      <section className="bg-ivory">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:items-start">
          <FadeIn className="flex flex-col gap-6">
            <div className="flex items-start gap-4 rounded-2xl border border-navy/10 bg-white/70 p-6">
              <MapPin size={22} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy/50">
                  {t("addressLabel")}
                </p>
                <p className="mt-1 font-serif text-lg text-navy">{address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-navy/10 bg-white/70 p-6">
              <Phone size={22} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy/50">
                  {t("phoneLabel")}
                </p>
                <a
                  href={`tel:${t("phone").replace(/\s/g, "")}`}
                  className="mt-1 block font-serif text-lg text-navy hover:text-gold"
                >
                  {t("phone")}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-navy/10 bg-white/70 p-6">
              <Clock3 size={22} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy/50">
                  {t("hoursLabel")}
                </p>
                <p className="mt-1 text-base text-navy/80">{t("hours")}</p>
              </div>
            </div>

            <Button href={getOlamkalUrl(locale as Locale)} className="mt-2 self-start">
              {t("cta")}
            </Button>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-navy/10 bg-ivory-dark"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, rgba(26,39,68,0.05) 0, rgba(26,39,68,0.05) 1px, transparent 1px, transparent 16px), repeating-linear-gradient(-45deg, rgba(26,39,68,0.05) 0, rgba(26,39,68,0.05) 1px, transparent 1px, transparent 16px)",
              }}
            >
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
                <MapPin size={32} strokeWidth={1.5} className="text-navy" />
                <p className="font-serif text-lg text-navy">{t("mapPlaceholder")}</p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-navy"
                >
                  Google Maps <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}

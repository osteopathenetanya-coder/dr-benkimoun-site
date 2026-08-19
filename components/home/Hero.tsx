import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { getOlamkalUrl } from "@/lib/olamkal";

export function Hero() {
  const t = useTranslations("home.hero");
  const locale = useLocale() as Locale;

  return (
    <section className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute -top-24 end-[-10%] h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 start-[-10%] h-72 w-72 rounded-full bg-navy/5 blur-3xl" />

      <Container className="relative grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-center lg:py-32">
        <FadeIn className="flex flex-col items-start gap-6">
          <span className="rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
            {t("eyebrow")}
          </span>
          <h1 className="font-serif text-4xl leading-tight text-navy sm:text-5xl lg:text-[3.25rem]">
            {t("title")}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-navy/70">
            {t("subtitle")}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <Button href={getOlamkalUrl(locale)}>{t("cta")}</Button>
            <Button href="/a-propos" variant="outline">
              {t("ctaSecondary")}
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-navy/10 shadow-xl">
            <Image
              src="/images/home-hero.jpg"
              alt={t("imageCaption")}
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover object-[78%_22%]"
            />
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

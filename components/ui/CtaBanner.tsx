import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { getOlamkalUrl } from "@/lib/olamkal";

export function CtaBanner({
  title,
  text,
  ctaLabel,
}: {
  title: string;
  text: string;
  ctaLabel: string;
}) {
  const locale = useLocale() as Locale;

  return (
    <section className="bg-navy text-ivory">
      <Container className="py-20 sm:py-24">
        <FadeIn className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl">{title}</h2>
          <p className="text-base leading-relaxed text-ivory/75">{text}</p>
          <Button href={getOlamkalUrl(locale)}>{ctaLabel}</Button>
        </FadeIn>
      </Container>
    </section>
  );
}

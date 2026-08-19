import { useTranslations } from "next-intl";
import { HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";

export function Approach() {
  const t = useTranslations("home.approach");

  return (
    <section className="bg-ivory-dark">
      <Container className="py-20 sm:py-28">
        <FadeIn className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
            <HeartHandshake size={26} strokeWidth={1.5} />
          </div>
          <h2 className="font-serif text-3xl text-navy sm:text-4xl">{t("title")}</h2>
          <p className="text-lg leading-relaxed text-navy/70">{t("text")}</p>
        </FadeIn>
      </Container>
    </section>
  );
}

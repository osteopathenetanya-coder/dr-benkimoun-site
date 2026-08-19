import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function ExperienceBand() {
  const t = useTranslations("home.experience");

  return (
    <section className="bg-navy text-ivory">
      <Container className="py-16 sm:py-20">
        <FadeIn className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <AnimatedCounter
            value={30}
            suffix="+"
            className="shrink-0 font-serif text-6xl text-gold sm:text-7xl"
          />
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl">{t("title")}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
              {t("text")}
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

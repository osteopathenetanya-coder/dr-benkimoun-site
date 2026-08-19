import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Syringe, Droplet, Sparkles, Waves, Gem, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ContentSection } from "@/components/ui/ContentSection";
import { StepsSection } from "@/components/ui/StepsSection";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/schema";

const treatmentIcons = [Syringe, Droplet, Sparkles, Waves, Gem];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aestheticMedicine" });
  return { title: t("title"), description: t("intro") };
}

export default async function AestheticMedicinePage({
  params,
}: PageProps<"/[locale]/medecine-esthetique">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "aestheticMedicine" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tCtaFinal = await getTranslations({ locale, namespace: "home.ctaFinal" });
  const treatments = t.raw("treatments.items") as {
    title: string;
    description: string;
    href?: string;
  }[];
  const zones = t.raw("zones.items") as string[];
  const precautionItems = t.raw("precautions.items") as string[];
  const steps = t.raw("procedure.steps") as { title: string; text: string }[];
  const faqItems = t.raw("faq.items") as { question: string; answer: string }[];

  return (
    <>
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <PageHeader eyebrow={tCommon("nav.aestheticMedicine")} title={t("title")} intro={t("intro")} />

      <section className="bg-ivory">
        <Container className="py-16 sm:py-20">
          <FadeIn>
            {/* PLACEHOLDER - remplacer par photo réelle validée de la salle de soin */}
            <div className="flex aspect-[21/9] w-full items-center justify-center rounded-3xl border border-navy/10 bg-gradient-to-br from-ivory-dark to-navy/10">
              <span className="text-xs uppercase tracking-widest text-navy/40">
                Photo de la salle de soin
              </span>
            </div>
          </FadeIn>
        </Container>
      </section>

      <ContentSection
        title={t("indications.title")}
        text={t("indications.text")}
        tone="ivory-dark"
      />

      <section className="bg-ivory">
        <Container className="pb-20 sm:pb-24">
          <h2 className="font-serif text-2xl text-navy sm:text-3xl">
            {t("treatments.title")}
          </h2>
          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((item, i) => (
              <StaggerItem key={item.title}>
                <Card
                  icon={treatmentIcons[i]}
                  title={item.title}
                  description={item.description}
                  href={item.href}
                  linkLabel={tCommon("cta.learnMore")}
                />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <StepsSection
        title={t("procedure.title")}
        text={t("procedure.text")}
        steps={steps}
        tone="ivory-dark"
      />

      <section className="bg-ivory">
        <Container className="py-20 sm:py-24">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl text-navy sm:text-3xl">{t("zones.title")}</h2>
          </FadeIn>
          <StaggerGroup
            className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3"
            staggerDelay={0.03}
          >
            {zones.map((zone) => (
              <StaggerItem
                key={zone}
                className="inline-block rounded-full border border-navy/15 bg-white/70 px-4 py-2 text-sm text-navy/80"
              >
                {zone}
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <ContentSection
        title={t("precautions.title")}
        text={t("precautions.text")}
        items={precautionItems}
        tone="ivory-dark"
      />

      <section className="bg-ivory">
        <Container className="py-20 sm:py-24">
          <FadeIn className="mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-3xl border border-gold/30 bg-gold/5 p-10 text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
              <Users size={24} strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-2xl text-navy sm:text-3xl">{t("pricing.title")}</h2>
            <p className="text-base leading-relaxed text-navy/70">{t("pricing.text")}</p>
          </FadeIn>
        </Container>
      </section>

      <Faq title={t("faq.title")} items={faqItems} tone="ivory-dark" />

      <CtaBanner
        title={tCtaFinal("title")}
        text={tCtaFinal("text")}
        ctaLabel={tCtaFinal("cta")}
      />
    </>
  );
}

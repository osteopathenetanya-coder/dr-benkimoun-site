import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Apple, Activity, Ear } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ContentSection } from "@/components/ui/ContentSection";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/schema";

const icons = [Apple, Activity, Ear];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nutrition" });
  return { title: t("title"), description: t("intro") };
}

export default async function NutritionPage({
  params,
}: PageProps<"/[locale]/nutrition">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "nutrition" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tCtaFinal = await getTranslations({ locale, namespace: "home.ctaFinal" });
  const items = t.raw("services.items") as { title: string; description: string }[];
  const indicationItems = t.raw("indications.items") as string[];
  const faqItems = t.raw("faq.items") as { question: string; answer: string }[];

  return (
    <>
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <PageHeader eyebrow={tCommon("nav.nutrition")} title={t("title")} intro={t("intro")} />

      <ContentSection
        title={t("indications.title")}
        text={t("indications.text")}
        items={indicationItems}
        tone="ivory"
      />

      <section className="bg-ivory-dark">
        <Container className="py-20 sm:py-24">
          <h2 className="font-serif text-2xl text-navy sm:text-3xl">
            {t("services.title")}
          </h2>
          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <StaggerItem key={item.title}>
                <Card
                  icon={icons[i]}
                  title={item.title}
                  description={item.description}
                  className="bg-white"
                />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <ContentSection title={t("procedure.title")} text={t("procedure.text")} tone="ivory" />

      <ContentSection title={t("results.title")} text={t("results.text")} tone="ivory-dark" />

      <Faq title={t("faq.title")} items={faqItems} tone="ivory" />

      <CtaBanner
        title={tCtaFinal("title")}
        text={tCtaFinal("text")}
        ctaLabel={tCtaFinal("cta")}
      />
    </>
  );
}

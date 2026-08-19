import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContentSection } from "@/components/ui/ContentSection";
import { StepsSection } from "@/components/ui/StepsSection";
import { Faq } from "@/components/ui/Faq";
import { Card } from "@/components/ui/Card";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "acideHyaluronique" });
  return { title: t("title"), description: t("intro") };
}

export default async function AcideHyaluroniquePage({
  params,
}: PageProps<"/[locale]/medecine-esthetique/acide-hyaluronique">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "acideHyaluronique" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tCtaFinal = await getTranslations({ locale, namespace: "home.ctaFinal" });
  const indicationItems = t.raw("indications.items") as string[];
  const steps = t.raw("procedure.steps") as { title: string; text: string }[];
  const precautionItems = t.raw("precautions.items") as string[];
  const faqItems = t.raw("faq.items") as { question: string; answer: string }[];

  return (
    <>
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <PageHeader
        eyebrow={tCommon("nav.aestheticMedicine")}
        title={t("title")}
        intro={t("intro")}
        backHref="/medecine-esthetique"
        backLabel={t("backLink")}
      />

      <ContentSection
        title={t("indications.title")}
        text={t("indications.text")}
        items={indicationItems}
        tone="ivory"
      />

      <StepsSection
        title={t("procedure.title")}
        text={t("procedure.text")}
        steps={steps}
        tone="ivory-dark"
      />

      <ContentSection title={t("results.title")} text={t("results.text")} tone="ivory" />

      <section className="bg-ivory-dark">
        <Container className="py-16 sm:py-20">
          <div className="mx-auto max-w-md">
            <Card
              title={t("related.title")}
              description={t("related.text")}
              href={t("related.href")}
              linkLabel={tCommon("cta.learnMore")}
              className="bg-white"
            />
          </div>
        </Container>
      </section>

      <ContentSection
        title={t("precautions.title")}
        text={t("precautions.text")}
        items={precautionItems}
        tone="ivory"
      />

      <Faq title={t("faq.title")} items={faqItems} tone="ivory-dark" />

      <CtaBanner
        title={tCtaFinal("title")}
        text={tCtaFinal("text")}
        ctaLabel={tCtaFinal("cta")}
      />
    </>
  );
}

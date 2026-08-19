import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { ShieldCheck, Search, Pill, Users, House } from "lucide-react";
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

const icons = [ShieldCheck, Search, Pill, Users];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "generalMedicine" });
  return { title: t("title"), description: t("intro") };
}

export default async function GeneralMedicinePage({
  params,
}: PageProps<"/[locale]/medecine-generale">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "generalMedicine" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tCtaFinal = await getTranslations({ locale, namespace: "home.ctaFinal" });
  const items = t.raw("services.items") as { title: string; description: string }[];
  const indicationItems = t.raw("indications.items") as string[];
  const steps = t.raw("procedure.steps") as { title: string; text: string }[];
  const faqItems = t.raw("faq.items") as { question: string; answer: string }[];

  return (
    <>
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <PageHeader eyebrow={tCommon("nav.generalMedicine")} title={t("title")} intro={t("intro")} />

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

      <section className="bg-ivory">
        <Container className="py-20 sm:py-24">
          <h2 className="font-serif text-2xl text-navy sm:text-3xl">
            {t("services.title")}
          </h2>
          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2">
            {items.map((item, i) => (
              <StaggerItem key={item.title}>
                <Card icon={icons[i]} title={item.title} description={item.description} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="bg-ivory-dark">
        <Container className="py-20 sm:py-24">
          <FadeIn className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-3xl border border-gold/30 bg-white/70 p-10 text-center shadow-sm">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
              <House size={26} strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-3xl text-navy">{t("homeVisits.title")}</h2>
            <p className="text-base leading-relaxed text-navy/70">
              {t("homeVisits.text")}
            </p>
          </FadeIn>
        </Container>
      </section>

      <Faq title={t("faq.title")} items={faqItems} tone="ivory" />

      <CtaBanner
        title={tCtaFinal("title")}
        text={tCtaFinal("text")}
        ctaLabel={tCtaFinal("cta")}
      />
    </>
  );
}

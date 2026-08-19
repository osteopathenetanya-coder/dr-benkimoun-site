import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, Languages, Award, Layers, House } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/schema";

const whyChooseIcons = [Languages, Award, Layers, House];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title") };
}

export default async function AboutPage({
  params,
}: PageProps<"/[locale]/a-propos">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tCtaFinal = await getTranslations({ locale, namespace: "home.ctaFinal" });
  const diplomas = t.raw("diplomas.items") as string[];
  const whyChooseItems = t.raw("whyChoose.items") as { title: string; text: string }[];
  const faqItems = t.raw("faq.items") as { question: string; answer: string }[];

  return (
    <>
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <PageHeader eyebrow={tCommon("tagline")} title={t("title")} intro={t("intro")} />

      <section className="bg-ivory">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:items-start">
          <FadeIn className="lg:sticky lg:top-28">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-navy/10 shadow-xl">
              <Image
                src="/images/about-doctor.jpg"
                alt={t("title")}
                fill
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover object-[80%_50%]"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="flex flex-col gap-10">
            <div>
              <h2 className="font-serif text-2xl text-navy sm:text-3xl">
                {t("journey.title")}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-navy/70">
                {t("journey.text")}
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-navy sm:text-3xl">
                {t("diplomas.title")}
              </h2>
              <StaggerGroup className="mt-5 flex flex-col gap-3" staggerDelay={0.06}>
                {diplomas.map((item) => (
                  <StaggerItem key={item}>
                    <div className="flex items-start gap-3 rounded-xl border border-navy/10 bg-white/70 p-4">
                      <GraduationCap
                        size={20}
                        strokeWidth={1.5}
                        className="mt-0.5 shrink-0 text-gold"
                      />
                      <span className="text-sm leading-relaxed text-navy/80">{item}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </FadeIn>
        </Container>
      </section>

      <section className="bg-ivory-dark">
        <Container className="py-20 sm:py-24">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl text-navy sm:text-3xl">
              {t("approach.title")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy/70">
              {t("approach.text")}
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="bg-ivory">
        <Container className="py-20 sm:py-24">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl text-navy sm:text-3xl">
              {t("whyChoose.title")}
            </h2>
          </FadeIn>
          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2">
            {whyChooseItems.map((item, i) => (
              <StaggerItem key={item.title}>
                <Card icon={whyChooseIcons[i]} title={item.title} description={item.text} />
              </StaggerItem>
            ))}
          </StaggerGroup>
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

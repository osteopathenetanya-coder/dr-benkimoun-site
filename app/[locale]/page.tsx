import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { ExperienceBand } from "@/components/home/ExperienceBand";
import { ExpertiseGrid } from "@/components/home/ExpertiseGrid";
import { Approach } from "@/components/home/Approach";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default async function HomePage({
  params,
}: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "home.ctaFinal" });

  return (
    <>
      <Hero />
      <ExperienceBand />
      <ExpertiseGrid />
      <Approach />
      <CtaBanner title={t("title")} text={t("text")} ctaLabel={t("cta")} />
    </>
  );
}

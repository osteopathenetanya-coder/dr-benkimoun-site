import { useTranslations } from "next-intl";
import { Stethoscope, Leaf, Sparkles, Syringe, Droplet } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";

const icons = [Sparkles, Syringe, Droplet, Leaf, Stethoscope];

export function ExpertiseGrid() {
  const t = useTranslations("home.expertise");
  const items = t.raw("items") as { title: string; description: string }[];

  return (
    <section className="bg-ivory">
      <Container className="py-20 sm:py-28">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} align="center" />
        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <StaggerItem key={item.title}>
              <Card icon={icons[i]} title={item.title} description={item.description} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

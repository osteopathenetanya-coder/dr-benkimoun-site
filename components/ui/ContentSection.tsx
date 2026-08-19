import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";

export function ContentSection({
  title,
  text,
  items,
  tone = "ivory",
}: {
  title: string;
  text: string;
  items?: string[];
  tone?: "ivory" | "ivory-dark";
}) {
  return (
    <section className={tone === "ivory" ? "bg-ivory" : "bg-ivory-dark"}>
      <Container className="py-16 sm:py-20">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl text-navy sm:text-3xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-navy/70">{text}</p>
          {items && (
            <StaggerGroup
              as="ul"
              className="mt-6 grid gap-3 sm:grid-cols-2"
              staggerDelay={0.05}
            >
              {items.map((item) => (
                <StaggerItem
                  key={item}
                  as="li"
                  className="flex items-start gap-2.5 text-sm text-navy/80"
                >
                  <Check size={16} strokeWidth={2} className="mt-1 shrink-0 text-gold" />
                  <span>{item}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </FadeIn>
      </Container>
    </section>
  );
}

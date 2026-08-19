import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";

type FaqItem = { question: string; answer: string };

export function Faq({
  title,
  items,
  tone = "ivory",
}: {
  title: string;
  items: FaqItem[];
  tone?: "ivory" | "ivory-dark";
}) {
  return (
    <section className={tone === "ivory" ? "bg-ivory" : "bg-ivory-dark"}>
      <Container className="py-20 sm:py-24">
        <SectionHeading title={title} align="center" />
        <StaggerGroup
          className="mx-auto mt-10 flex max-w-2xl flex-col gap-3"
          staggerDelay={0.06}
        >
          {items.map((item) => (
            <StaggerItem key={item.question}>
              <details className="group rounded-xl border border-navy/10 bg-white/70 p-5 open:bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-navy marker:content-none">
                  {item.question}
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-gold transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-navy/70">{item.answer}</p>
              </details>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

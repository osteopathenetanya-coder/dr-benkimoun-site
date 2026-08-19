import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";

type Step = { title: string; text: string };

export function StepsSection({
  title,
  text,
  steps,
  tone = "ivory",
}: {
  title: string;
  text?: string;
  steps: Step[];
  tone?: "ivory" | "ivory-dark";
}) {
  return (
    <section className={tone === "ivory" ? "bg-ivory" : "bg-ivory-dark"}>
      <Container className="py-16 sm:py-20">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl text-navy sm:text-3xl">{title}</h2>
          {text && <p className="mt-4 text-base leading-relaxed text-navy/70">{text}</p>}
          <StaggerGroup as="ol" className="mt-8 flex flex-col gap-6" staggerDelay={0.1}>
            {steps.map((step, i) => (
              <StaggerItem key={step.title} as="li" className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-gold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-lg text-navy">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy/70">{step.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </FadeIn>
      </Container>
    </section>
  );
}

import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { Link } from "@/i18n/navigation";

export function PageHeader({
  eyebrow,
  title,
  intro,
  backHref,
  backLabel,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <section className="border-b border-navy/10 bg-ivory-dark">
      <Container className="py-16 sm:py-20">
        <FadeIn className="max-w-3xl">
          {backHref && backLabel && (
            <Link
              href={backHref}
              className="mb-4 inline-flex items-center gap-1.5 text-sm text-navy/60 transition-colors hover:text-gold"
            >
              <ArrowLeft size={15} className="rtl:rotate-180" />
              {backLabel}
            </Link>
          )}
          <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {eyebrow}
          </span>
          <h1 className="mt-3 font-serif text-4xl text-navy sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-navy/70">{intro}</p>
        </FadeIn>
      </Container>
    </section>
  );
}

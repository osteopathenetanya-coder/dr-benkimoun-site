import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type CardProps = {
  icon?: LucideIcon;
  title: string;
  description: string;
  className?: string;
  href?: string;
  linkLabel?: string;
};

export function Card({
  icon: Icon,
  title,
  description,
  className = "",
  href,
  linkLabel,
}: CardProps) {
  const content = (
    <>
      {Icon && (
        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy/5 text-gold transition-colors duration-300 group-hover:bg-gold/15">
          <Icon size={22} strokeWidth={1.5} />
        </div>
      )}
      <h3 className="font-serif text-xl text-navy">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-navy/70">{description}</p>
      {href && (
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold">
          {linkLabel}
          <ArrowRight size={15} className="rtl:rotate-180" />
        </span>
      )}
    </>
  );

  const classes = `group block rounded-2xl border border-navy/10 bg-white/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg hover:shadow-navy/5 ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return <div className={classes}>{content}</div>;
}

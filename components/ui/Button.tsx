import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "outline" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gold text-navy hover:bg-gold-light shadow-sm hover:shadow-[0_10px_28px_-8px_rgba(201,161,90,0.55)]",
  outline:
    "border border-navy/30 text-navy hover:border-gold hover:bg-gold/10",
  ghost: "text-navy hover:text-gold",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-sans text-sm font-medium tracking-wide transition-all duration-300 ease-out hover:scale-[1.025] active:scale-[0.97]";

type ButtonProps = {
  href?: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

export function Button({
  href,
  variant = "primary",
  className = "",
  children,
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
}

import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 uppercase tracking-[0.18em] text-xs sm:text-sm font-medium transition-all duration-300 ease-out px-8 py-4 focus-visible:outline-2 focus-visible:outline-offset-4";

const variants = {
  primary: "bg-charcoal text-ivory hover:bg-sage-deep",
  outline: "border border-charcoal/40 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  ghost: "border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory/10",
  light: "bg-ivory text-charcoal hover:bg-cream",
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: keyof typeof variants;
}

export function ButtonLink({ href, variant = "primary", className, children, ...props }: ButtonLinkProps) {
  const isExternal = href.startsWith("http");
  const classes = cn(base, variants[variant], className);

  if (isExternal) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
}

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

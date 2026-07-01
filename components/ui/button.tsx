import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "default" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "bg-primary text-primary-foreground shadow-glow hover:-translate-y-0.5 hover:bg-primary/90",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:-translate-y-0.5",
  ghost: "bg-transparent text-foreground hover:bg-white/5",
  outline:
    "border border-border bg-transparent text-foreground hover:bg-white/5 hover:-translate-y-0.5"
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base"
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", href, external, children, type, ...props }, ref) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
      variantClasses[variant],
      sizeClasses[size],
      className
    );

    if (href) {
      const isExternal = external || /^(https?:|mailto:|tel:)/.test(href);
      if (isExternal) {
        const anchorProps = props as React.AnchorHTMLAttributes<HTMLAnchorElement>;
        return (
          <a
            className={classes}
            href={href}
            target={external || href.startsWith("http") ? "_blank" : undefined}
            rel={external || href.startsWith("http") ? "noreferrer" : undefined}
            {...anchorProps}
          >
            {children}
          </a>
        );
      }

      const linkProps = props as React.AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <Link className={classes} href={href} {...linkProps}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} type={type ?? "button"} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

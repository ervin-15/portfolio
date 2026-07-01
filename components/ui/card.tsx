import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/8 bg-white/[0.06] p-5 shadow-glow backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/[0.08] sm:p-6",
        className
      )}
      {...props}
    />
  );
}

import { cn } from "@/lib/utils";

/** Champagne-gold lotus divider */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 24"
      className={cn("mx-auto h-5 w-48 text-gold", className)}
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 12h78" stroke="currentColor" strokeWidth="0.8" />
      <path d="M160 12h78" stroke="currentColor" strokeWidth="0.8" />
      <path d="M86 12l4-4 4 4-4 4z" fill="currentColor" />
      <path d="M146 12l4-4 4 4-4 4z" fill="currentColor" />
      <path
        d="M120 3c4 4 6 7 6 9s-2 5-6 9c-4-4-6-7-6-9s2-5 6-9z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path d="M120 12c6-5 12-6 18-4-3 5-10 7-18 4z" stroke="currentColor" strokeWidth="0.9" />
      <path d="M120 12c-6-5-12-6-18-4 3 5 10 7 18 4z" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="120" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  className,
  tone = "default",
}: {
  eyebrow: string;
  title: string;
  className?: string;
  tone?: "default" | "light";
}) {
  return (
    <div className={cn("text-center", className)}>
      <p className={cn("eyebrow", tone === "light" && "text-gold-soft")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl",
          tone === "light" ? "text-ivory" : "text-peacock-deep",
        )}
      >
        {title}
      </h2>
      <Ornament className="mt-4" />
    </div>
  );
}

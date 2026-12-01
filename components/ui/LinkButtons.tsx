import Link from "next/link";
import { cn } from "@/lib/utils";

/** The home page's solid green button: lifts and darkens on hover. */
export function SolidLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3",
        "text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(90,187,74,0.55)]",
        "transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-600 hover:shadow-[0_12px_28px_-8px_rgba(90,187,74,0.65)]",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className,
      )}
    >
      {children}
    </Link>
  );
}

/** Outlined link with the home page's left-to-right green fill on hover. */
export function FillLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/fill relative inline-flex items-center justify-center overflow-hidden",
        "border border-primary bg-white text-sm font-semibold text-foreground",
        "transition-colors duration-300 ease-out hover:text-white",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/fill:scale-x-100"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Link>
  );
}

import { cn } from "@/lib/utils";

/** Initials until there is a photo. */
export function AuthorAvatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white",
        className,
      )}
    >
      {initials}
    </span>
  );
}

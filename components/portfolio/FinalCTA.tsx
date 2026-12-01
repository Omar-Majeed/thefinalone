import { ClosingCta } from "@/components/ui/ClosingCta";

export function FinalCTA({ className }: { className?: string }) {
  return (
    <ClosingCta title="Let's put your business in good company." className={className}>
      Tell us what you&apos;re building. We&apos;ll help you find the right way to bring it to
      life.
    </ClosingCta>
  );
}

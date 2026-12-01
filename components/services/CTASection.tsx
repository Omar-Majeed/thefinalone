import { ClosingCta } from "@/components/ui/ClosingCta";

export function CTASection({ className }: { className?: string }) {
  return (
    <ClosingCta title="Need a custom solution for your business?" className={className}>
      Tell us your requirements. We&apos;ll help you choose the right service and build it
      right.
    </ClosingCta>
  );
}

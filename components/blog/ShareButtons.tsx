import { Share2 } from "lucide-react";
import { CopyButton } from "./CopyButton";

const BUTTON =
  "inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

export function ShareButtons({ url }: { url: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <CopyButton label="Copy link" className={BUTTON} />
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={BUTTON}
      >
        <Share2 className="h-4 w-4" aria-hidden />
        Share on LinkedIn
      </a>
    </div>
  );
}

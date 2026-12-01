import Image from "next/image";
import type { PortfolioProject } from "@/constants/portfolio";

/** Project screenshot inside a browser bar, or a phone for mobile shots. */
export function DeviceFrame({
  project,
  priority = false,
  sizes,
}: {
  project: PortfolioProject;
  priority?: boolean;
  sizes: string;
}) {
  const { src, alt, orientation } = project.screenshot;

  if (orientation === "mobile") {
    return (
      <div className="mx-auto w-full max-w-[280px] rounded-[38px] border border-foreground/15 bg-foreground p-2 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.5)]">
        <Image
          src={src}
          alt={alt}
          width={750}
          height={1624}
          priority={priority}
          sizes="280px"
          className="max-h-[520px] w-full rounded-[30px] object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_30px_60px_-40px_rgba(15,23,42,0.35)]">
      <div className="flex items-center gap-1.5 border-b border-[#E5E7EB] bg-background-alt px-4 py-2.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB]" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={1920}
        height={1080}
        priority={priority}
        sizes={sizes}
        className="block h-auto w-full"
      />
    </div>
  );
}

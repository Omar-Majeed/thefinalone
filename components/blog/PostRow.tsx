import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPostMeta } from "@/constants/blog";
import { PostDate, PostTags } from "./PostMeta";

/** One post per row: date, then title and description, then an arrow. */
export function PostRow({ post, as: Title = "h2" }: { post: BlogPostMeta; as?: "h2" | "h3" }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group/row grid gap-3 rounded-xl py-7 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:py-9 lg:grid-cols-[180px_minmax(0,1fr)_48px] lg:gap-10"
    >
      <PostDate post={post} className="lg:flex-col lg:items-start lg:gap-y-2 lg:pt-1.5" />

      <span className="block max-w-3xl">
        <Title className="text-balance text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover/row:text-primary sm:text-2xl lg:text-[1.75rem] lg:leading-[1.25]">
          {post.title}
        </Title>
        <span className="mt-3 block text-pretty text-sm leading-relaxed text-[#6B7280] sm:text-base">
          {post.description}
        </span>
        <span className="mt-4 block">
          <PostTags tags={post.tags} />
        </span>
      </span>

      {/* Same left-to-right green fill as the home page buttons. */}
      <span
        aria-hidden
        className="relative hidden h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-primary text-primary transition-colors duration-300 group-hover/row:text-white lg:flex"
      >
        <span className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/row:scale-x-100" />
        <ArrowRight className="relative h-5 w-5" strokeWidth={2} />
      </span>
    </Link>
  );
}

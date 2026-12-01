import { Calendar, Clock } from "lucide-react";
import type { BlogPostMeta } from "@/constants/blog";
import { cn } from "@/lib/utils";

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function PostTags({ tags }: { tags: BlogPostMeta["tags"] }) {
  return (
    <span className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary"
        >
          {tag}
        </span>
      ))}
    </span>
  );
}

export function PostDate({ post, className }: { post: BlogPostMeta; className?: string }) {
  return (
    <span className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#6B7280]", className)}>
      <span className="inline-flex items-center gap-1.5">
        <Calendar className="h-3.5 w-3.5" aria-hidden />
        {formatDate(post.publishedDate)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" aria-hidden />
        {post.readTimeMinutes} min read
      </span>
    </span>
  );
}

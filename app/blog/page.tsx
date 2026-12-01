import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PostRow } from "@/components/blog/PostRow";
import { CTASection } from "@/components/services/CTASection";
import { canonical } from "@/lib/seo";
import { BLOG_POSTS } from "@/constants/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering, product, and hiring decisions behind the products Axenity has shipped. Case-study writeups, architecture posts, and opinionated technical notes.",
  alternates: canonical("/blog"),
};

export default function BlogIndex() {
  const posts = [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime(),
  );

  return (
    <main className="bg-background text-foreground">
      <Breadcrumb path="/blog" />

      <section className="bg-background-alt py-14 sm:py-16 lg:py-20">
        <div className="container">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <span aria-hidden className="h-px w-8 bg-current" />
            Notes
          </p>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Engineering, product, and the decisions behind the builds
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg">
            Honest walkthroughs of the systems we&apos;ve shipped —
            architecture, cost, the almost-failures, and what we&apos;d do
            differently next time.
          </p>
        </div>
      </section>

      <section className="bg-white py-6 sm:py-10 lg:py-14">
        <div className="container">
          <ul className="divide-y divide-[#E5E7EB]">
            {posts.map((post) => (
              <li key={post.slug}>
                <PostRow post={post} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}

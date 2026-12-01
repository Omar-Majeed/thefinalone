import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AuthorAvatar } from "@/components/blog/AuthorAvatar";
import { PostDate, PostTags } from "@/components/blog/PostMeta";
import { PostRow } from "@/components/blog/PostRow";
import { PostToc, type Heading } from "@/components/blog/PostToc";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { H2 } from "@/components/blog/prose";
import { CTASection } from "@/components/services/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { canonical } from "@/lib/seo";
import { AUTHORS, BLOG_POSTS, type BlogPostMeta } from "@/constants/blog";
import { PORTFOLIO_PROJECTS } from "@/constants/portfolio";
import { SERVICE } from "@/constants/services-page";
import { SITE_CONFIG } from "@/constants/site";

import AiBookingAgentTyreShop from "@/components/blog/posts/ai-booking-agent-tyre-shop";
import PwaVsNativeAppForRestaurants from "@/components/blog/posts/pwa-vs-native-app-for-restaurants";
import ModularMonolithVsMicroservices from "@/components/blog/posts/modular-monolith-vs-microservices";
import RedisSessionIdempotencyRaceCondition from "@/components/blog/posts/redis-session-idempotency-race-condition";

interface Params {
  params: Promise<{ slug: string }>;
}

const POST_COMPONENTS: Record<string, () => React.ReactElement> = {
  "ai-booking-agent-tyre-shop": AiBookingAgentTyreShop,
  "pwa-vs-native-app-for-restaurants": PwaVsNativeAppForRestaurants,
  "modular-monolith-vs-microservices": ModularMonolithVsMicroservices,
  "redis-session-idempotency-race-condition": RedisSessionIdempotencyRaceCondition,
};

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Post not found" };
  const author = AUTHORS[post.authorId];
  return {
    title: post.title,
    description: post.description,
    alternates: canonical(`/blog/${slug}`),
    authors: [{ name: author.name }],
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedDate,
      modifiedTime: post.updatedDate ?? post.publishedDate,
      authors: [author.name],
      tags: post.tags,
    },
  };
}

function articleSchema(post: BlogPostMeta) {
  const author = AUTHORS[post.authorId];
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  const url = `${base}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    inLanguage: "en-AU",
    datePublished: post.publishedDate,
    dateModified: post.updatedDate ?? post.publishedDate,
    keywords: post.tags.join(", "),
    author: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      worksFor: { "@id": `${base}/#organization` },
    },
    publisher: { "@id": `${base}/#organization` },
    mainEntityOfPage: url,
    url,
  };
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

/** Reads the contents list from the post itself, so it can never drift from it. */
function headingsOf(body: ReactElement): Heading[] {
  const { children } = body.props as { children?: ReactNode };
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ id?: string; children?: ReactNode }>(child)) return [];
    if (child.type !== H2 || !child.props.id) return [];
    return [{ id: child.props.id, text: textOf(child.props.children).trim() }];
  });
}

/** The two other posts that share the most tags with this one. */
function relatedPosts(post: BlogPostMeta) {
  const shared = (other: BlogPostMeta) => other.tags.filter((t) => post.tags.includes(t)).length;
  return BLOG_POSTS.filter((other) => other.slug !== post.slug)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, 2);
}

const NEXT_CARD =
  "group/card flex flex-col rounded-xl border border-[#E5E7EB] bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-20px_rgba(17,24,39,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

function NextCard({
  href,
  label,
  title,
  detail,
  action,
}: {
  href: string;
  label: string;
  title: string;
  detail: string;
  action: string;
}) {
  return (
    <Link href={href} className={NEXT_CARD}>
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{label}</span>
      <span className="mt-2 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        {title}
      </span>
      <span className="mt-1 text-sm leading-relaxed text-[#6B7280] sm:text-base">{detail}</span>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
        {action}
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-1"
          strokeWidth={2}
          aria-hidden
        />
      </span>
    </Link>
  );
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  const Body = POST_COMPONENTS[post.slug];
  if (!Body) notFound();

  const body = Body();
  const author = AUTHORS[post.authorId];
  const url = `${SITE_CONFIG.url.replace(/\/$/, "")}/blog/${post.slug}`;
  const relatedProject = post.relatedProjectSlug
    ? PORTFOLIO_PROJECTS.find((p) => p.slug === post.relatedProjectSlug)
    : undefined;
  const relatedService = Object.values(SERVICE).find((s) => s.href === post.relatedServicePath);

  return (
    <main className="bg-background text-foreground">
      <Breadcrumb path={`/blog/${slug}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(post)) }}
      />

      <section className="bg-background-alt pb-12 pt-8 sm:pb-16 lg:pb-20">
        <div className="container">
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#6B7280] transition-colors duration-300 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All posts
          </Link>

          <div className="mt-6 max-w-4xl">
            <PostTags tags={post.tags} />
            <h1 className="mt-5 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {post.title}
            </h1>
            <p className="mt-5 max-w-3xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg">
              {post.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-3">
                <AuthorAvatar name={author.name} />
                <div className="text-sm">
                  <p className="font-semibold text-foreground">{author.name}</p>
                  <p className="text-[#6B7280]">{author.role}</p>
                </div>
              </div>
              <PostDate post={post} />
            </div>
          </div>
        </div>
      </section>

      <div className="container grid gap-8 py-10 sm:py-14 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 lg:py-20">
        <PostToc headings={headingsOf(body)} />

        <div className="min-w-0 max-w-[760px]">
          <article>{body}</article>

          <div className="mt-12 border-t border-[#E5E7EB] pt-8">
            <ShareButtons url={url} />
            <div className="mt-8 flex gap-4 rounded-xl border border-[#E5E7EB] bg-background-alt p-5 sm:p-6">
              <AuthorAvatar name={author.name} className="h-14 w-14 text-base" />
              <div>
                <p className="text-lg font-semibold tracking-tight text-foreground">{author.name}</p>
                <p className="text-sm text-[#6B7280]">{author.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                  {author.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-background-alt py-12 sm:py-16 lg:py-20">
        <div className="container">
          {(relatedProject || relatedService) && (
            <div className="mb-12 grid gap-4 sm:gap-6 lg:mb-16 lg:grid-cols-2 [&>:only-child]:lg:col-span-2">
              {relatedProject && (
                <NextCard
                  href={`/portfolio/${relatedProject.slug}`}
                  label="The case study"
                  title={relatedProject.clientName}
                  detail={relatedProject.shortDescription}
                  action="View project"
                />
              )}
              {relatedService && (
                <NextCard
                  href={relatedService.href}
                  label="Working on this?"
                  title={relatedService.title}
                  detail="How we help teams ship this kind of work."
                  action="Explore"
                />
              )}
            </div>
          )}

          <SectionHeading title="More posts" />
          <ul className="mt-4 divide-y divide-[#E5E7EB]">
            {relatedPosts(post).map((other) => (
              <li key={other.slug}>
                <PostRow post={other} as="h3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection className="bg-white" />
      <Footer />
    </main>
  );
}

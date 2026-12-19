import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import {
  getBlogBySlug,
  getPublishedBlogs,
  getSiteSettings,
} from "@/lib/data-service";
import { formatDate } from "@/lib/utils";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    alternates: { canonical: `/knowledge-base/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.excerpt,
      publishedTime: post.publishedAt,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
  };
}

function renderFormattedContent(content: string) {
  const blocks = content.split(/\n\n+/);
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("## ")) {
      return (
        <h2
          key={index}
          className="mt-10 font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-3xl"
        >
          {trimmed.replace(/^##\s+/, "")}
        </h2>
      );
    }

    if (trimmed.startsWith("### ")) {
      return (
        <h3
          key={index}
          className="mt-8 font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]"
        >
          {trimmed.replace(/^###\s+/, "")}
        </h3>
      );
    }

    const lines = trimmed.split("\n");
    if (lines.every((l) => /^(-|\d+\.)\s+/.test(l.trim()))) {
      return (
        <ul key={index} className="mt-4 list-disc space-y-2.5 pl-5 text-[#444444] dark:text-[#D4D4D4]">
          {lines.map((line, i) => (
            <li key={i} className="leading-relaxed">
              {line.trim().replace(/^(-|\d+\.)\s+/, "").replace(/\*\*/g, "")}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="mt-4 text-base leading-relaxed text-[#444444] dark:text-[#D4D4D4]">
        {trimmed.replace(/\*\*/g, "")}
      </p>
    );
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) notFound();

  const [allPosts, settings] = await Promise.all([
    getPublishedBlogs(),
    getSiteSettings(),
  ]);

  const related = allPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.publishedAt || post.createdAt,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="bg-white py-14 dark:bg-[#0F0F0F] lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/knowledge-base"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Knowledge Base</span>
          </Link>

          <div className="mt-6">
            <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
              {post.category}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-[#666666] dark:text-[#A3A3A3]">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-[#EAEAEA] py-4 text-xs font-semibold text-[#666666] dark:border-[#262626] dark:text-[#A3A3A3]">
              <div className="flex items-center gap-2 text-[#171717] dark:text-[#F5F5F4]">
                <User className="h-4 w-4 text-[#F5B900]" />
                <span>
                  {post.author.name} — {post.author.role}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#F5B900]" />
                <span>{formatDate(post.publishedAt || post.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#F5B900]" />
                <span>{post.readingTime} min read</span>
              </div>
            </div>
          </div>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>

          <div className="mt-10">{renderFormattedContent(post.content)}</div>

          {post.tags.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-2 border-t border-[#EAEAEA] pt-6 dark:border-[#262626]">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#EAEAEA] bg-[#FAFAF7] px-3 py-1 text-xs font-semibold text-[#171717] dark:border-[#2A2A2A] dark:bg-[#181818] dark:text-[#F5F5F4]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
              Related Articles
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/knowledge-base/${item.slug}`}
                  className="rounded-2xl border border-[#EAEAEA] bg-white p-6 transition hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5B900]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCtaSection
        settings={settings}
        source={`knowledge-base/${post.slug}`}
      />
    </div>
  );
}

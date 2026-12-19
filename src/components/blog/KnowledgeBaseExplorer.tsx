"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { BlogDTO } from "@/types";

interface KnowledgeBaseExplorerProps {
  posts: BlogDTO[];
}

export function KnowledgeBaseExplorer({ posts }: KnowledgeBaseExplorerProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [posts, search, selectedCategory]);

  const featuredPosts = posts.filter((p) => p.featured).slice(0, 2);

  return (
    <div className="space-y-14">
      {/* Featured Strip (when no active search/filter) */}
      {!search && selectedCategory === "All" && featuredPosts.length > 0 && (
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
            Featured Guides
          </span>
          <div className="mt-4 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/knowledge-base/${post.slug}`}
                className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] transition hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#181818] sm:grid-cols-12"
              >
                <div className="relative aspect-[16/10] sm:col-span-5 sm:aspect-auto">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <span className="inline-block rounded bg-[#FFC928] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#171717]">
                      {post.category}
                    </span>
                    <h2 className="mt-3 font-display text-xl font-extrabold leading-snug text-[#171717] group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]">
                      {post.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between text-xs font-semibold text-[#666666] dark:text-[#A3A3A3]">
                    <span>{post.author.name}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingTime} min read
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Search & Categories */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-5 dark:border-[#2A2A2A] dark:bg-[#181818] md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-[#FFC928] text-[#171717]"
                  : "border border-[#EAEAEA] bg-white text-[#666666] hover:text-[#171717] dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666] dark:text-[#A3A3A3]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search playbooks & articles..."
            className="w-full rounded-lg border border-[#EAEAEA] bg-white py-2.5 pl-10 pr-4 text-sm text-[#171717] outline-none focus:border-[#FFC928] dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#F5F5F4] dark:placeholder:text-[#737373]"
          />
        </div>
      </div>

      {/* Article Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-12 text-center dark:border-[#2A2A2A] dark:bg-[#181818]">
          <h3 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
            No matching articles found
          </h3>
          <p className="mt-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
            Try another keyword or clear your category filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white transition hover:-translate-y-1 hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
            >
              <Link
                href={`/knowledge-base/${post.slug}`}
                className="relative aspect-[16/10] overflow-hidden"
              >
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <span className="absolute left-4 top-4 rounded-md bg-[#FFC928] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#171717]">
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-[#666666] dark:text-[#A3A3A3]">
                  <span>{formatDate(post.publishedAt || post.createdAt)}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readingTime} min read
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-extrabold leading-snug text-[#171717] dark:text-[#F5F5F4]">
                  <Link
                    href={`/knowledge-base/${post.slug}`}
                    className="hover:text-[#F5B900] dark:hover:text-[#FFC928]"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                  {post.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#EAEAEA] pt-4 dark:border-[#2A2A2A]">
                  <div className="text-xs">
                    <div className="font-bold text-[#171717] dark:text-[#F5F5F4]">
                      {post.author.name}
                    </div>
                    <div className="text-[#666666] dark:text-[#A3A3A3]">{post.author.role}</div>
                  </div>
                  <Link
                    href={`/knowledge-base/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#171717] group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]"
                  >
                    <span>Read</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

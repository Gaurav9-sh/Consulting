"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Search, X } from "lucide-react";
import type { ProjectDTO } from "@/types";

interface ProjectsExplorerProps {
  initialProjects: ProjectDTO[];
}

const PAGE_SIZE = 6;

export function ProjectsExplorer({ initialProjects }: ProjectsExplorerProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(initialProjects.map((p) => p.category)))],
    [initialProjects]
  );

  const locations = useMemo(
    () => ["All", ...Array.from(new Set(initialProjects.map((p) => p.location)))],
    [initialProjects]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialProjects.filter((p) => {
      const matchCat =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchLoc =
        selectedLocation === "All" || p.location === selectedLocation;
      const matchQuery =
        !q ||
        p.brandName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q);
      return matchCat && matchLoc && matchQuery;
    });
  }, [initialProjects, search, selectedCategory, selectedLocation]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedLocation("All");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div>
      {/* Filter Bar */}
      <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-5 dark:border-[#2A2A2A] dark:bg-[#181818]">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666] dark:text-[#A3A3A3]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search brand, city, or format..."
              className="w-full rounded-lg border border-[#EAEAEA] bg-white py-2.5 pl-10 pr-4 text-sm text-[#171717] outline-none focus:border-[#FFC928] dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#F5F5F4] dark:placeholder:text-[#737373]"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by category"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full rounded-lg border border-[#EAEAEA] bg-white px-3.5 py-2.5 text-sm text-[#171717] outline-none focus:border-[#FFC928] dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#F5F5F4]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by location"
              value={selectedLocation}
              onChange={(e) => {
                setSelectedLocation(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full rounded-lg border border-[#EAEAEA] bg-white px-3.5 py-2.5 text-sm text-[#171717] outline-none focus:border-[#FFC928] dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#F5F5F4]"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === "All" ? "All Locations" : loc}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center md:col-span-1">
            {(search ||
              selectedCategory !== "All" ||
              selectedLocation !== "All") && (
              <button
                type="button"
                onClick={resetFilters}
                title="Reset filters"
                className="flex h-10 w-full items-center justify-center rounded-lg border border-[#EAEAEA] bg-white text-[#171717] hover:bg-[#FFF7D9] dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#F5F5F4] dark:hover:bg-[#262626]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs font-semibold text-[#666666] dark:text-[#A3A3A3]">
        <span>
          Showing {visible.length} of {filtered.length} case studies
        </span>
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-12 text-center dark:border-[#2A2A2A] dark:bg-[#181818]">
          <h3 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
            No matching case studies found
          </h3>
          <p className="mt-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
            Try clearing your search or selecting another category or location.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-lg bg-[#FFC928] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white transition-all hover:-translate-y-1 hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAFAF7] dark:bg-[#141414]"
              >
                <Image
                  src={project.coverImage}
                  alt={project.brandName}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <span className="absolute left-4 top-4 rounded-md bg-[#FFC928] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#171717]">
                  {project.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#666666] dark:text-[#A3A3A3]">
                  <MapPin className="h-3.5 w-3.5 text-[#F5B900]" />
                  <span>{project.location}</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                  {project.brandName}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                  {project.description}
                </p>

                <div className="mt-6">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#171717] group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-7 py-3.5 text-sm font-bold text-[#171717] transition hover:bg-[#F5B900]"
          >
            <span>Load More Case Studies</span>
          </button>
        </div>
      )}
    </div>
  );
}

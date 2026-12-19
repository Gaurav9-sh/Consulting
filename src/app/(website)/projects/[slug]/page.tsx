import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import {
  getProjectBySlug,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/data-service";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: project.seo?.metaTitle || `${project.brandName} Case Study`,
    description: project.seo?.metaDescription || project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.brandName} | Hospitality Case Study`,
      description: project.description,
      images: project.coverImage ? [{ url: project.coverImage }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const [allProjects, settings] = await Promise.all([
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  const related = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Projects</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#666666] dark:text-[#A3A3A3]">
                  <MapPin className="h-3.5 w-3.5 text-[#F5B900]" />
                  <span>{project.location}</span>
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                {project.logo && (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#EAEAEA] bg-white p-1.5 dark:border-[#2A2A2A]">
                    <Image
                      src={project.logo}
                      alt={`${project.brandName} logo`}
                      fill
                      className="object-contain"
                      sizes="56px"
                    />
                  </div>
                )}
                <h1 className="font-display text-4xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
                  {project.brandName}
                </h1>
              </div>

              <p className="mt-5 text-lg leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                {project.description}
              </p>

              {project.results && project.results.length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {project.results.map((r) => (
                    <div
                      key={r.label}
                      className="rounded-xl border border-[#EAEAEA] bg-white p-4 dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
                    >
                      <div className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#FFC928]">
                        {r.metric}
                      </div>
                      <div className="mt-1 text-xs font-medium text-[#666666] dark:text-[#A3A3A3]">
                        {r.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A]">
                <Image
                  src={project.coverImage}
                  alt={project.brandName}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview, Challenges & Solutions */}
      <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              Project Overview
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
              Scope &amp; Strategic Mandate
            </h2>
            <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
              {project.overview}
            </p>
            {project.resultsSummary && (
              <p className="mt-4 rounded-xl border border-[#FFC928] bg-[#FFF7D9]/60 p-4 text-sm font-semibold text-[#171717] dark:bg-[#FFC928]/15 dark:text-[#F5F5F4]">
                {project.resultsSummary}
              </p>
            )}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-8 dark:border-[#2A2A2A] dark:bg-[#181818]">
              <h3 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Operational Challenges
              </h3>
              <ul className="mt-6 space-y-4">
                {project.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B900]" />
                    <span className="text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                      {c}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#FFC928] bg-[#FFF7D9]/55 p-8 dark:bg-[#FFC928]/10">
              <h3 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Consulting Solutions Deployed
              </h3>
              <ul className="mt-6 space-y-4">
                {project.solutions.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#171717] dark:text-[#FFC928]" />
                    <span className="text-sm font-semibold leading-relaxed text-[#171717] dark:text-[#F5F5F4]">
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-16">
              <h3 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Project Visuals
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {project.gallery.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A]"
                  >
                    <Image
                      src={imgUrl}
                      alt={`${project.brandName} gallery ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="border-t border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Related Case Studies
              </h2>
              <Link
                href="/projects"
                className="text-sm font-bold text-[#171717] underline decoration-[#FFC928] decoration-2 underline-offset-4 dark:text-[#F5F5F4]"
              >
                All Projects →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white transition hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.coverImage}
                      alt={p.brandName}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5B900]">
                      {p.category} • {p.location}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                      {p.brandName}
                    </h3>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#171717] group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]">
                      <span>Read Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCtaSection
        settings={settings}
        source={`projects/${project.slug}`}
      />
    </div>
  );
}

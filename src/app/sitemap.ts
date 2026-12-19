import type { MetadataRoute } from "next";
import {
  getPublishedBlogs,
  getPublishedProjects,
  getPublishedServices,
} from "@/lib/data-service";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXTAUTH_URL || "https://solishospitality.com"
  ).replace(/\/$/, "");

  const [services, projects, posts] = await Promise.all([
    getPublishedServices(),
    getPublishedProjects(),
    getPublishedBlogs(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/services/build",
    "/services/scale",
    "/services/sustain",
    "/projects",
    "/knowledge-base",
    "/partners",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: s.updatedAt ? new Date(s.updatedAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogRoutes = posts.map((b) => ({
    url: `${baseUrl}/knowledge-base/${b.slug}`,
    lastModified: b.updatedAt ? new Date(b.updatedAt) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes];
}

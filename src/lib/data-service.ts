import { unstable_cache } from "next/cache";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import Service from "@/models/Service";
import Project from "@/models/Project";
import Client from "@/models/Client";
import Testimonial from "@/models/Testimonial";
import Blog from "@/models/Blog";
import SiteSettings from "@/models/SiteSettings";
import {
  DEFAULT_BLOGS,
  DEFAULT_CLIENTS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from "@/lib/default-data";
import type {
  BlogDTO,
  ClientDTO,
  ProjectDTO,
  ServiceCategory,
  ServiceDTO,
  SiteSettingsDTO,
  TestimonialDTO,
} from "@/types";

function serialize<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

const fetchCachedSiteSettings = unstable_cache(
  async (): Promise<SiteSettingsDTO> => {
    await connectDB();
    const settings = await SiteSettings.findOne().lean();
    if (!settings) return DEFAULT_SITE_SETTINGS;
    return serialize<SiteSettingsDTO>(settings);
  },
  ["site-settings"],
  { revalidate: 60, tags: ["site-settings"] }
);

export async function getSiteSettings(): Promise<SiteSettingsDTO> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_SITE_SETTINGS;
  }
  try {
    return await fetchCachedSiteSettings();
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

const fetchCachedServices = unstable_cache(
  async (categoryKey: string): Promise<ServiceDTO[]> => {
    await connectDB();
    const query: Record<string, unknown> = { status: "Published" };
    if (categoryKey !== "all") query.category = categoryKey;
    const services = await Service.find(query)
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
    if (services.length === 0) {
      const filtered =
        categoryKey !== "all"
          ? DEFAULT_SERVICES.filter((s) => s.category === categoryKey)
          : DEFAULT_SERVICES;
      return filtered.map((s, idx) => ({ ...s, _id: `default-service-${idx}` }));
    }
    return serialize<ServiceDTO[]>(services);
  },
  ["published-services"],
  { revalidate: 60, tags: ["services"] }
);

export async function getPublishedServices(
  category?: ServiceCategory
): Promise<ServiceDTO[]> {
  if (!isDatabaseConfigured()) {
    const filtered = category
      ? DEFAULT_SERVICES.filter((s) => s.category === category)
      : DEFAULT_SERVICES;
    return filtered.map((s, idx) => ({ ...s, _id: `default-service-${idx}` }));
  }
  try {
    return await fetchCachedServices(category || "all");
  } catch {
    const filtered = category
      ? DEFAULT_SERVICES.filter((s) => s.category === category)
      : DEFAULT_SERVICES;
    return filtered.map((s, idx) => ({ ...s, _id: `default-service-${idx}` }));
  }
}

const fetchCachedServiceBySlug = unstable_cache(
  async (slug: string): Promise<ServiceDTO | null> => {
    await connectDB();
    const service = await Service.findOne({ slug, status: "Published" }).lean();
    if (!service) {
      const fallback = DEFAULT_SERVICES.find((s) => s.slug === slug);
      return fallback ? { ...fallback, _id: `default-service-${slug}` } : null;
    }
    return serialize<ServiceDTO>(service);
  },
  ["service-by-slug"],
  { revalidate: 60, tags: ["services"] }
);

export async function getServiceBySlug(
  slug: string
): Promise<ServiceDTO | null> {
  if (!isDatabaseConfigured()) {
    const found = DEFAULT_SERVICES.find((s) => s.slug === slug);
    return found ? { ...found, _id: `default-service-${slug}` } : null;
  }
  try {
    return await fetchCachedServiceBySlug(slug);
  } catch {
    const fallback = DEFAULT_SERVICES.find((s) => s.slug === slug);
    return fallback ? { ...fallback, _id: `default-service-${slug}` } : null;
  }
}

const fetchCachedProjects = unstable_cache(
  async (featuredOnly: boolean, limit: number): Promise<ProjectDTO[]> => {
    await connectDB();
    const query: Record<string, unknown> = { status: "Published" };
    if (featuredOnly) query.featured = true;
    let dbQuery = Project.find(query).sort({ featured: -1, createdAt: -1 });
    if (limit > 0) dbQuery = dbQuery.limit(limit);
    const projects = await dbQuery.lean();
    if (projects.length === 0) {
      let list = DEFAULT_PROJECTS.map((p, idx) => ({
        ...p,
        _id: `default-project-${idx}`,
      }));
      if (featuredOnly) list = list.filter((p) => p.featured);
      if (limit > 0) list = list.slice(0, limit);
      return list;
    }
    return serialize<ProjectDTO[]>(projects);
  },
  ["published-projects"],
  { revalidate: 60, tags: ["projects"] }
);

export async function getPublishedProjects(options?: {
  featured?: boolean;
  limit?: number;
}): Promise<ProjectDTO[]> {
  const featured = Boolean(options?.featured);
  const limit = options?.limit ?? 0;

  if (!isDatabaseConfigured()) {
    let list = DEFAULT_PROJECTS.map((p, idx) => ({
      ...p,
      _id: `default-project-${idx}`,
    }));
    if (featured) list = list.filter((p) => p.featured);
    if (limit > 0) list = list.slice(0, limit);
    return list;
  }
  try {
    return await fetchCachedProjects(featured, limit);
  } catch {
    let list = DEFAULT_PROJECTS.map((p, idx) => ({
      ...p,
      _id: `default-project-${idx}`,
    }));
    if (featured) list = list.filter((p) => p.featured);
    if (limit > 0) list = list.slice(0, limit);
    return list;
  }
}

const fetchCachedProjectBySlug = unstable_cache(
  async (slug: string): Promise<ProjectDTO | null> => {
    await connectDB();
    const project = await Project.findOne({ slug, status: "Published" }).lean();
    if (!project) {
      const fallback = DEFAULT_PROJECTS.find((p) => p.slug === slug);
      return fallback ? { ...fallback, _id: `default-project-${slug}` } : null;
    }
    return serialize<ProjectDTO>(project);
  },
  ["project-by-slug"],
  { revalidate: 60, tags: ["projects"] }
);

export async function getProjectBySlug(
  slug: string
): Promise<ProjectDTO | null> {
  if (!isDatabaseConfigured()) {
    const found = DEFAULT_PROJECTS.find((p) => p.slug === slug);
    return found ? { ...found, _id: `default-project-${slug}` } : null;
  }
  try {
    return await fetchCachedProjectBySlug(slug);
  } catch {
    const fallback = DEFAULT_PROJECTS.find((p) => p.slug === slug);
    return fallback ? { ...fallback, _id: `default-project-${slug}` } : null;
  }
}

const fetchCachedClients = unstable_cache(
  async (): Promise<ClientDTO[]> => {
    await connectDB();
    const clients = await Client.find({ status: "Active" })
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
    if (clients.length === 0) {
      return DEFAULT_CLIENTS.map((c, idx) => ({
        ...c,
        _id: `default-client-${idx}`,
      }));
    }
    return serialize<ClientDTO[]>(clients);
  },
  ["active-clients"],
  { revalidate: 60, tags: ["clients"] }
);

export async function getActiveClients(): Promise<ClientDTO[]> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_CLIENTS.map((c, idx) => ({ ...c, _id: `default-client-${idx}` }));
  }
  try {
    return await fetchCachedClients();
  } catch {
    return DEFAULT_CLIENTS.map((c, idx) => ({ ...c, _id: `default-client-${idx}` }));
  }
}

const fetchCachedTestimonials = unstable_cache(
  async (): Promise<TestimonialDTO[]> => {
    await connectDB();
    const items = await Testimonial.find({ status: "Published" })
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();
    if (items.length === 0) {
      return DEFAULT_TESTIMONIALS.map((t, idx) => ({
        ...t,
        _id: `default-testimonial-${idx}`,
      }));
    }
    return serialize<TestimonialDTO[]>(items);
  },
  ["published-testimonials"],
  { revalidate: 60, tags: ["testimonials"] }
);

export async function getPublishedTestimonials(): Promise<TestimonialDTO[]> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_TESTIMONIALS.map((t, idx) => ({
      ...t,
      _id: `default-testimonial-${idx}`,
    }));
  }
  try {
    return await fetchCachedTestimonials();
  } catch {
    return DEFAULT_TESTIMONIALS.map((t, idx) => ({
      ...t,
      _id: `default-testimonial-${idx}`,
    }));
  }
}

const fetchCachedBlogs = unstable_cache(
  async (): Promise<BlogDTO[]> => {
    await connectDB();
    const posts = await Blog.find({ status: "Published" })
      .sort({ featured: -1, publishedAt: -1, createdAt: -1 })
      .lean();
    if (posts.length === 0) {
      return DEFAULT_BLOGS.map((b, idx) => ({ ...b, _id: `default-blog-${idx}` }));
    }
    return serialize<BlogDTO[]>(posts);
  },
  ["published-blogs"],
  { revalidate: 60, tags: ["blogs"] }
);

export async function getPublishedBlogs(): Promise<BlogDTO[]> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_BLOGS.map((b, idx) => ({ ...b, _id: `default-blog-${idx}` }));
  }
  try {
    return await fetchCachedBlogs();
  } catch {
    return DEFAULT_BLOGS.map((b, idx) => ({ ...b, _id: `default-blog-${idx}` }));
  }
}

const fetchCachedBlogBySlug = unstable_cache(
  async (slug: string): Promise<BlogDTO | null> => {
    await connectDB();
    const post = await Blog.findOne({ slug, status: "Published" }).lean();
    if (!post) {
      const fallback = DEFAULT_BLOGS.find((b) => b.slug === slug);
      return fallback ? { ...fallback, _id: `default-blog-${slug}` } : null;
    }
    return serialize<BlogDTO>(post);
  },
  ["blog-by-slug"],
  { revalidate: 60, tags: ["blogs"] }
);

export async function getBlogBySlug(slug: string): Promise<BlogDTO | null> {
  if (!isDatabaseConfigured()) {
    const found = DEFAULT_BLOGS.find((b) => b.slug === slug);
    return found ? { ...found, _id: `default-blog-${slug}` } : null;
  }
  try {
    return await fetchCachedBlogBySlug(slug);
  } catch {
    const fallback = DEFAULT_BLOGS.find((b) => b.slug === slug);
    return fallback ? { ...fallback, _id: `default-blog-${slug}` } : null;
  }
}

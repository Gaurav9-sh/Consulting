"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Edit2, Loader2, Plus, Star, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { formatDate, slugify } from "@/lib/utils";
import type { BlogDTO, PublishStatus } from "@/types";

interface BlogFormState {
  _id?: string;
  title: string;
  slug: string;
  category: string;
  authorName: string;
  authorRole: string;
  tagsText: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverImagePublicId: string;
  featured: boolean;
  status: PublishStatus;
  metaTitle: string;
  metaDescription: string;
}

const EMPTY_FORM: BlogFormState = {
  title: "",
  slug: "",
  category: "Menu Engineering",
  authorName: "Arjun Kulkarni",
  authorRole: "Principal F&B Strategist",
  tagsText: "F&B, Unit Economics, Operations",
  excerpt: "",
  content: "## Executive Summary\n\nWrite your article insights here...",
  coverImage:
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  coverImagePublicId: "",
  featured: false,
  status: "Draft",
  metaTitle: "",
  metaDescription: "",
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<BlogFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<BlogDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/blog?all=true");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load articles");
      setPosts(data.posts || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Load failed.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p: BlogDTO) => {
    setForm({
      _id: p._id,
      title: p.title,
      slug: p.slug,
      category: p.category,
      authorName: p.author.name,
      authorRole: p.author.role,
      tagsText: (p.tags || []).join(", "),
      excerpt: p.excerpt,
      content: p.content,
      coverImage: p.coverImage,
      coverImagePublicId: p.coverImagePublicId || "",
      featured: Boolean(p.featured),
      status: p.status,
      metaTitle: p.seo?.metaTitle || "",
      metaDescription: p.seo?.metaDescription || "",
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      title: form.title,
      slug: form.slug || slugify(form.title),
      category: form.category,
      author: {
        name: form.authorName,
        role: form.authorRole,
      },
      tags: form.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      excerpt: form.excerpt,
      content: form.content,
      coverImage: form.coverImage,
      coverImagePublicId: form.coverImagePublicId,
      featured: form.featured,
      status: form.status,
      seo: {
        metaTitle: form.metaTitle,
        metaDescription: form.metaDescription,
      },
    };

    try {
      const url = form._id ? `/api/blog/${form._id}` : "/api/blog";
      const method = form._id ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      toast.success(form._id ? "Article updated." : "Article created.");
      setModalOpen(false);
      loadPosts();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/blog/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Article deleted.");
      setDeleteTarget(null);
      loadPosts();
    } catch {
      toast.error("Failed to delete article.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#171717]">
            Knowledge Base &amp; Blog
          </h1>
          <p className="mt-1 text-sm text-[#666666]">
            Author, draft, publish, and optimize F&amp;B playbooks and articles.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] hover:bg-[#F5B900]"
        >
          <Plus className="h-4 w-4" />
          <span>New Article</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white">
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#F5B900]" />
          </div>
        ) : posts.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#666666]">
            No articles found. Click New Article to write your first guide.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EAEAEA] bg-[#FAFAF7] text-xs uppercase tracking-wider text-[#666666]">
                <tr>
                  <th className="px-5 py-3.5">Article</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Author</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {posts.map((post) => (
                  <tr key={post._id} className="hover:bg-[#FAFAF7]/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-[#EAEAEA]">
                          <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 font-bold text-[#171717]">
                            <span className="line-clamp-1">{post.title}</span>
                            {post.featured && (
                              <Star className="h-3.5 w-3.5 shrink-0 fill-[#FFC928] text-[#FFC928]" />
                            )}
                          </div>
                          <div className="text-xs text-[#666666]">
                            {post.readingTime} min read •{" "}
                            {formatDate(post.publishedAt || post.createdAt)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-[#171717]">
                      {post.category}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#666666]">
                      {post.author.name}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          post.status === "Published"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-neutral-200 text-neutral-700"
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(post)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#EAEAEA] px-3 py-1.5 text-xs font-bold text-[#171717] hover:border-[#FFC928]"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(post)}
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#EAEAEA] bg-white p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4">
              <h2 className="font-display text-xl font-extrabold text-[#171717]">
                {form._id ? "Edit Article" : "Write New Article"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#666666]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        title: e.target.value,
                        slug: f._id ? f.slug : slugify(e.target.value),
                      }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, slug: slugify(e.target.value) }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.category}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, category: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Author Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.authorName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, authorName: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        status: e.target.value as PublishStatus,
                      }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-[#171717]">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, featured: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#FFC928]"
                />
                <span>Mark as Featured Guide</span>
              </label>

              <ImageUploadField
                label="Cover Image"
                value={form.coverImage}
                publicId={form.coverImagePublicId}
                folder="solis-hospitality/blog"
                required
                onChange={(url, publicId) =>
                  setForm((f) => ({
                    ...f,
                    coverImage: url,
                    coverImagePublicId: publicId || "",
                  }))
                }
              />

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                  Excerpt *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, excerpt: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                  Article Content (Markdown headings ## / ### &amp; bullets supported) *
                </label>
                <textarea
                  rows={10}
                  required
                  value={form.content}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, content: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 font-mono text-xs outline-none focus:border-[#FFC928]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.tagsText}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, tagsText: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[#EAEAEA] pt-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    SEO Meta Title
                  </label>
                  <input
                    type="text"
                    value={form.metaTitle}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, metaTitle: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    SEO Meta Description
                  </label>
                  <input
                    type="text"
                    value={form.metaDescription}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        metaDescription: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-[#EAEAEA] px-4 py-2.5 text-xs font-bold text-[#171717]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#FFC928] px-6 py-2.5 text-xs font-bold text-[#171717] hover:bg-[#F5B900] disabled:opacity-60"
                >
                  {saving ? "Saving..." : form._id ? "Update Article" : "Save Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Article"
        description={`Delete "${deleteTarget?.title}" permanently?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

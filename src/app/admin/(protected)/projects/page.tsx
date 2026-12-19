"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Edit2, Loader2, Plus, Star, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { slugify } from "@/lib/utils";
import type { ProjectDTO, PublishStatus } from "@/types";

interface ProjectFormState {
  _id?: string;
  brandName: string;
  slug: string;
  location: string;
  category: string;
  description: string;
  overview: string;
  logo: string;
  logoPublicId: string;
  coverImage: string;
  coverImagePublicId: string;
  galleryText: string;
  challengesText: string;
  solutionsText: string;
  resultsText: string; // Format: "Metric | Label" per line
  resultsSummary: string;
  featured: boolean;
  status: PublishStatus;
}

const EMPTY_FORM: ProjectFormState = {
  brandName: "",
  slug: "",
  location: "",
  category: "Modern QSR",
  description: "",
  overview: "",
  logo: "",
  logoPublicId: "",
  coverImage:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
  coverImagePublicId: "",
  galleryText: "",
  challengesText: "",
  solutionsText: "",
  resultsText: "25% | Margin Uplift\n90 sec | Ticket Speed",
  resultsSummary: "",
  featured: false,
  status: "Published",
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProjectDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects?all=true&limit=50");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load projects");
      setProjects(data.projects || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Load failed.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p: ProjectDTO) => {
    setForm({
      _id: p._id,
      brandName: p.brandName,
      slug: p.slug,
      location: p.location,
      category: p.category,
      description: p.description,
      overview: p.overview,
      logo: p.logo || "",
      logoPublicId: p.logoPublicId || "",
      coverImage: p.coverImage,
      coverImagePublicId: p.coverImagePublicId || "",
      galleryText: (p.gallery || []).join("\n"),
      challengesText: (p.challenges || []).join("\n"),
      solutionsText: (p.solutions || []).join("\n"),
      resultsText: (p.results || [])
        .map((r) => `${r.metric} | ${r.label}`)
        .join("\n"),
      resultsSummary: p.resultsSummary || "",
      featured: Boolean(p.featured),
      status: p.status,
    });
    setModalOpen(true);
  };

  const splitLines = (t: string) =>
    t
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const results = splitLines(form.resultsText).map((line) => {
      const [metric, ...rest] = line.split("|");
      return {
        metric: (metric || "").trim(),
        label: (rest.join("|") || "Outcome").trim(),
      };
    });

    const payload = {
      brandName: form.brandName,
      slug: form.slug || slugify(form.brandName),
      location: form.location,
      category: form.category,
      description: form.description,
      overview: form.overview,
      logo: form.logo,
      logoPublicId: form.logoPublicId,
      coverImage: form.coverImage,
      coverImagePublicId: form.coverImagePublicId,
      gallery: splitLines(form.galleryText),
      challenges: splitLines(form.challengesText),
      solutions: splitLines(form.solutionsText),
      results,
      resultsSummary: form.resultsSummary,
      featured: form.featured,
      status: form.status,
    };

    try {
      const url = form._id ? `/api/projects/${form._id}` : "/api/projects";
      const method = form._id ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save project");
      toast.success(form._id ? "Project updated." : "Project created.");
      setModalOpen(false);
      loadProjects();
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
      const res = await fetch(`/api/projects/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Project deleted.");
      setDeleteTarget(null);
      loadProjects();
    } catch {
      toast.error("Failed to delete project.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#171717]">
            Projects &amp; Case Studies
          </h1>
          <p className="mt-1 text-sm text-[#666666]">
            Create, publish, feature, and manage client hospitality case studies.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] hover:bg-[#F5B900]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Case Study</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white">
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#F5B900]" />
          </div>
        ) : projects.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#666666]">
            No projects in database yet. Run `npm run seed` or click Add Case Study.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EAEAEA] bg-[#FAFAF7] text-xs uppercase tracking-wider text-[#666666]">
                <tr>
                  <th className="px-5 py-3.5">Brand</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {projects.map((p) => (
                  <tr key={p._id} className="hover:bg-[#FAFAF7]/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-[#EAEAEA]">
                          <Image
                            src={p.coverImage}
                            alt={p.brandName}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 font-bold text-[#171717]">
                            <span>{p.brandName}</span>
                            {p.featured && (
                              <Star className="h-3.5 w-3.5 fill-[#FFC928] text-[#FFC928]" />
                            )}
                          </div>
                          <div className="text-xs text-[#666666]">
                            /projects/{p.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-[#171717]">
                      {p.category}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#666666]">
                      {p.location}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          p.status === "Published"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-neutral-200 text-neutral-700"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#EAEAEA] px-3 py-1.5 text-xs font-bold text-[#171717] hover:border-[#FFC928]"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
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

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#EAEAEA] bg-white p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4">
              <h2 className="font-display text-xl font-extrabold text-[#171717]">
                {form._id ? "Edit Case Study" : "New Case Study"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#666666] hover:bg-[#FAFAF7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.brandName}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        brandName: e.target.value,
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
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, location: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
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
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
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
                <span>Feature on Homepage &amp; About highlights</span>
              </label>

              <ImageUploadField
                label="Cover Image"
                value={form.coverImage}
                publicId={form.coverImagePublicId}
                folder="solis-hospitality/projects"
                required
                onChange={(url, publicId) =>
                  setForm((f) => ({
                    ...f,
                    coverImage: url,
                    coverImagePublicId: publicId || "",
                  }))
                }
              />

              <ImageUploadField
                label="Brand Logo (Optional)"
                value={form.logo}
                publicId={form.logoPublicId}
                folder="solis-hospitality/project-logos"
                onChange={(url, publicId) =>
                  setForm((f) => ({
                    ...f,
                    logo: url,
                    logoPublicId: publicId || "",
                  }))
                }
              />

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                  Project Overview *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.overview}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, overview: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Challenges (1 per line)
                  </label>
                  <textarea
                    rows={4}
                    value={form.challengesText}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, challengesText: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3 py-2 text-xs outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Solutions (1 per line)
                  </label>
                  <textarea
                    rows={4}
                    value={form.solutionsText}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, solutionsText: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3 py-2 text-xs outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Results (Metric | Label)
                  </label>
                  <textarea
                    rows={4}
                    value={form.resultsText}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, resultsText: e.target.value }))
                    }
                    placeholder="25% | Food Cost Drop"
                    className="w-full rounded-lg border border-[#EAEAEA] px-3 py-2 text-xs outline-none focus:border-[#FFC928]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                  Gallery Image URLs (1 URL per line)
                </label>
                <textarea
                  rows={2}
                  value={form.galleryText}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, galleryText: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3 py-2 text-xs outline-none focus:border-[#FFC928]"
                />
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
                  {saving ? "Saving..." : form._id ? "Update Project" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project"
        description={`Delete "${deleteTarget?.brandName}" case study permanently?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

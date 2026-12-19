"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Edit2, Loader2, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { slugify } from "@/lib/utils";
import type { PublishStatus, ServiceCategory, ServiceDTO } from "@/types";

interface ServiceFormState {
  _id?: string;
  title: string;
  slug: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  featuresText: string;
  problemsText: string;
  benefitsText: string;
  coverImage: string;
  coverImagePublicId: string;
  displayOrder: number;
  status: PublishStatus;
  metaTitle: string;
  metaDescription: string;
}

const EMPTY_FORM: ServiceFormState = {
  title: "",
  slug: "",
  category: "Build",
  shortDescription: "",
  fullDescription: "",
  featuresText: "",
  problemsText: "",
  benefitsText: "",
  coverImage:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
  coverImagePublicId: "",
  displayOrder: 0,
  status: "Published",
  metaTitle: "",
  metaDescription: "",
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<"All" | ServiceCategory>(
    "All"
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ServiceFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServiceDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadServices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/services?all=true");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load services");
      setServices(data.services || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Load failed.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const openCreate = () => {
    setForm({ ...EMPTY_FORM, displayOrder: services.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (s: ServiceDTO) => {
    setForm({
      _id: s._id,
      title: s.title,
      slug: s.slug,
      category: s.category,
      shortDescription: s.shortDescription,
      fullDescription: s.fullDescription,
      featuresText: (s.features || []).join("\n"),
      problemsText: (s.problemsSolved || []).join("\n"),
      benefitsText: (s.benefits || []).join("\n"),
      coverImage: s.coverImage,
      coverImagePublicId: s.coverImagePublicId || "",
      displayOrder: s.displayOrder || 0,
      status: s.status,
      metaTitle: s.seo?.metaTitle || "",
      metaDescription: s.seo?.metaDescription || "",
    });
    setModalOpen(true);
  };

  const splitLines = (text: string) =>
    text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      title: form.title,
      slug: form.slug || slugify(form.title),
      category: form.category,
      shortDescription: form.shortDescription,
      fullDescription: form.fullDescription,
      features: splitLines(form.featuresText),
      problemsSolved: splitLines(form.problemsText),
      benefits: splitLines(form.benefitsText),
      coverImage: form.coverImage,
      coverImagePublicId: form.coverImagePublicId,
      displayOrder: Number(form.displayOrder) || 0,
      status: form.status,
      seo: {
        metaTitle: form.metaTitle,
        metaDescription: form.metaDescription,
      },
    };

    try {
      const url = form._id ? `/api/services/${form._id}` : "/api/services";
      const method = form._id ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save service");

      toast.success(form._id ? "Service updated." : "Service created.");
      setModalOpen(false);
      loadServices();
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
      const res = await fetch(`/api/services/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Service deleted.");
      setDeleteTarget(null);
      loadServices();
    } catch {
      toast.error("Failed to delete service.");
    } finally {
      setDeleting(false);
    }
  };

  const visible =
    categoryFilter === "All"
      ? services
      : services.filter((s) => s.category === categoryFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#171717]">
            Services Management
          </h1>
          <p className="mt-1 text-sm text-[#666666]">
            Manage Build, Scale, and Sustain consulting offerings shown on the
            public website.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] hover:bg-[#F5B900]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Service</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {(["All", "Build", "Scale", "Sustain"] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
              categoryFilter === cat
                ? "bg-[#FFC928] text-[#171717]"
                : "border border-[#EAEAEA] bg-white text-[#666666] hover:text-[#171717]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white">
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#F5B900]" />
          </div>
        ) : visible.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#666666]">
            No services found in MongoDB. Run `npm run seed` or add one above.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EAEAEA] bg-[#FAFAF7] text-xs uppercase tracking-wider text-[#666666]">
                <tr>
                  <th className="px-5 py-3.5">Service</th>
                  <th className="px-5 py-3.5">Pillar</th>
                  <th className="px-5 py-3.5">Order</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {visible.map((service) => (
                  <tr key={service._id} className="hover:bg-[#FAFAF7]/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-[#EAEAEA]">
                          <Image
                            src={service.coverImage}
                            alt={service.title}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div>
                          <div className="font-bold text-[#171717]">
                            {service.title}
                          </div>
                          <div className="text-xs text-[#666666]">
                            /services/{service.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-md bg-[#FFF7D9] px-2.5 py-1 text-xs font-bold text-[#171717]">
                        {service.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-[#666666]">
                      {service.displayOrder}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          service.status === "Published"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-neutral-200 text-neutral-700"
                        }`}
                      >
                        {service.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(service)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#EAEAEA] px-3 py-1.5 text-xs font-bold text-[#171717] hover:border-[#FFC928]"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(service)}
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

      {/* Create/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#EAEAEA] bg-white p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4">
              <h2 className="font-display text-xl font-extrabold text-[#171717]">
                {form._id ? "Edit Service" : "Create New Service"}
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
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        category: e.target.value as ServiceCategory,
                      }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  >
                    <option value="Build">Build</option>
                    <option value="Scale">Scale</option>
                    <option value="Sustain">Sustain</option>
                  </select>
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
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.displayOrder}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        displayOrder: Number(e.target.value),
                      }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Cover Image"
                value={form.coverImage}
                publicId={form.coverImagePublicId}
                folder="solis-hospitality/services"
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
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, shortDescription: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                  Full Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.fullDescription}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, fullDescription: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Key Features (1 per line)
                  </label>
                  <textarea
                    rows={4}
                    value={form.featuresText}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, featuresText: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3 py-2 text-xs outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Problems Solved (1 per line)
                  </label>
                  <textarea
                    rows={4}
                    value={form.problemsText}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, problemsText: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3 py-2 text-xs outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Benefits (1 per line)
                  </label>
                  <textarea
                    rows={4}
                    value={form.benefitsText}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, benefitsText: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3 py-2 text-xs outline-none focus:border-[#FFC928]"
                  />
                </div>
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
                  {saving ? "Saving..." : form._id ? "Update Service" : "Create Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Service"
        description={`Delete "${deleteTarget?.title}" permanently?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

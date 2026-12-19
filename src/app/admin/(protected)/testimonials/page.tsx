"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Edit2, Loader2, Plus, Star, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { PublishStatus, TestimonialDTO } from "@/types";

interface TestimonialFormState {
  _id?: string;
  clientName: string;
  designation: string;
  companyName: string;
  location: string;
  profileImage: string;
  profileImagePublicId: string;
  testimonial: string;
  rating: number;
  status: PublishStatus;
  displayOrder: number;
}

const EMPTY_FORM: TestimonialFormState = {
  clientName: "",
  designation: "Founder",
  companyName: "",
  location: "",
  profileImage: "",
  profileImagePublicId: "",
  testimonial: "",
  rating: 5,
  status: "Published",
  displayOrder: 0,
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<TestimonialDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<TestimonialFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TestimonialDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/testimonials?all=true");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load testimonials");
      setItems(data.testimonials || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Load failed.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  const openCreate = () => {
    setForm({ ...EMPTY_FORM, displayOrder: items.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (t: TestimonialDTO) => {
    setForm({
      _id: t._id,
      clientName: t.clientName,
      designation: t.designation,
      companyName: t.companyName,
      location: t.location,
      profileImage: t.profileImage || "",
      profileImagePublicId: t.profileImagePublicId || "",
      testimonial: t.testimonial,
      rating: t.rating || 5,
      status: t.status,
      displayOrder: t.displayOrder || 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = form._id
        ? `/api/testimonials/${form._id}`
        : "/api/testimonials";
      const method = form._id ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          rating: Number(form.rating),
          displayOrder: Number(form.displayOrder) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      toast.success(form._id ? "Testimonial updated." : "Testimonial added.");
      setModalOpen(false);
      loadTestimonials();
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
      const res = await fetch(`/api/testimonials/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Testimonial deleted.");
      setDeleteTarget(null);
      loadTestimonials();
    } catch {
      toast.error("Failed to delete testimonial.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#171717]">
            Testimonials Management
          </h1>
          <p className="mt-1 text-sm text-[#666666]">
            Curate client quotes, profile portraits, and ratings for the homepage
            carousel.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] hover:bg-[#F5B900]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-[#F5B900]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((t) => (
            <div
              key={t._id}
              className="flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#FFC928] bg-[#FFF7D9]">
                      {t.profileImage ? (
                        <Image
                          src={t.profileImage}
                          alt={t.clientName}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      ) : (
                        <span className="font-display text-sm font-bold text-[#171717]">
                          {t.clientName.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-[#171717]">
                        {t.clientName}
                      </div>
                      <div className="text-xs text-[#666666]">
                        {t.designation}, {t.companyName} • {t.location}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      t.status === "Published"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-neutral-200 text-neutral-700"
                    }`}
                  >
                    {t.status}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-1">
                  {Array.from({ length: t.rating || 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-[#FFC928] text-[#FFC928]"
                    />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#444444]">
                  &ldquo;{t.testimonial}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex justify-end gap-2 border-t border-[#EAEAEA] pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(t)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#EAEAEA] px-3 py-1.5 text-xs font-bold text-[#171717] hover:border-[#FFC928]"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(t)}
                  className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <h2 className="font-display text-lg font-extrabold text-[#171717]">
                {form._id ? "Edit Testimonial" : "New Testimonial"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#666666]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.clientName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, clientName: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Designation *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.designation}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, designation: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Brand / Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.companyName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, companyName: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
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
              </div>

              <ImageUploadField
                label="Profile Picture"
                value={form.profileImage}
                publicId={form.profileImagePublicId}
                folder="solis-hospitality/testimonials"
                onChange={(url, publicId) =>
                  setForm((f) => ({
                    ...f,
                    profileImage: url,
                    profileImagePublicId: publicId || "",
                  }))
                }
              />

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                  Testimonial Quote *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.testimonial}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, testimonial: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Rating (1-5)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={form.rating}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, rating: Number(e.target.value) }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Order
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
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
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
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-[#EAEAEA] px-4 py-2 text-xs font-bold text-[#171717]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#FFC928] px-5 py-2 text-xs font-bold text-[#171717] hover:bg-[#F5B900]"
                >
                  {saving ? "Saving..." : "Save Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Testimonial"
        description={`Delete testimonial from "${deleteTarget?.clientName}"?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

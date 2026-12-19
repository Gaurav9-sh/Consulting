"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Edit2, Loader2, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { ClientDTO, ClientStatus } from "@/types";

interface ClientFormState {
  _id?: string;
  name: string;
  logo: string;
  logoPublicId: string;
  website: string;
  category: string;
  displayOrder: number;
  status: ClientStatus;
}

const EMPTY_FORM: ClientFormState = {
  name: "",
  logo: "",
  logoPublicId: "",
  website: "",
  category: "QSR & Cafe",
  displayOrder: 0,
  status: "Active",
};

export default function AdminClientsPage() {
  const [clients, setClients] = useState<ClientDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ClientFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ClientDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadClients = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/clients?all=true");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load clients");
      setClients(data.clients || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Load failed.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadClients();
  }, [loadClients]);

  const openCreate = () => {
    setForm({ ...EMPTY_FORM, displayOrder: clients.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (c: ClientDTO) => {
    setForm({
      _id: c._id,
      name: c.name,
      logo: c.logo,
      logoPublicId: c.logoPublicId || "",
      website: c.website || "",
      category: c.category || "QSR & Cafe",
      displayOrder: c.displayOrder || 0,
      status: c.status,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = form._id ? `/api/clients/${form._id}` : "/api/clients";
      const method = form._id ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          logo: form.logo || form.name,
          logoPublicId: form.logoPublicId,
          website: form.website,
          category: form.category,
          displayOrder: Number(form.displayOrder) || 0,
          status: form.status,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      toast.success(form._id ? "Client updated." : "Client added.");
      setModalOpen(false);
      loadClients();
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
      const res = await fetch(`/api/clients/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Client removed.");
      setDeleteTarget(null);
      loadClients();
    } catch {
      toast.error("Failed to remove client.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#171717]">
            Client Logos &amp; Marquee
          </h1>
          <p className="mt-1 text-sm text-[#666666]">
            Manage brand logos displayed in the homepage marquee and partner roster.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] hover:bg-[#F5B900]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Client</span>
        </button>
      </div>

      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-[#F5B900]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((c) => (
            <div
              key={c._id}
              className="flex items-center justify-between rounded-2xl border border-[#EAEAEA] bg-white p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="relative flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#FAFAF7]">
                  {c.logo && c.logo.startsWith("http") ? (
                    <Image
                      src={c.logo}
                      alt={c.name}
                      fill
                      className="object-contain p-1"
                      sizes="64px"
                    />
                  ) : (
                    <span className="font-display text-sm font-extrabold text-[#171717]">
                      {c.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-bold text-[#171717]">{c.name}</div>
                  <div className="text-xs text-[#666666]">
                    {c.category} • #{c.displayOrder}
                  </div>
                  <span
                    className={`mt-1 inline-block rounded px-2 py-0.5 text-[10px] font-bold ${
                      c.status === "Active"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-neutral-200 text-neutral-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(c)}
                  className="rounded-lg border border-[#EAEAEA] p-2 text-[#171717] hover:border-[#FFC928]"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(c)}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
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
          <div className="w-full max-w-lg rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <h2 className="font-display text-lg font-extrabold text-[#171717]">
                {form._id ? "Edit Client" : "Add Client"}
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
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                  Client / Brand Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>

              <ImageUploadField
                label="Logo Image"
                value={form.logo}
                publicId={form.logoPublicId}
                folder="solis-hospitality/clients"
                onChange={(url, publicId) =>
                  setForm((f) => ({
                    ...f,
                    logo: url,
                    logoPublicId: publicId || "",
                  }))
                }
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Category
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, category: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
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
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
                    Website (Optional)
                  </label>
                  <input
                    type="url"
                    value={form.website}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, website: e.target.value }))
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
                        status: e.target.value as ClientStatus,
                      }))
                    }
                    className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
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
                  {saving ? "Saving..." : "Save Client"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Client"
        description={`Remove "${deleteTarget?.name}" from the client marquee?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

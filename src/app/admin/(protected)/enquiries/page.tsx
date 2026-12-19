"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Download,
  Eye,
  Loader2,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { formatDate } from "@/lib/utils";
import type { EnquiryDTO, EnquiryStatus } from "@/types";

const STATUSES: ("All" | EnquiryStatus)[] = [
  "All",
  "New",
  "Contacted",
  "In Progress",
  "Converted",
  "Rejected",
];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  New: "bg-[#FFC928] text-[#171717]",
  Contacted: "bg-blue-100 text-blue-800",
  "In Progress": "bg-amber-100 text-amber-800",
  Converted: "bg-emerald-100 text-emerald-800",
  Rejected: "bg-neutral-200 text-neutral-700",
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | EnquiryStatus>("All");
  const [selected, setSelected] = useState<EnquiryDTO | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState<EnquiryStatus>("New");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<EnquiryDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (statusFilter !== "All") params.set("status", statusFilter);
      const res = await fetch(`/api/enquiries?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load enquiries");
      setEnquiries(data.enquiries || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load enquiries.");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(loadEnquiries, 200);
    return () => clearTimeout(timer);
  }, [loadEnquiries]);

  const openDetail = (item: EnquiryDTO) => {
    setSelected(item);
    setNotesDraft(item.adminNotes || "");
    setStatusDraft(item.status);
  };

  const handleSaveUpdate = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/enquiries/${selected._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: statusDraft, adminNotes: notesDraft }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update enquiry");

      toast.success("Enquiry updated.");
      setSelected(data.enquiry);
      loadEnquiries();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/enquiries/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Enquiry deleted.");
      if (selected?._id === deleteTarget._id) setSelected(null);
      setDeleteTarget(null);
      loadEnquiries();
    } catch {
      toast.error("Failed to delete enquiry.");
    } finally {
      setDeleting(false);
    }
  };

  const handleExportCsv = () => {
    const params = new URLSearchParams({ format: "csv" });
    if (search.trim()) params.set("search", search.trim());
    if (statusFilter !== "All") params.set("status", statusFilter);
    window.location.href = `/api/enquiries?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#171717]">
            Enquiry &amp; Lead Management
          </h1>
          <p className="mt-1 text-sm text-[#666666]">
            Search, qualify, annotate, and export incoming consultation leads.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 rounded-lg border border-[#171717] bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] transition hover:bg-[#171717] hover:text-white"
        >
          <Download className="h-4 w-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#EAEAEA] bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                statusFilter === st
                  ? "bg-[#FFC928] text-[#171717]"
                  : "bg-[#FAFAF7] text-[#666666] hover:text-[#171717]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, mobile..."
            className="w-full rounded-lg border border-[#EAEAEA] bg-[#FAFAF7] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#FFC928] focus:bg-white"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white">
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#F5B900]" />
          </div>
        ) : enquiries.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#666666]">
            No enquiries match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EAEAEA] bg-[#FAFAF7] text-xs uppercase tracking-wider text-[#666666]">
                <tr>
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-5 py-3.5">City &amp; Format</th>
                  <th className="px-5 py-3.5">Budget</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {enquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-[#FAFAF7]/70">
                    <td className="px-5 py-4">
                      <div className="font-bold text-[#171717]">
                        {item.fullName}
                      </div>
                      <div className="text-xs text-[#666666]">
                        {item.email} • {item.mobile}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-[#171717]">
                        {item.city || "—"}
                      </div>
                      <div className="text-xs text-[#666666]">
                        {item.businessType || "Not specified"}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-[#171717]">
                      {item.projectBudget || "—"}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold ${
                          STATUS_BADGE[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#666666]">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openDetail(item)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#EAEAEA] px-3 py-1.5 text-xs font-bold text-[#171717] hover:border-[#FFC928] hover:bg-[#FFF7D9]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Inspect</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label="Delete enquiry"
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

      {/* Inspection Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAEAEA] bg-white p-6 sm:p-8 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#EAEAEA] pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F5B900]">
                  Lead Details • {selected.source || "website"}
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#171717]">
                  {selected.fullName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-[#666666] hover:bg-[#FAFAF7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <span className="text-xs font-bold uppercase text-[#666666]">
                  Mobile
                </span>
                <p className="font-semibold text-[#171717]">{selected.mobile}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-[#666666]">
                  Email
                </span>
                <p className="font-semibold text-[#171717]">{selected.email}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-[#666666]">
                  City / Location
                </span>
                <p className="font-semibold text-[#171717]">
                  {selected.city || "—"}
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-[#666666]">
                  Business Type
                </span>
                <p className="font-semibold text-[#171717]">
                  {selected.businessType || "—"}
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-[#666666]">
                  Project Budget
                </span>
                <p className="font-semibold text-[#171717]">
                  {selected.projectBudget || "—"}
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-[#666666]">
                  Submitted Date
                </span>
                <p className="font-semibold text-[#171717]">
                  {formatDate(selected.createdAt)}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#EAEAEA] bg-[#FAFAF7] p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#666666]">
                Business Concept &amp; Goals
              </span>
              <p className="mt-2 text-sm leading-relaxed text-[#171717]">
                {selected.message || "No additional concept description provided."}
              </p>
            </div>

            <div className="mt-6 space-y-4 border-t border-[#EAEAEA] pt-5">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717]">
                  Lead Status
                </label>
                <select
                  value={statusDraft}
                  onChange={(e) =>
                    setStatusDraft(e.target.value as EnquiryStatus)
                  }
                  className="w-full rounded-lg border border-[#EAEAEA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                >
                  {STATUSES.filter((s) => s !== "All").map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717]">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Call notes, next follow-up date, proposal sent..."
                  className="w-full rounded-lg border border-[#EAEAEA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-lg border border-[#EAEAEA] px-4 py-2.5 text-xs font-bold text-[#171717]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleSaveUpdate}
                  disabled={saving}
                  className="rounded-lg bg-[#FFC928] px-5 py-2.5 text-xs font-bold text-[#171717] hover:bg-[#F5B900] disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Enquiry"
        description={`Are you sure you want to permanently remove the enquiry from ${deleteTarget?.fullName}?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

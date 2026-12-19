"use client";

import { useEffect, useState } from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-data";
import type { SiteSettingsDTO } from "@/types";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettingsDTO>(
    DEFAULT_SITE_SETTINGS
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then(async (res) => {
        const data = await res.json();
        if (res.ok && data.settings) {
          setSettings(data.settings);
        }
      })
      .catch(() => {
        toast.error("Could not load settings from database.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save settings");
      setSettings(data.settings);
      toast.success("Site settings saved and live!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#F5B900]" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-5xl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#171717]">
            Site Settings &amp; Homepage Content
          </h1>
          <p className="mt-1 text-sm text-[#666666]">
            Edit company branding, contact info, hero copy, animated statistics,
            social links, and SEO defaults.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#171717] hover:bg-[#F5B900] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save All Settings"}</span>
        </button>
      </div>

      {/* Company Details */}
      <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 space-y-4">
        <h2 className="font-display text-lg font-extrabold text-[#171717]">
          Company &amp; Contact Information
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              Company Name *
            </label>
            <input
              type="text"
              required
              value={settings.companyName}
              onChange={(e) =>
                setSettings((s) => ({ ...s, companyName: e.target.value }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              Client Count Highlight (e.g. 550+ Brands)
            </label>
            <input
              type="text"
              required
              value={settings.clientCountLabel}
              onChange={(e) =>
                setSettings((s) => ({ ...s, clientCountLabel: e.target.value }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
        </div>

        <ImageUploadField
          label="Company Logo"
          value={settings.logo}
          publicId={settings.logoPublicId}
          folder="solis-hospitality/branding"
          onChange={(url, publicId) =>
            setSettings((s) => ({ ...s, logo: url, logoPublicId: publicId }))
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              Phone Number *
            </label>
            <input
              type="text"
              required
              value={settings.phone}
              onChange={(e) =>
                setSettings((s) => ({ ...s, phone: e.target.value }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={settings.email}
              onChange={(e) =>
                setSettings((s) => ({ ...s, email: e.target.value }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
            Office Address *
          </label>
          <input
            type="text"
            required
            value={settings.address}
            onChange={(e) =>
              setSettings((s) => ({ ...s, address: e.target.value }))
            }
            className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
          />
        </div>
      </div>

      {/* Hero Section */}
      <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 space-y-4">
        <h2 className="font-display text-lg font-extrabold text-[#171717]">
          Homepage Hero Content
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              Hero Headline
            </label>
            <input
              type="text"
              required
              value={settings.heroContent.headline}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  heroContent: { ...s.heroContent, headline: e.target.value },
                }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              Yellow Highlighted Text
            </label>
            <input
              type="text"
              required
              value={settings.heroContent.highlightedText}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  heroContent: {
                    ...s.heroContent,
                    highlightedText: e.target.value,
                  },
                }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
            Hero Subheadline
          </label>
          <textarea
            rows={2}
            required
            value={settings.heroContent.subheadline}
            onChange={(e) =>
              setSettings((s) => ({
                ...s,
                heroContent: { ...s.heroContent, subheadline: e.target.value },
              }))
            }
            className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFC928]"
          />
        </div>

        <ImageUploadField
          label="Hero Feature Visual"
          value={settings.heroContent.heroImage}
          folder="solis-hospitality/hero"
          required
          onChange={(url) =>
            setSettings((s) => ({
              ...s,
              heroContent: { ...s.heroContent, heroImage: url },
            }))
          }
        />
      </div>

      {/* Statistics */}
      <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#171717]">
              Animated Statistics Section
            </h2>
            <p className="text-xs text-[#666666]">
              Configure numeric counters displayed across the homepage and About
              page.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setSettings((s) => ({
                ...s,
                statistics: [
                  ...s.statistics,
                  { label: "New Metric", value: 100, suffix: "+" },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAEAEA] px-3 py-2 text-xs font-bold text-[#171717] hover:border-[#FFC928]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Metric</span>
          </button>
        </div>

        <div className="space-y-3">
          {settings.statistics.map((stat, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAF7] p-4 sm:grid-cols-12 sm:items-end"
            >
              <div className="sm:col-span-6">
                <label className="mb-1 block text-[11px] font-bold uppercase text-[#666666]">
                  Label
                </label>
                <input
                  type="text"
                  required
                  value={stat.label}
                  onChange={(e) => {
                    const updated = [...settings.statistics];
                    updated[index] = { ...stat, label: e.target.value };
                    setSettings((s) => ({ ...s, statistics: updated }));
                  }}
                  className="w-full rounded-lg border border-[#EAEAEA] bg-white px-3 py-2 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="mb-1 block text-[11px] font-bold uppercase text-[#666666]">
                  Value
                </label>
                <input
                  type="number"
                  required
                  value={stat.value}
                  onChange={(e) => {
                    const updated = [...settings.statistics];
                    updated[index] = {
                      ...stat,
                      value: Number(e.target.value),
                    };
                    setSettings((s) => ({ ...s, statistics: updated }));
                  }}
                  className="w-full rounded-lg border border-[#EAEAEA] bg-white px-3 py-2 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] font-bold uppercase text-[#666666]">
                  Suffix
                </label>
                <input
                  type="text"
                  value={stat.suffix}
                  onChange={(e) => {
                    const updated = [...settings.statistics];
                    updated[index] = { ...stat, suffix: e.target.value };
                    setSettings((s) => ({ ...s, statistics: updated }));
                  }}
                  className="w-full rounded-lg border border-[#EAEAEA] bg-white px-3 py-2 text-sm outline-none focus:border-[#FFC928]"
                />
              </div>
              <div className="sm:col-span-1">
                {settings.statistics.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSettings((s) => ({
                        ...s,
                        statistics: s.statistics.filter((_, i) => i !== index),
                      }));
                    }}
                    className="flex h-9 w-full items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social Links & Footer */}
      <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 space-y-4">
        <h2 className="font-display text-lg font-extrabold text-[#171717]">
          Social Links, Footer &amp; SEO Defaults
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={settings.socialLinks.linkedin || ""}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  socialLinks: { ...s.socialLinks, linkedin: e.target.value },
                }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              Instagram URL
            </label>
            <input
              type="url"
              value={settings.socialLinks.instagram || ""}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  socialLinks: { ...s.socialLinks, instagram: e.target.value },
                }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              YouTube URL
            </label>
            <input
              type="url"
              value={settings.socialLinks.youtube || ""}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  socialLinks: { ...s.socialLinks, youtube: e.target.value },
                }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
            Footer Description
          </label>
          <textarea
            rows={2}
            value={settings.footerContent.description}
            onChange={(e) =>
              setSettings((s) => ({
                ...s,
                footerContent: {
                  ...s.footerContent,
                  description: e.target.value,
                },
              }))
            }
            className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              Default SEO Title
            </label>
            <input
              type="text"
              value={settings.seoDefaults.metaTitle}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  seoDefaults: { ...s.seoDefaults, metaTitle: e.target.value },
                }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-[#171717]">
              Default SEO Description
            </label>
            <input
              type="text"
              value={settings.seoDefaults.metaDescription}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  seoDefaults: {
                    ...s.seoDefaults,
                    metaDescription: e.target.value,
                  },
                }))
              }
              className="w-full rounded-lg border border-[#EAEAEA] px-3.5 py-2 text-sm outline-none focus:border-[#FFC928]"
            />
          </div>
        </div>
      </div>
    </form>
  );
}

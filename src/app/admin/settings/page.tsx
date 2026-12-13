"use client";

import { useEffect, useState } from "react";
import { Save, ShieldCheck, Globe, Webhook, CheckCircle2, Loader2 } from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

export default function EnterpriseSettings() {
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [settings, setSettings] = useState({
    platformName: "ExamBoost",
    supportEmail: "support@examboost.in",
    billingEmail: "billing@examboost.com",
    helpline: "+91 89299 89312",
    maintenanceMode: false,
    allowNewSignups: true,
    requireEmailVerification: true,
    singleDeviceSessionGuard: true,
    razorpayLiveMode: true,
    autoEmailReceipts: true,
  });

  useEffect(() => {
    adminFetch("/api/admin/cms?section=settings")
      .then((res) => {
        if (res.data) setSettings((prev) => ({ ...prev, ...res.data }));
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSavedNotice(false);
    try {
      const res = await adminFetch("/api/admin/cms", {
        method: "POST",
        body: JSON.stringify({ section: "settings", data: settings }),
      });
      if (res.data) setSettings((prev) => ({ ...prev, ...res.data }));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } catch (err: any) {
      alert(err.message || "Failed to save settings.");
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">System Settings</h1>
          <p className="text-sm text-slate-500 font-medium">
            Persisted platform identity, security guards, and payment preferences.
          </p>
        </div>
        <button
          type="submit"
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm bg-primary hover:bg-primary/90 text-white shadow-md disabled:opacity-60"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : savedNotice ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {isSaving ? "Saving..." : savedNotice ? "Saved to Cloud" : "Save Settings"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" /> Platform Identity &amp; Support
          </h2>
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Platform Name</label>
            <input
              value={settings.platformName}
              onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Support Email</label>
            <input
              value={settings.supportEmail}
              onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Billing Email</label>
            <input
              value={settings.billingEmail}
              onChange={(e) => setSettings({ ...settings, billingEmail: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Helpline Phone</label>
            <input
              value={settings.helpline}
              onChange={(e) => setSettings({ ...settings, helpline: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" /> Security &amp; Checkout Controls
          </h2>
          {[
            { key: "allowNewSignups", label: "Allow New Student Signups" },
            { key: "requireEmailVerification", label: "Require Email Confirmation on Signup" },
            { key: "singleDeviceSessionGuard", label: "Restrict Concurrent Multi-Device Logins" },
            { key: "razorpayLiveMode", label: "Razorpay Checkout Enabled" },
            { key: "autoEmailReceipts", label: "Auto-Email Purchase Receipts" },
            { key: "maintenanceMode", label: "Maintenance Mode Banner" },
          ].map((toggle) => (
            <label
              key={toggle.key}
              className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 cursor-pointer"
            >
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                <Webhook className="w-4 h-4 text-slate-400" />
                {toggle.label}
              </span>
              <input
                type="checkbox"
                checked={Boolean((settings as any)[toggle.key])}
                onChange={(e) => setSettings({ ...settings, [toggle.key]: e.target.checked })}
                className="w-5 h-5 rounded accent-primary"
              />
            </label>
          ))}
        </div>
      </div>
    </form>
  );
}

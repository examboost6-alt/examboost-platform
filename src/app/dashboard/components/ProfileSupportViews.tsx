"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ChevronDown,
  HeadphonesIcon,
  KeyRound,
  Mail,
  Receipt,
  Save,
  ShieldCheck,
  Trash2,
  User,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabaseClient";
import type {
  EntitledPackage,
  SupportTicketRecord,
} from "@/lib/studentEntitlements";
import { type StudentProfileData, formatShortDate } from "../types";

interface ProfileViewProps {
  profile: StudentProfileData;
  packages: EntitledPackage[];
  authToken: string;
  onRefreshWorkspace: () => Promise<void>;
  onNavigateSupport: () => void;
}

export function ProfileView({
  profile,
  packages,
  authToken,
  onRefreshWorkspace,
  onNavigateSupport,
}: ProfileViewProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [stateVal, setStateVal] = useState(profile.state);
  const [prepMode, setPrepMode] = useState(profile.preparationMode);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<string | null>(null);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwMsg, setPwMsg] = useState<string | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      const res = await fetch("/api/student/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          fullName,
          phone,
          state: stateVal,
          preparationMode: prepMode,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setProfileMsg(json.error || "Unable to update profile.");
      } else {
        setProfileMsg("Profile information updated.");
        await onRefreshWorkspace();
      }
    } catch {
      setProfileMsg("Network error while saving profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const formData = new FormData();
      formData.append("photoFile", file);
      formData.append("updatePayload", JSON.stringify({ id: profile.id }));
      const res = await fetch("/api/student/update-photo", {
        method: "POST",
        headers: { Authorization: `Bearer ${authToken}` },
        body: formData,
      });
      if (res.ok) {
        await onRefreshWorkspace();
        setProfileMsg("Profile photo updated.");
      }
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg(null);
    if (newPassword.length < 6) {
      setPwMsg("Password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwMsg("Passwords do not match.");
      return;
    }
    const sb = getSupabaseClient();
    if (!sb) return;
    const { error } = await sb.auth.updateUser({ password: newPassword });
    if (error) {
      setPwMsg(error.message);
    } else {
      setNewPassword("");
      setConfirmPassword("");
      setPwMsg("Password updated successfully.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block rounded-full bg-[#EAF4FF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#102C63]">
          Account &amp; Orders
        </span>
        <h2 className="mt-2 text-2xl font-black text-[#102C63] dark:text-white">
          My Profile &amp; Settings
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Avatar Card + Personal Info */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs">
            <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-5">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-[#102C63] text-white flex items-center justify-center text-xl font-black">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  profile.fullName.charAt(0).toUpperCase()
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-lg font-black text-[#102C63] dark:text-white">
                  {profile.fullName}
                </h3>
                <p className="truncate text-xs text-slate-500">{profile.email}</p>
                <p className="mt-1 text-[11px] font-semibold text-[#087C72]">
                  Member since {formatShortDate(profile.createdAt)} · Exam:{" "}
                  {profile.targetExam || "Not specified"}
                </p>
              </div>
              <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#102C63] hover:bg-slate-50">
                <Camera className="h-3.5 w-3.5" />
                {uploadingPhoto ? "Uploading..." : "Change Photo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
              </label>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-xs font-bold text-[#102C63] outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profile.email}
                  disabled
                  className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-xs font-bold text-slate-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-xs font-bold text-[#102C63] outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  State / Region
                </label>
                <input
                  type="text"
                  value={stateVal}
                  onChange={(e) => setStateVal(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-xs font-bold text-[#102C63] outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
                {profileMsg ? (
                  <span className="text-xs font-bold text-[#087C72]">{profileMsg}</span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B16] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#EA5A08] disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  {savingProfile ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>

          {/* Password Management */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs">
            <div className="flex items-center gap-2 text-sm font-black text-[#102C63]">
              <KeyRound className="h-4 w-4 text-[#FF6B16]" />
              Password Management
            </div>
            <form onSubmit={handleChangePassword} className="mt-4 grid gap-3 sm:grid-cols-2">
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password (min 6 chars)"
                className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-xs font-semibold text-[#102C63] outline-none"
              />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-xs font-semibold text-[#102C63] outline-none"
              />
              <div className="sm:col-span-2 flex items-center justify-between">
                <span className="text-xs font-bold text-[#087C72]">{pwMsg}</span>
                <button
                  type="submit"
                  className="rounded-xl bg-[#102C63] px-4 py-2 text-xs font-bold text-white hover:bg-[#193F87]"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right: My Orders & Payment History + Account Settings */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-black text-[#102C63]">
                <Receipt className="h-4 w-4 text-[#087C72]" />
                My Orders &amp; Payment History
              </h3>
              <span className="text-xs font-bold text-slate-400">
                {packages.length} order{packages.length === 1 ? "" : "s"}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {packages.length === 0 ? (
                <p className="rounded-xl bg-[#F6F8FC] p-4 text-xs text-slate-500">
                  No verified payment orders recorded on this account yet.
                </p>
              ) : (
                packages.map((pkg) => (
                  <div
                    key={pkg.purchaseId}
                    className="rounded-xl border border-slate-200 bg-[#F6F8FC] p-3.5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-extrabold text-[#102C63]">{pkg.title}</p>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        Paid
                      </span>
                    </div>
                    <div className="mt-2 flex justify-between text-[11px] text-slate-500">
                      <span>Order: {pkg.orderId}</span>
                      <span>{formatShortDate(pkg.purchaseDate)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-3">
            <h3 className="text-sm font-black text-[#102C63]">Need Help?</h3>
            <p className="text-xs text-slate-500">
              Having billing, test access, or account login issues? Submit a ticket in Help
              &amp; Support.
            </p>
            <button
              type="button"
              onClick={onNavigateSupport}
              className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] py-2.5 text-xs font-bold text-[#102C63] hover:bg-[#EAF4FF]"
            >
              Open Help &amp; Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SupportViewProps {
  tickets: SupportTicketRecord[];
  authToken: string;
  onRefreshWorkspace: () => Promise<void>;
}

const SUPPORT_FAQS = [
  {
    q: "How do I start or resume a test series after purchase?",
    a: "Go to Mock Tests or My Test Series in the sidebar. Any active package unlocks automatically once payment verification completes. Unfinished tests auto-save and show a Resume button.",
  },
  {
    q: "What should I do if my Razorpay payment succeeded but my package isn't listed?",
    a: "Refresh your dashboard or check Notifications. If your amount was deducted without unlocking access within 24 hours, raise a Payment Issue ticket below or email billing@examboost.com with your Payment ID.",
  },
  {
    q: "Why don't I see other exams like NEET or UPSC in my sidebar?",
    a: "ExamBoost unlocks only the examinations and capabilities included in your enrolled test series so your workspace remains distraction-free.",
  },
  {
    q: "What is the refund policy?",
    a: "Under ExamBoost’s Refund Policy (/refund), digital test series are non-refundable once accessed or started. Verified duplicate payments or unresolved provisioning errors submitted within 48 hours are handled via billing@examboost.com.",
  },
];

export function SupportView({
  tickets,
  authToken,
  onRefreshWorkspace,
}: SupportViewProps) {
  const [category, setCategory] =
    useState<SupportTicketRecord["category"]>("Payment Issue");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/student/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          action: "create_ticket",
          category,
          subject,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setStatusMsg(json.error || "Unable to submit support ticket.");
      } else {
        setSubject("");
        setMessage("");
        setStatusMsg(`Ticket ${json.ticket?.id || ""} submitted.`);
        await onRefreshWorkspace();
      }
    } catch {
      setStatusMsg("Network error submitting support request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block rounded-full bg-[#EAF4FF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#102C63]">
          Help &amp; Support
        </span>
        <h2 className="mt-2 text-2xl font-black text-[#102C63] dark:text-white">
          Student Assistance Desk
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Submit Ticket Form */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs lg:col-span-6">
          <h3 className="flex items-center gap-2 text-base font-black text-[#102C63]">
            <HeadphonesIcon className="h-4 w-4 text-[#FF6B16]" />
            Contact Support / Report an Issue
          </h3>

          <form onSubmit={handleSubmitTicket} className="mt-4 space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Issue Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-xs font-bold text-[#102C63]"
              >
                <option value="Payment Issue">Report Payment Issue</option>
                <option value="Test Issue">Report Test Issue</option>
                <option value="Account Access Issue">Account Access Issue</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Subject
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Briefly describe the issue"
                className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-xs font-semibold text-[#102C63] outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Details (include Payment ID / Test name if applicable)
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Provide transaction ID, question number, or browser details..."
                className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-xs font-medium text-[#102C63] outline-none"
              />
            </div>

            {statusMsg && (
              <p className="text-xs font-bold text-[#087C72]">{statusMsg}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#FF6B16] py-3 text-xs font-bold text-white hover:bg-[#EA5A08] disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Support Request"}
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4 text-xs font-bold text-[#102C63]">
            <a
              href="mailto:support@examboost.com"
              className="inline-flex items-center gap-1.5 hover:text-[#FF6B16]"
            >
              <Mail className="h-3.5 w-3.5" />
              support@examboost.com
            </a>
            <a
              href="mailto:billing@examboost.com"
              className="inline-flex items-center gap-1.5 hover:text-[#FF6B16]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              billing@examboost.com
            </a>
          </div>
        </div>

        {/* Right: Ticket History & FAQs */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <h3 className="text-sm font-black text-[#102C63]">
              Support Ticket History ({tickets.length})
            </h3>
            <div className="mt-3 space-y-2.5">
              {tickets.length === 0 ? (
                <p className="rounded-xl bg-[#F6F8FC] p-4 text-xs text-slate-500">
                  You have not submitted any support tickets yet.
                </p>
              ) : (
                tickets.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl border border-slate-200 bg-[#F6F8FC] p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-[#102C63]">
                        {t.id} · {t.category}
                      </span>
                      <span className="rounded-full bg-[#EAF4FF] px-2 py-0.5 text-[10px] font-bold text-[#102C63]">
                        {t.status}
                      </span>
                    </div>
                    <p className="mt-1 font-bold text-slate-800">{t.subject}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {formatShortDate(t.createdAt)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-2.5">
            <h3 className="text-sm font-black text-[#102C63] mb-2">
              Quick Help FAQs
            </h3>
            {SUPPORT_FAQS.map((f, i) => (
              <div
                key={f.q}
                className="rounded-xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-extrabold text-[#102C63]"
                >
                  <span>{f.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      openFaq === i ? "rotate-180 text-[#FF6B16]" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="border-t border-slate-100 bg-[#F6F8FC] px-4 py-3 text-xs leading-relaxed text-slate-600">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

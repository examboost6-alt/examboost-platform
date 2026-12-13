"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { getSupabaseClient } from "@/lib/supabaseClient";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  EyeOff,
  GraduationCap,
  KeyRound,
  Layers,
  LogOut,
  Monitor,
  Moon,
  Palette,
  Save,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  User,
  AlertCircle,
} from "lucide-react";
import { ExamData } from "../dashboardData";

export interface StudentProfileState {
  name: string;
  email: string;
  targetExam: string;
  phone: string;
  state: string;
  preparationMode: string;
  defaultLanguage: "English" | "Hindi";
  photoUrl: string;
}

interface ProfileSettingsTabProps {
  student: StudentProfileState;
  examData: ExamData;
  availableExams: string[];
  cleanBackground: boolean;
  onToggleCleanBackground: (clean: boolean) => void;
  onUpdateStudent: (next: Partial<StudentProfileState>) => void;
  onSelectExam: (examName: string) => void;
  onBackToDashboard: () => void;
  onLogout: () => void;
}

type SettingsSection = "personal" | "exam" | "appearance" | "security";

const INDIAN_STATES = [
  "Delhi",
  "Uttar Pradesh",
  "Maharashtra",
  "Rajasthan",
  "Bihar",
  "Madhya Pradesh",
  "Gujarat",
  "Karnataka",
  "Tamil Nadu",
  "Telangana",
  "West Bengal",
  "Haryana",
  "Punjab",
  "Other",
];

const PREP_MODES = [
  "Self-Study",
  "Online Coaching + Self-Study",
  "Offline Coaching + Mock Tests",
  "Working / College Student",
];

export default function ProfileSettingsTab({
  student,
  examData,
  availableExams,
  cleanBackground,
  onToggleCleanBackground,
  onUpdateStudent,
  onSelectExam,
  onBackToDashboard,
  onLogout,
}: ProfileSettingsTabProps) {
  const { theme, setTheme } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeSection, setActiveSection] = useState<SettingsSection>("personal");

  // Controlled form state
  const [fullName, setFullName] = useState(student.name);
  const [phone, setPhone] = useState(student.phone);
  const [stateName, setStateName] = useState(student.state);
  const [targetExam, setTargetExam] = useState(student.targetExam);
  const [prepMode, setPrepMode] = useState(student.preparationMode);
  const [defaultLang, setDefaultLang] = useState<"English" | "Hindi">(
    student.defaultLanguage
  );

  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [resetSent, setResetSent] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const showToast = (type: "success" | "error", text: string) => {
    setStatusMsg({ type, text });
    window.setTimeout(() => {
      setStatusMsg(null);
    }, 4000);
  };

  const handleSaveProfile = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!fullName.trim()) {
      showToast("error", "Please enter your full name.");
      return;
    }

    setSaving(true);
    try {
      const supabase = getSupabaseClient();
      const sessionRes = supabase ? await supabase.auth.getSession() : null;
      const token = sessionRes?.data?.session?.access_token;

      if (token) {
        const res = await fetch("/api/student/profile", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            fullName: fullName.trim(),
            phone: phone.trim(),
            state: stateName,
            preparationMode: prepMode,
            defaultLanguage: defaultLang,
            targetExam,
          }),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json?.success) {
          throw new Error(json?.error || "Could not save settings.");
        }
      }

      onUpdateStudent({
        name: fullName.trim(),
        phone: phone.trim(),
        state: stateName,
        preparationMode: prepMode,
        defaultLanguage: defaultLang,
        targetExam,
      });
      if (targetExam !== student.targetExam) {
        onSelectExam(targetExam);
      }

      showToast("success", "Your profile & exam settings have been saved.");
    } catch (err: any) {
      showToast("error", err?.message || "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      showToast("error", "Please choose an image smaller than 4 MB.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    onUpdateStudent({ photoUrl: previewUrl });
    setUploadingPhoto(true);

    try {
      const supabase = getSupabaseClient();
      const sessionRes = supabase ? await supabase.auth.getSession() : null;
      const token = sessionRes?.data?.session?.access_token;

      if (token) {
        const fd = new FormData();
        fd.append("photoFile", file);
        fd.append(
          "updatePayload",
          JSON.stringify({ full_name: fullName.trim() || student.name })
        );
        const res = await fetch("/api/student/update-photo", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: fd,
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json?.success) {
          throw new Error(json?.error || "Photo upload failed.");
        }
        if (json.publicUrl) {
          onUpdateStudent({ photoUrl: `${json.publicUrl}?t=${Date.now()}` });
        }
      }
      showToast("success", "Profile photo updated.");
    } catch (err: any) {
      showToast("error", err?.message || "Could not upload photo.");
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handlePasswordReset = async () => {
    try {
      const supabase = getSupabaseClient();
      if (!supabase || !student.email) {
        setResetSent(true);
        showToast("success", "Password reset option is ready on the Login page.");
        return;
      }
      await supabase.auth.resetPasswordForEmail(student.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      setResetSent(true);
      showToast("success", `Password reset link sent to ${student.email}.`);
    } catch {
      showToast("error", "Unable to send reset email right now.");
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      const supabase = getSupabaseClient();
      const sessionRes = supabase ? await supabase.auth.getSession() : null;
      const token = sessionRes?.data?.session?.access_token;
      if (!token) {
        showToast("error", "Sign in to delete a registered account.");
        setDeleting(false);
        return;
      }
      const res = await fetch("/api/student/delete-account", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.success) {
        throw new Error(json?.error || "Could not delete account.");
      }
      onLogout();
    } catch (err: any) {
      showToast("error", err?.message || "Account deletion failed.");
      setDeleting(false);
    }
  };

  const navTabs: {
    id: SettingsSection;
    title: string;
    subtitle: string;
    icon: React.ElementType;
  }[] = [
    {
      id: "personal",
      title: "Personal Details",
      subtitle: "Name, photo, phone & state",
      icon: User,
    },
    {
      id: "exam",
      title: "Exam & Study Goals",
      subtitle: "Target exam & test language",
      icon: GraduationCap,
    },
    {
      id: "appearance",
      title: "Appearance & Background",
      subtitle: "Theme & clean plain canvas",
      icon: Palette,
    },
    {
      id: "security",
      title: "Plan & Account Security",
      subtitle: "Subscription, password & logout",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Clear Header Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-[20px] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-6 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-3.5">
          <div className="flex items-center justify-between sm:block gap-2">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#142B50] dark:text-sky-200 hover:bg-[#142B50] hover:text-white text-xs font-extrabold transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleCleanBackground(!cleanBackground)}
              className={`sm:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-[12px] border text-[11px] font-extrabold transition-colors shrink-0 ${
                cleanBackground
                  ? "bg-[#142B50] text-white border-[#142B50]"
                  : "bg-[#F4F9FE] dark:bg-slate-800 text-[#142B50] dark:text-slate-200 border-[#164A83]/20 dark:border-slate-700 hover:bg-[#E5F3FC]"
              }`}
            >
              <EyeOff className="w-3.5 h-3.5 text-[#FF7014]" />
              <span>{cleanBackground ? "Plain BG: ON" : "Hide Waves"}</span>
            </button>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#142B50] dark:text-white tracking-tight">
              Profile &amp; <span className="text-[#FF7014]">Settings</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Everything organized in 4 simple tabs — update your details, exam goal, theme, or background.
            </p>
          </div>
        </div>

        {/* Quick Clean Background Toggle Pill right in Top Bar (Desktop/Tablet) */}
        <button
          type="button"
          onClick={() => onToggleCleanBackground(!cleanBackground)}
          className={`hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-[12px] border text-xs font-extrabold transition-colors shrink-0 ${
            cleanBackground
              ? "bg-[#142B50] text-white border-[#142B50]"
              : "bg-[#F4F9FE] dark:bg-slate-800 text-[#142B50] dark:text-slate-200 border-[#164A83]/20 dark:border-slate-700 hover:bg-[#E5F3FC]"
          }`}
        >
          <EyeOff className="w-3.5 h-3.5 text-[#FF7014]" />
          <span>{cleanBackground ? "Plain Background: ON" : "Hide Dashboard Waves"}</span>
        </button>
      </div>

      {/* Inline Status Notification */}
      {statusMsg && (
        <div
          role="status"
          className={`rounded-[14px] px-4 py-3 border text-xs sm:text-sm font-bold flex items-center gap-2.5 ${
            statusMsg.type === "success"
              ? "bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200"
              : "bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/30 text-rose-800 dark:text-rose-200"
          }`}
        >
          {statusMsg.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Main 2-Column Laptop Layout (4 Cols Summary/Nav + 8 Cols Active Panel) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Student Card + 4 Crystal-Clear Navigation Tabs */}
        <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
          {/* Student Avatar Summary Card */}
          <div className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)]">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="relative w-16 h-16 rounded-[18px] overflow-hidden ring-2 ring-[#164A83]/20 bg-[#142B50] text-white flex items-center justify-center text-xl font-black">
                  {student.photoUrl ? (
                    <Image
                      src={student.photoUrl}
                      alt={student.name || "Student"}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : (
                    <span>{(fullName || student.name || student.email || "S")[0].toUpperCase()}</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingPhoto}
                  title="Change profile photo"
                  aria-label="Change profile photo"
                  className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-[#FF7014] hover:bg-[#E8600A] text-white flex items-center justify-center shadow-md border-2 border-white dark:border-slate-900 transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-base font-extrabold text-[#142B50] dark:text-white truncate">
                  {fullName || student.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {student.email}
                </p>
                <div className="flex items-center gap-1.5 flex-wrap mt-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/35 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold">
                    {targetExam}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section Switcher Menu (Vertical on Laptop, 2x2 Grid on Phone/Tablet) */}
          <div className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/90 dark:border-slate-800 p-2.5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)]">
            <p className="px-2 sm:px-3 pt-1 pb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
              Settings Sections
            </p>
            <div className="grid grid-cols-2 lg:flex lg:flex-col gap-1.5">
              {navTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSection(tab.id)}
                    className={`flex items-center gap-2.5 sm:gap-3 px-2.5 sm:px-3.5 py-2.5 sm:py-3 rounded-[14px] text-left transition-all w-full ${
                      active
                        ? "bg-[#142B50] dark:bg-[#164A83] text-white shadow-sm"
                        : "text-[#142B50] dark:text-slate-200 hover:bg-[#E5F3FC]/70 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] sm:rounded-[11px] flex items-center justify-center shrink-0 ${
                        active
                          ? "bg-white/15 text-[#FF7014]"
                          : "bg-[#E5F3FC] dark:bg-slate-800 text-[#164A83] dark:text-sky-300"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-[13px] font-extrabold leading-tight">
                        {tab.title}
                      </p>
                      <p
                        className={`hidden lg:block text-[11px] mt-0.5 truncate ${
                          active ? "text-sky-200" : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {tab.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Dedicated Focused Panel */}
        <div className="lg:col-span-8">
          {/* 1. PERSONAL DETAILS */}
          {activeSection === "personal" && (
            <form
              onSubmit={handleSaveProfile}
              className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-8 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] space-y-6"
            >
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#142B50] dark:text-white">
                    Personal Details
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Update your name, contact phone, state, and profile photo.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                  Step 1 of 4
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-extrabold text-[#142B50] dark:text-slate-200 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full h-11 px-3.5 rounded-[12px] bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#142B50] dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-[#164A83] focus:ring-4 focus:ring-[#E5F3FC] dark:focus:ring-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#142B50] dark:text-slate-200 mb-1.5">
                    Registered Email
                  </label>
                  <input
                    type="email"
                    value={student.email}
                    disabled
                    className="w-full h-11 px-3.5 rounded-[12px] bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-500 dark:text-slate-400 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#142B50] dark:text-slate-200 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full h-11 px-3.5 rounded-[12px] bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#142B50] dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-[#164A83] focus:ring-4 focus:ring-[#E5F3FC] dark:focus:ring-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#142B50] dark:text-slate-200 mb-1.5">
                    State / Region
                  </label>
                  <select
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-[12px] bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#142B50] dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-[#164A83]"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-[16px] bg-[#F4F9FE] dark:bg-slate-800/60 border border-[#164A83]/12 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold text-[#142B50] dark:text-white">
                    Profile Photo
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    PNG, JPG or WebP up to 4 MB. Shown in your portal &amp; scorecard.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingPhoto}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[12px] bg-white dark:bg-slate-900 border border-[#164A83]/20 dark:border-slate-700 text-xs font-extrabold text-[#142B50] dark:text-white hover:bg-[#E5F3FC] transition-colors shrink-0"
                >
                  <Camera className="w-4 h-4 text-[#FF7014]" />
                  <span>{uploadingPhoto ? "Uploading..." : "Upload New Photo"}</span>
                </button>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveSection("exam")}
                  className="text-xs font-extrabold text-[#164A83] dark:text-sky-300 hover:text-[#FF7014] text-left"
                >
                  Next: Exam &amp; Study Goals &rarr;
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[12px] bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs sm:text-sm font-extrabold shadow-[0_10px_22px_-8px_rgba(255,112,20,0.6)] transition-all disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? "Saving..." : "Save Personal Details"}</span>
                </button>
              </div>
            </form>
          )}

          {/* 2. EXAM & STUDY PREFERENCES */}
          {activeSection === "exam" && (
            <form
              onSubmit={handleSaveProfile}
              className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-8 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] space-y-6"
            >
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#142B50] dark:text-white">
                    Exam &amp; Study Preferences
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Choose your primary exam goal, default CBT test language, and study mode.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                  Step 2 of 4
                </span>
              </div>

              {/* Target Exam Selector Grid */}
              <div>
                <label className="block text-xs font-extrabold text-[#142B50] dark:text-slate-200 mb-2.5">
                  Primary Target Exam
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {availableExams.map((ex) => {
                    const selected = targetExam === ex;
                    return (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => setTargetExam(ex)}
                        className={`p-3.5 rounded-[14px] border text-left transition-all flex items-center justify-between gap-2 ${
                          selected
                            ? "bg-[#E5F3FC] dark:bg-[#164A83]/35 border-[#164A83] dark:border-sky-400 text-[#142B50] dark:text-white shadow-xs"
                            : "bg-slate-50/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#164A83]/40"
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-extrabold">{ex}</span>
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            selected
                              ? "border-[#FF7014] bg-[#FF7014]"
                              : "border-slate-300 dark:border-slate-600"
                          }`}
                        >
                          {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Default Test Language */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-extrabold text-[#142B50] dark:text-slate-200 mb-2">
                    Default CBT Question Language
                  </label>
                  {examData.id === "us-cpa" ? (
                    <div className="h-11 px-4 rounded-[12px] bg-[#142B50] text-white text-xs font-extrabold flex items-center justify-between">
                      <span>English (AICPA Prometric Standard)</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FF7014] text-white">
                        Fixed
                      </span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      {(["English", "Hindi"] as const).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => setDefaultLang(lang)}
                          className={`h-11 rounded-[12px] border text-xs font-extrabold transition-all ${
                            defaultLang === lang
                              ? "bg-[#142B50] dark:bg-[#164A83] text-white border-[#142B50]"
                              : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-[#142B50] dark:text-slate-300"
                          }`}
                        >
                          {lang === "Hindi" ? "हिन्दी (Hindi)" : "English"}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#142B50] dark:text-slate-200 mb-2">
                    Preparation Mode
                  </label>
                  <select
                    value={prepMode}
                    onChange={(e) => setPrepMode(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-[12px] bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#142B50] dark:text-white focus:outline-none focus:border-[#164A83]"
                  >
                    {PREP_MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveSection("appearance")}
                  className="text-xs font-extrabold text-[#164A83] dark:text-sky-300 hover:text-[#FF7014] text-left"
                >
                  Next: Appearance &amp; Background &rarr;
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[12px] bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs sm:text-sm font-extrabold shadow-[0_10px_22px_-8px_rgba(255,112,20,0.6)] transition-all disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? "Saving..." : "Save Exam Preferences"}</span>
                </button>
              </div>
            </form>
          )}

          {/* 3. APPEARANCE & BACKGROUND */}
          {activeSection === "appearance" && (
            <div className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-8 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#142B50] dark:text-white">
                    Appearance &amp; Background
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Switch between Light/Dark theme or turn off the dashboard background waves &amp; grid completely.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                  Step 3 of 4
                </span>
              </div>

              {/* Theme Mode */}
              <div>
                <p className="text-xs font-extrabold text-[#142B50] dark:text-slate-200 mb-2.5">
                  Color Theme
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTheme("light")}
                    className={`p-4 rounded-[16px] border text-left flex items-center gap-3.5 transition-all ${
                      theme !== "dark"
                        ? "bg-[#E5F3FC] border-[#164A83] text-[#142B50] shadow-xs"
                        : "bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-500"
                    }`}
                  >
                    <span className="w-10 h-10 rounded-[12px] bg-white text-[#FF7014] flex items-center justify-center shadow-xs shrink-0">
                      <Sun className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold">Light Mode</p>
                      <p className="text-[11px] opacity-75">
                        Crisp white &amp; sky-blue studio look
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTheme("dark")}
                    className={`p-4 rounded-[16px] border text-left flex items-center gap-3.5 transition-all ${
                      theme === "dark"
                        ? "bg-[#164A83]/35 border-sky-400 text-white shadow-xs"
                        : "bg-slate-50 border-slate-200 text-[#142B50] hover:border-[#164A83]/35"
                    }`}
                  >
                    <span className="w-10 h-10 rounded-[12px] bg-[#142B50] text-sky-300 flex items-center justify-center shadow-xs shrink-0">
                      <Moon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold">Dark Mode</p>
                      <p className="text-[11px] opacity-75">
                        Low-glare night study theme
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Dashboard Background Control */}
              <div>
                <p className="text-xs font-extrabold text-[#142B50] dark:text-slate-200 mb-2.5">
                  Dashboard Background Style
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleCleanBackground(false)}
                    className={`p-4 rounded-[16px] border text-left flex items-center gap-3.5 transition-all ${
                      !cleanBackground
                        ? "bg-[#E5F3FC] dark:bg-[#164A83]/35 border-[#164A83] dark:border-sky-400 text-[#142B50] dark:text-white"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <span className="w-10 h-10 rounded-[12px] bg-white dark:bg-slate-900 border border-[#164A83]/15 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold">ExamBoost Waves &amp; Grid</p>
                      <p className="text-[11px] opacity-75">
                        Matches homepage background texture
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleCleanBackground(true)}
                    className={`p-4 rounded-[16px] border text-left flex items-center gap-3.5 transition-all ${
                      cleanBackground
                        ? "bg-[#142B50] dark:bg-[#164A83] border-[#142B50] text-white"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <span className="w-10 h-10 rounded-[12px] bg-[#FFF1E6] text-[#FF7014] flex items-center justify-center shrink-0">
                      <Monitor className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold">Clean Plain Background</p>
                      <p className="text-[11px] opacity-75">
                        Removes behind-the-cards waves &amp; grid
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveSection("security")}
                  className="text-xs font-extrabold text-[#164A83] dark:text-sky-300 hover:text-[#FF7014]"
                >
                  Next: Plan &amp; Account Security &rarr;
                </button>
                <button
                  type="button"
                  onClick={onBackToDashboard}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] bg-[#142B50] hover:bg-[#164A83] text-white text-xs font-extrabold transition-colors"
                >
                  Done &amp; Return
                </button>
              </div>
            </div>
          )}

          {/* 4. PLAN & ACCOUNT SECURITY */}
          {activeSection === "security" && (
            <div className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-8 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#142B50] dark:text-white">
                    Plan &amp; Account Security
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Review your active test-series pass, reset password, or manage your account.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                  Step 4 of 4
                </span>
              </div>

              {/* Subscription & CBT Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    label: "Subscription Status",
                    value: "Active (Full Access)",
                    accent: "text-emerald-600 dark:text-emerald-400",
                  },
                  {
                    label: "Validity Period",
                    value: "12 Aug 2026 – 11 Aug 2027",
                    accent: "text-[#142B50] dark:text-white",
                  },
                  {
                    label: "CBT Test Engine",
                    value: "Official NTA Simulation",
                    accent: "text-[#164A83] dark:text-sky-300",
                  },
                  {
                    label: "Predicted Rank",
                    value: examData.stats.estimatedAir,
                    accent: "text-[#FF7014]",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-[16px] bg-[#F4F9FE] dark:bg-slate-800/70 border border-[#164A83]/12 dark:border-slate-700"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.label}
                    </p>
                    <p className={`text-sm font-extrabold mt-1 ${item.accent}`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Password & Session Actions */}
              <div className="space-y-3">
                <div className="p-4 rounded-[16px] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                      <KeyRound className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold text-[#142B50] dark:text-white">
                        Password &amp; Recovery
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Send a password reset link to {student.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handlePasswordReset}
                    disabled={resetSent}
                    className="px-4 py-2 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 hover:bg-[#142B50] hover:text-white text-[#142B50] dark:text-sky-200 text-xs font-extrabold transition-colors shrink-0 disabled:opacity-60"
                  >
                    {resetSent ? "Link Sent" : "Reset Password"}
                  </button>
                </div>

                <div className="p-4 rounded-[16px] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-[12px] bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#FF7014] flex items-center justify-center shrink-0">
                      <Layers className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold text-[#142B50] dark:text-white">
                        Upgrade or Browse Test Passes
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Explore all exam test series and bundle plans
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-[12px] bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs font-extrabold transition-colors shrink-0"
                  >
                    View Plans
                  </Link>
                </div>
              </div>

              {/* Logout & Delete Account */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[12px] bg-[#142B50] hover:bg-[#164A83] text-white text-xs font-extrabold transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out of Portal</span>
                </button>

                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[12px] text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Account</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="px-3.5 py-2 rounded-[10px] border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleDeleteAccount}
                      disabled={deleting}
                      className="px-4 py-2 rounded-[10px] bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold"
                    >
                      {deleting ? "Deleting..." : "Confirm Delete"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

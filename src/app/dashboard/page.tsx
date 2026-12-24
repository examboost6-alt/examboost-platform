"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { getSupabaseClient } from "@/lib/supabaseClient";
import {
  InstallAppGuideModal,
  usePwaInstall,
} from "@/components/PwaInstallManager";
import {
  LayoutDashboard,
  Trophy,
  ClipboardCheck,
  BookOpenCheck,
  Sparkles,
  TrendingUp,
  BookmarkCheck,
  CreditCard,
  SlidersHorizontal,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Menu,
  X,
  Headphones,
  LogOut,
  Mail,
  Phone,
  MessageSquare,
  ShieldCheck,
  Sun,
  Moon,
  ArrowUpRight,
  Download,
  Smartphone,
  Lock,
} from "lucide-react";

import HomeSectionBackdrop from "@/components/HomeSectionBackdrop";
import { GlassIcon3D } from "./components/GlassIcon3D";
import OverviewTab from "./components/OverviewTab";
import TestSeriesTab from "./components/TestSeriesTab";
import ChapterPracticeTab from "./components/ChapterPracticeTab";
import AnalyticsTab from "./components/AnalyticsTab";
import MistakeNotebookTab from "./components/MistakeNotebookTab";
import PurchasesTab from "./components/PurchasesTab";
import ProfileSettingsTab, {
  StudentProfileState,
} from "./components/ProfileSettingsTab";
import CpaPrepSuiteTab, { type CpaSuiteSubTab } from "./components/CpaPrepSuiteTab";
import { EXAM_DATA, ExamData } from "./dashboardData";
import type { StoredTestAttempt } from "@/lib/studentEntitlements";
import {
  buildEmptyLockedExamData,
  buildLiveExamDataMap,
} from "./liveWorkspaceAdapter";

type SearchHit = {
  kind: "Mock Test" | "Test Series" | "Chapter";
  title: string;
  subtitle: string;
  action: () => void;
};

export default function StudentDashboard() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Strict auth gate + genuine entitlement states
  const [authStatus, setAuthStatus] = useState<"checking" | "authenticated" | "unauthenticated">("checking");
  const [activeNav, setActiveNav] = useState<string>("dashboard");
  const [selectedExamKey, setSelectedExamKey] = useState<string>("");
  const [liveExams, setLiveExams] = useState<Record<string, ExamData>>({});
  const [liveAttempts, setLiveAttempts] = useState<StoredTestAttempt[]>([]);
  const [cpaSuiteSubTab, setCpaSuiteSubTab] = useState<CpaSuiteSubTab>("heatmap");
  const [isDownloadingCpaReport, setIsDownloadingCpaReport] = useState(false);
  const [liveNotifications, setLiveNotifications] = useState<
    { id: string; title: string; message: string; createdAt: string }[]
  >([]);
  const [examDropOpen, setExamDropOpen] = useState(false);
  const [headerExamDropOpen, setHeaderExamDropOpen] = useState(false);

  // Global search
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const headerExamRef = useRef<HTMLDivElement>(null);

  // Modals & Drawers
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [cleanBackground, setCleanBackground] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [appBannerDismissed, setAppBannerDismissed] = useState(false);
  const { isInstalled, showGuide, setShowGuide, deviceKind, installApp } = usePwaInstall();

  // Genuine authenticated Student Profile (zero fake demo defaults)
  const [student, setStudent] = useState<StudentProfileState>({
    name: "",
    email: "",
    targetExam: "",
    phone: "",
    state: "",
    preparationMode: "Online Self-Study",
    defaultLanguage: "English",
    photoUrl: "",
  });

  const hasActiveEntitlement = Object.keys(liveExams).length > 0;

  const allExamData: Record<string, ExamData> = useMemo(() => {
    if (hasActiveEntitlement) {
      return liveExams;
    }
    const fallbackKey = student.targetExam || "No Active Test Series";
    return {
      [fallbackKey]: buildEmptyLockedExamData(fallbackKey),
    };
  }, [liveExams, hasActiveEntitlement, student.targetExam]);

  const availableExams = Object.keys(allExamData);
  const currentExamData: ExamData =
    allExamData[selectedExamKey] || allExamData[availableExams[0]];

  useEffect(() => {
    setMounted(true);
    try {
      const savedBg = localStorage.getItem("examboost_clean_bg");
      if (savedBg === "true") setCleanBackground(true);
      const dismissed = localStorage.getItem("eb_app_banner_dismissed");
      if (dismissed === "1") setAppBannerDismissed(true);

      const sp = new URLSearchParams(window.location.search);
      const tab = sp.get("tab");
      if (tab === "test-series" || tab === "series") setActiveNav("series");
      else if (tab === "purchases") setActiveNav("purchases");
      else if (tab === "results" || tab === "perf") setActiveNav("perf");
      if (sp.get("welcome") === "app") setAppBannerDismissed(false);
    } catch {}
  }, []);

  const handleToggleCleanBackground = (clean: boolean) => {
    setCleanBackground(clean);
    try {
      localStorage.setItem("examboost_clean_bg", String(clean));
    } catch {}
  };

  // Close popovers on outside click / Escape
  useEffect(() => {
    const onPointerDown = (e: MouseEvent | PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (searchBoxRef.current && !searchBoxRef.current.contains(target)) {
        setSearchFocused(false);
      }
      if (headerExamRef.current && !headerExamRef.current.contains(target)) {
        setHeaderExamDropOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchFocused(false);
        setHeaderExamDropOpen(false);
        setExamDropOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Lock body scroll when mobile drawer open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
  }, [mobileOpen]);

  // Strict Supabase session + real workspace hydration (never shows demo profile to guests or unpurchased users)
  useEffect(() => {
    let mountedFlag = true;
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAuthStatus("unauthenticated");
      router.replace("/login?next=/dashboard");
      return;
    }

    const hydrateStudentDashboard = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const session = data?.session;
        if (!session?.user) {
          if (mountedFlag) {
            setAuthStatus("unauthenticated");
            router.replace("/login?next=/dashboard");
          }
          return;
        }

        // Verify token & user still exist on Supabase Auth server (prevents deleted/stale localStorage sessions)
        const { data: liveUserRes, error: liveUserErr } = await supabase.auth.getUser();
        if (liveUserErr || !liveUserRes?.user) {
          await supabase.auth.signOut({ scope: "local" }).catch(() => {});
          if (mountedFlag) {
            setAuthStatus("unauthenticated");
            router.replace("/login?next=/dashboard");
          }
          return;
        }

        const user = liveUserRes.user;
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (!mountedFlag) return;
        const adminEmails = [
          "harshbudhauliya892@gmail.com",
          "pokicrazyyz@gmail.com",
        ];
        setIsAdmin(
          profile?.role === "admin" ||
            Boolean(user.email && adminEmails.includes(user.email.toLowerCase()))
        );

        let fetchedExam =
          profile?.target_exam ||
          user.user_metadata?.target_exam ||
          "";

        const templateChapters: Record<string, ExamData["chapters"]> = {};
        for (const [k, v] of Object.entries(EXAM_DATA)) {
          templateChapters[k] = v.chapters;
        }

        let liveMap: Record<string, ExamData> = {};
        if (session.access_token) {
          try {
            const wsRes = await fetch("/api/student/workspace", {
              headers: {
                Authorization: `Bearer ${session.access_token}`,
              },
              cache: "no-store",
            });
            if (wsRes.ok) {
              const wsJson = await wsRes.json();
              liveMap = buildLiveExamDataMap(wsJson, templateChapters);
              if (mountedFlag) {
                setLiveExams(liveMap);
                setLiveAttempts(Array.isArray(wsJson.testAttempts) ? wsJson.testAttempts : []);
                setLiveNotifications(wsJson.notifications || []);
              }
            }
          } catch (_) {}
        }

        const liveKeys = Object.keys(liveMap);
        if (liveKeys.length > 0) {
          const matchingKey =
            liveKeys.find((k) =>
              fetchedExam ? k.toLowerCase().includes(fetchedExam.toLowerCase()) : false
            ) || liveKeys[0];
          fetchedExam = matchingKey;
          setSelectedExamKey(matchingKey);
        } else {
          setSelectedExamKey(fetchedExam || "No Active Test Series");
        }

        let resolvedPhoto = "";
        if (profile?.photo_path) {
          const { data: pubData } = supabase.storage
            .from("student-photos")
            .getPublicUrl(profile.photo_path);
          if (pubData?.publicUrl) resolvedPhoto = pubData.publicUrl;
        }

        const derivedName =
          profile?.full_name ||
          profile?.name ||
          user.user_metadata?.full_name ||
          user.email?.split("@")[0] ||
          "Student";

        setStudent({
          name: derivedName,
          email: user.email || "",
          targetExam: fetchedExam || "Not Selected",
          phone: profile?.phone || "",
          state: profile?.state || profile?.state_option || "",
          preparationMode: profile?.preparation_mode || "Online Self-Study",
          defaultLanguage:
            profile?.default_language === "Hindi" ? "Hindi" : "English",
          photoUrl: resolvedPhoto,
        });
        setAuthStatus("authenticated");
      } catch (_) {
        if (mountedFlag) {
          setAuthStatus("unauthenticated");
          router.replace("/login?next=/dashboard");
        }
      }
    };

    hydrateStudentDashboard();

    const { data: sub } = supabase.auth.onAuthStateChange((event: any, session: any) => {
      if (!mountedFlag) return;
      if (event === "SIGNED_OUT" || !session?.user) {
        setAuthStatus("unauthenticated");
        setLiveExams({});
        router.replace("/login?next=/dashboard");
      }
    });

    return () => {
      mountedFlag = false;
      sub.subscription.unsubscribe();
    };
  }, [router]);

  const handleLogout = async () => {
    const s = getSupabaseClient();
    if (s) await s.auth.signOut();
    router.replace("/login");
  };

  const handleStartTest = (id?: string) => {
    if (!hasActiveEntitlement || !id || id === "browse-plans") {
      router.push("/pricing");
      return;
    }
    router.push(`/test/${id}/instructions`);
  };

  const isCpaMode = currentExamData.id === "us-cpa";

  const handleDownloadCpaReport = async () => {
    setIsDownloadingCpaReport(true);
    try {
      const sb = getSupabaseClient();
      const s = sb ? (await sb.auth.getSession())?.data?.session : null;
      const token = s?.access_token;
      if (!token) {
        setIsDownloadingCpaReport(false);
        return;
      }
      const res = await fetch("/api/student/cpa-report", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ExamBoost-CPA-Progress-Report.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {}
    setIsDownloadingCpaReport(false);
  };

  const handleOpenCpaSuite = (sub: CpaSuiteSubTab) => {
    setCpaSuiteSubTab(sub);
    switchNav("cpa-suite");
  };

  const handleSelectExam = (examName: string) => {
    setSelectedExamKey(examName);
    setStudent((s) => ({ ...s, targetExam: examName }));
    setExamDropOpen(false);
    setHeaderExamDropOpen(false);
    if (
      allExamData[examName]?.id === "us-cpa" &&
      (activeNav === "mocks" || activeNav === "chapterwise")
    ) {
      setActiveNav("series");
    }
  };

  const switchNav = (navId: string) => {
    setActiveNav(navId);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Global search results across series, mockPapers & chapters
  const searchResults: SearchHit[] = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: SearchHit[] = [];

    currentExamData.mockPapers.forEach((paper) => {
      if (paper.title.toLowerCase().includes(q)) {
        hits.push({
          kind: "Mock Test",
          title: paper.title,
          subtitle: `${paper.questions} Qs · ${paper.duration} · ${paper.difficulty}`,
          action: () => {
            setSearchQuery("");
            setSearchFocused(false);
            handleStartTest(paper.id);
          },
        });
      }
    });

    currentExamData.series.forEach((ser) => {
      if (
        ser.title.toLowerCase().includes(q) ||
        ser.subtitle.toLowerCase().includes(q)
      ) {
        hits.push({
          kind: "Test Series",
          title: ser.title,
          subtitle: `${ser.totalTests} Tests · ${ser.progress}% completed`,
          action: () => {
            setSearchQuery("");
            setSearchFocused(false);
            switchNav("series");
          },
        });
      }
    });

    if (!isCpaMode) {
      Object.entries(currentExamData.chapters).forEach(([subject, list]) => {
        list.forEach((ch) => {
          if (
            ch.name.toLowerCase().includes(q) ||
            subject.toLowerCase().includes(q)
          ) {
            hits.push({
              kind: "Chapter",
              title: ch.name,
              subtitle: `${subject} · ${ch.questionsCount} Questions`,
              action: () => {
                setSearchQuery("");
                setSearchFocused(false);
                switchNav("chapterwise");
              },
            });
          }
        });
      });
    }

    return hits.slice(0, 8);
  }, [searchQuery, currentExamData]);

  // Sidebar navigation items (all current options preserved with sharper icons)
  const allNavItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      fn: () => switchNav("dashboard"),
    },
    {
      id: "series",
      label: "My Test Series",
      icon: Trophy,
      fn: () => switchNav("series"),
    },
    {
      id: "mocks",
      label: "Mock Papers",
      icon: ClipboardCheck,
      fn: () => switchNav("mocks"),
    },
    {
      id: "chapterwise",
      label: "Chapter Practice",
      icon: BookOpenCheck,
      fn: () => switchNav("chapterwise"),
    },
    {
      id: "ai",
      label: "AI Paper Generator",
      icon: Sparkles,
      badge: "AI",
      fn: () => {
        const sid = currentExamData.series[0]?.id;
        if (!hasActiveEntitlement || !sid) {
          router.push("/pricing");
        } else {
          router.push(`/series/${sid}/ai-generator`);
        }
      },
    },
    {
      id: "perf",
      label: "Results & Analysis",
      icon: TrendingUp,
      fn: () => switchNav("perf"),
    },
    {
      id: "bookmarks",
      label: "Bookmarks & Mistakes",
      icon: BookmarkCheck,
      fn: () => switchNav("bookmarks"),
    },
    {
      id: "purchases",
      label: "My Purchases",
      icon: CreditCard,
      fn: () => switchNav("purchases"),
    },
    {
      id: "settings",
      label: "Profile & Settings",
      icon: SlidersHorizontal,
      fn: () => switchNav("settings"),
    },
  ];

  // For US CPA, hide standalone Mock Papers & Chapter Practice options (all 80 CPA assessments live cleanly in My Test Series)
  const navItems = isCpaMode
    ? [
        ...allNavItems.filter((item) => item.id !== "mocks" && item.id !== "chapterwise").slice(0, 2),
        {
          id: "cpa-suite",
          label: "CPA Prep Labs & Tutor",
          icon: GraduationCap,
          badge: "NEW",
          fn: () => switchNav("cpa-suite"),
        },
        ...allNavItems.filter((item) => item.id !== "mocks" && item.id !== "chapterwise").slice(2),
      ]
    : allNavItems;

  const activeSectionTitle: Record<string, string> = {
    dashboard: "Overview",
    series: "My Test Series",
    "cpa-suite": "CPA Prep Labs & Tutor",
    mocks: "Mock Papers",
    chapterwise: "Chapter Practice",
    perf: "Results & Analysis",
    bookmarks: "Bookmarks & Mistakes",
    purchases: "My Purchases",
    settings: "Profile & Settings",
  };

  if (authStatus !== "authenticated") {
    if (authStatus === "unauthenticated") {
      return (
        <div className="min-h-screen w-full bg-[#EEF4FB] dark:bg-[#060D1A] flex items-center justify-center p-6">
          <div className="max-w-xs w-full bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 text-center space-y-2 shadow-sm">
            <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-semibold text-slate-800 dark:text-white">
              Redirecting to Login...
            </p>
          </div>
        </div>
      );
    }

    // Instant non-blocking skeleton shell while session hydrates
    return (
      <div className="min-h-screen w-full bg-[#EEF4FB] dark:bg-[#060D1A] flex">
        <div className="fixed top-0 left-0 right-0 h-0.5 bg-blue-600/20 z-50 overflow-hidden">
          <div className="h-full w-1/3 bg-blue-600 animate-pulse rounded-full" />
        </div>
        <aside className="hidden lg:flex w-64 shrink-0 flex-col gap-4 p-5 bg-white dark:bg-[#0B1120] border-r border-slate-200/80 dark:border-slate-800">
          <div className="h-8 w-32 rounded-lg bg-slate-200/80 dark:bg-slate-800 animate-pulse" />
          <div className="space-y-2 mt-4">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="h-9 rounded-lg bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
            ))}
          </div>
        </aside>
        <main className="flex-1 p-6 space-y-5">
          <div className="h-12 rounded-xl bg-white dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 animate-pulse" />
          <div className="h-56 rounded-2xl bg-slate-900/90 dark:bg-[#0B1120] border border-slate-800 animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-28 rounded-xl bg-white dark:bg-[#0D1526] border border-slate-200/80 dark:border-slate-800 animate-pulse" />
            ))}
          </div>
        </main>
      </div>
    );
  }

  const hasPurchasedAccess = isAdmin || Object.keys(liveExams).length > 0;
  if (!hasPurchasedAccess) {
    return (
      <div className="min-h-screen w-full bg-[#EEF4FB] dark:bg-[#060D1A] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center shadow-lg">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 text-[#FF7014] flex items-center justify-center mx-auto mb-5">
            <Lock className="w-7 h-7" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-extrabold uppercase tracking-wider mb-3">
            No Active Test Series
          </span>
          <h1 className="text-2xl font-black text-[#142B50] dark:text-white tracking-tight mb-2">
            Dashboard Access Locked
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
            Hi <span className="font-bold text-[#142B50] dark:text-white">{student.name}</span>, your account is verified, but you haven&apos;t purchased a test series yet. Purchase any test series to unlock your dashboard, mock tests, and analytics.
          </p>
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => router.push("/exams")}
              className="w-full py-3.5 px-5 rounded-xl bg-[#FF7014] hover:bg-[#EA580C] text-white font-bold text-sm transition-all shadow-md cursor-pointer"
            >
              Explore &amp; Purchase Test Series
            </button>
            <div className="flex items-center justify-center gap-4 pt-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => router.push("/")}
                className="text-slate-600 dark:text-slate-400 hover:text-[#142B50] dark:hover:text-white cursor-pointer"
              >
                Back to Home
              </button>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <button
                type="button"
                onClick={handleLogout}
                className="text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#EEF4FB] dark:bg-[#060D1A] text-[#142B50] dark:text-slate-100 font-sans antialiased flex flex-col lg:flex-row relative overflow-x-clip selection:bg-[#164A83] selection:text-white">
      {/* Subtle homepage-matched grid + wave backdrop (cleanly softened for dashboard focus; hidden on Profile & Settings or when Plain Background is ON) */}
      {!cleanBackground && activeNav !== "settings" && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-45 dark:opacity-35">
          <HomeSectionBackdrop variant="a" />
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/*  SIDEBAR (Desktop Fixed + Mobile/Tablet Drawer)                    */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[275px] sm:w-[290px] lg:w-[248px] xl:w-[260px] bg-white/95 dark:bg-[#081326]/95 backdrop-blur-md border-r border-slate-200/80 dark:border-slate-800/80 flex flex-col h-[100dvh] transition-transform duration-300 shadow-2xl lg:shadow-none ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Logo Header (App-Contained, stays inside Dashboard) */}
        <div className="px-5 h-16 md:h-[72px] flex items-center justify-between gap-2 border-b border-slate-200/80 dark:border-slate-800/80 shrink-0">
          <button
            type="button"
            onClick={() => {
              switchNav("dashboard");
              setMobileOpen(false);
            }}
            className="flex items-center group cursor-pointer"
          >
            <div className="w-28 h-7 flex items-center justify-start relative">
              <Image
                src="/logo.png"
                alt="ExamBoost Logo"
                fill
                priority
                sizes="140px"
                className="object-contain object-left scale-[1.18] origin-left dark:hidden"
              />
              <Image
                src="/white-logo.png"
                alt="ExamBoost Logo"
                fill
                priority
                sizes="140px"
                className="object-contain object-left scale-[1.18] origin-left hidden dark:block"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden p-2 rounded-[10px] bg-slate-100 dark:bg-slate-800 text-[#142B50] dark:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1 custom-scrollbar">
          <div className="px-3 pb-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
            Student Workspace
          </div>

          {navItems.map(({ id, label, icon: Icon, badge, fn }) => {
            const active =
              activeNav === id || (id === "series" && activeNav === "mocks");
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  fn();
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-[12px] text-[13px] font-bold transition-colors text-left cursor-pointer ${
                  active
                    ? "bg-[#142B50] text-white"
                    : "text-[#142B50]/85 dark:text-slate-300 hover:bg-[#EDF6FD] dark:hover:bg-slate-800/80 hover:text-[#164A83] dark:hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-[9px] flex items-center justify-center shrink-0 transition-colors ${
                      active
                        ? "bg-[#FF7014] text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-[#164A83] dark:text-sky-300"
                    }`}
                  >
                    <Icon
                      className="w-3.5 h-3.5"
                      strokeWidth={active ? 2.4 : 2.1}
                    />
                  </span>
                  <span className="truncate">{label}</span>
                </span>
                {badge && (
                  <span
                    className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full ${
                      active
                        ? "bg-[#FF7014] text-white"
                        : "bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#FF7014]"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}

          {isAdmin && (
            <Link
              href="/admin"
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-[12px] text-[12px] font-bold bg-[#FFF1E6] dark:bg-[#FF7014]/15 border border-[#FF7014]/25 text-[#E8600A] dark:text-orange-300 hover:bg-[#FFE4CE] transition-colors mt-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#FF7014] shrink-0" />
              <span>Admin Console</span>
            </Link>
          )}

          <div className="pt-3 mt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-1">
            <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
              Quick Links
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSupportOpen(true);
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2 rounded-[12px] text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-[#E5F3FC]/70 dark:hover:bg-slate-800 hover:text-[#142B50] dark:hover:text-white transition-colors"
            >
              <Headphones className="w-4 h-4 text-[#164A83] dark:text-sky-300 shrink-0" />
              <span>Help &amp; Support</span>
            </button>
            {!isInstalled && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  installApp();
                }}
                className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-[12px] text-[13px] font-bold bg-[#FFF1E6] dark:bg-[#FF7014]/15 text-[#142B50] dark:text-orange-200 hover:bg-[#FFE4CE] transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Download className="w-4 h-4 text-[#FF7014] shrink-0" />
                  <span>Install Student App</span>
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2 rounded-[12px] text-[13px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/*  MAIN CONTENT                                                      */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div className="flex-1 min-w-0 flex flex-col lg:pl-[248px] xl:pl-[260px] relative z-10">
        {/* ── Top Sticky Header (Navbar-Consistent) ──────────────────────── */}
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#060D1A]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-3.5 sm:px-6 h-16 md:h-[72px] flex items-center gap-2.5 sm:gap-3.5 shadow-[0_2px_16px_-6px_rgba(20,43,80,0.06)]">
          <button
            type="button"
            className="lg:hidden p-2 rounded-[12px] bg-slate-100/90 dark:bg-slate-800 text-[#142B50] dark:text-white hover:bg-[#E5F3FC] shrink-0"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Compact Mobile Logo (App-Contained) */}
          <button
            type="button"
            onClick={() => switchNav("dashboard")}
            className="lg:hidden shrink-0 cursor-pointer"
          >
            <div className="w-20 sm:w-24 h-6 relative">
              <Image
                src="/logo.png"
                alt="ExamBoost"
                fill
                sizes="100px"
                className="object-contain object-left dark:hidden"
              />
              <Image
                src="/white-logo.png"
                alt="ExamBoost"
                fill
                sizes="100px"
                className="object-contain object-left hidden dark:block"
              />
            </div>
          </button>

          {/* Working Search Bar */}
          <div ref={searchBoxRef} className="relative flex-1 max-w-md hidden sm:block">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder={
                isCpaMode
                  ? "Search US CPA mocks, TBS suites, series..."
                  : "Search mock papers, series, chapters..."
              }
              aria-label="Search dashboard content"
              className="w-full pl-9 pr-8 py-2 text-[13px] bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 rounded-[12px] placeholder:text-slate-400 text-[#142B50] dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-[#164A83] dark:focus:border-sky-400 focus:ring-4 focus:ring-[#E5F3FC] dark:focus:ring-slate-800/60 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#142B50] dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Live Search Results Dropdown */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-[16px] border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_42px_-16px_rgba(20,43,80,0.22)] p-2 z-50 max-h-80 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 px-3 py-4 text-center">
                    No matches in {currentExamData.shortName} for &ldquo;{searchQuery}&rdquo;
                  </p>
                ) : (
                  searchResults.map((hit, idx) => (
                    <button
                      key={`${hit.kind}-${idx}`}
                      type="button"
                      onClick={hit.action}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[12px] hover:bg-[#E5F3FC]/70 dark:hover:bg-slate-800 text-left transition-colors group"
                    >
                      <div className="min-w-0">
                        <span className="inline-block text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 mb-1">
                          {hit.kind}
                        </span>
                        <p className="text-xs font-bold text-[#142B50] dark:text-white truncate">
                          {hit.title}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {hit.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF7014] shrink-0" />
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 ml-auto shrink-0">
            {/* Global Exam Goal Switcher (Desktop & Tablet in Header; Phone has dedicated bar below) */}
            <div ref={headerExamRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setHeaderExamDropOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 dark:border-sky-400/20 text-[#142B50] dark:text-sky-200 text-xs font-bold hover:border-[#164A83]/40 transition-colors"
              >
                <GraduationCap className="w-3.5 h-3.5 text-[#FF7014] shrink-0" />
                <span className="truncate max-w-[150px]">{student.targetExam}</span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70" />
              </button>

              {headerExamDropOpen && (
                <div className="absolute right-0 top-full mt-2 z-50 bg-white dark:bg-slate-900 rounded-[16px] shadow-[0_20px_42px_-16px_rgba(20,43,80,0.24)] border border-slate-200/90 dark:border-slate-800 p-1.5 w-60 max-h-80 overflow-y-auto">
                  <p className="text-[10px] uppercase font-extrabold text-slate-400 px-3 py-1.5 tracking-wider">
                    Switch Target Exam
                  </p>
                  {availableExams.map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => handleSelectExam(ex)}
                      className={`w-full text-left px-3 py-2 rounded-[10px] text-xs font-bold transition-colors flex items-center justify-between ${
                        student.targetExam === ex
                          ? "bg-[#E5F3FC] dark:bg-[#164A83]/40 text-[#164A83] dark:text-sky-200"
                          : "text-[#142B50] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      <span className="truncate">{ex}</span>
                      {student.targetExam === ex && (
                        <span className="w-2 h-2 rounded-full bg-[#FF7014] shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle matching Homepage Navbar */}
            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-[12px] bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700 text-[#142B50] dark:text-slate-200 hover:bg-[#E5F3FC] dark:hover:bg-slate-700 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            )}

            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              className="relative p-2 rounded-[12px] bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700 text-[#142B50] dark:text-slate-200 hover:bg-[#E5F3FC] dark:hover:bg-slate-700 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF7014] ring-2 ring-white dark:ring-slate-900" />
            </button>

            {/* User Profile Pill -> Opens Dedicated Profile & Settings Page */}
            <button
              type="button"
              onClick={() => switchNav("settings")}
              title="Open Profile & Settings"
              className={`flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-full border transition-colors ${
                activeNav === "settings"
                  ? "bg-[#E5F3FC] dark:bg-[#164A83]/40 border-[#164A83]/40"
                  : "bg-slate-100/80 dark:bg-slate-800/80 border-slate-200/70 dark:border-slate-700 hover:border-[#164A83]/35"
              }`}
            >
              <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden ring-1 ring-[#164A83]/20 shrink-0 bg-[#142B50] text-white flex items-center justify-center text-xs font-black">
                {student.photoUrl ? (
                  <Image
                    src={student.photoUrl}
                    alt={student.name || "Student"}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                ) : (
                  <span>{(student.name || student.email || "S")[0].toUpperCase()}</span>
                )}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-extrabold text-[#142B50] dark:text-white leading-none">
                  {student.name}
                </p>
                <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                  Profile &amp; Settings
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
            </button>
          </div>
        </header>

        {/* Mobile Search Bar, Exam Switcher & Quick Page Breadcrumb (<sm phones) */}
        <div className="sm:hidden px-3.5 pt-3 pb-1 flex flex-col gap-2.5 relative z-20">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 text-[10px] font-extrabold uppercase tracking-wider text-[#164A83] dark:text-sky-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
              {activeSectionTitle[activeNav] || "Dashboard"}
            </div>
            <div className="flex items-center gap-2">
              <select
                aria-label="Select target exam"
                value={student.targetExam}
                onChange={(e) => handleSelectExam(e.target.value)}
                className="bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 dark:border-sky-400/20 rounded-full px-2.5 py-1 text-[10px] font-extrabold text-[#142B50] dark:text-sky-200 outline-none max-w-[135px] truncate"
              >
                {availableExams.map((ex) => (
                  <option key={ex} value={ex} className="bg-white dark:bg-slate-900 text-[#142B50] dark:text-white">
                    {ex}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  const sid = currentExamData.series[0]?.id;
                  if (!hasActiveEntitlement || !sid) router.push("/pricing");
                  else router.push(`/series/${sid}/ai-generator`);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#FF7014]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                AI Gen
              </button>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder={`Search ${currentExamData.shortName} mocks, chapters...`}
              aria-label="Search dashboard content mobile"
              className="w-full pl-9 pr-8 py-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-[12px] text-[#142B50] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#164A83]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-slate-900 rounded-[14px] border border-slate-200 dark:border-slate-800 shadow-xl p-1.5 z-40 max-h-64 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <p className="text-xs text-slate-500 p-3 text-center">
                    No results found
                  </p>
                ) : (
                  searchResults.map((hit, idx) => (
                    <button
                      key={`m-${hit.kind}-${idx}`}
                      type="button"
                      onClick={hit.action}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[10px] hover:bg-[#E5F3FC]/70 dark:hover:bg-slate-800 text-left"
                    >
                      <div className="min-w-0">
                        <span className="text-[9px] font-extrabold uppercase text-[#FF7014]">
                          {hit.kind}
                        </span>
                        <p className="text-xs font-bold text-[#142B50] dark:text-white truncate">
                          {hit.title}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── Page Body ──────────────────────────────────────────────────── */}
        <div
          role="region"
          aria-label="Dashboard workspace"
          className="flex-1 px-4 sm:px-7 xl:px-9 py-6 sm:py-8 pb-24 lg:pb-10"
        >
          <div className="max-w-[1220px] mx-auto space-y-5">
            {/* Compact Responsive Student App Download Banner (Laptop & Phone) */}
            {!isInstalled && !appBannerDismissed && (
              <div className="rounded-2xl border border-[#1E3A66]/20 bg-[#142B50] px-4 py-3.5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <Smartphone className="w-4 h-4 text-[#FF9B57]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-white truncate">
                      Install ExamBoost Student App (Laptop &amp; Phone)
                    </p>
                    <p className="text-[11px] text-sky-200 truncate">
                      Launch your dashboard &amp; tests directly as a fast standalone desktop/mobile app.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={installApp}
                    className="px-3.5 py-2 rounded-xl bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download App</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Dismiss install banner"
                    onClick={() => {
                      setAppBannerDismissed(true);
                      try {
                        localStorage.setItem("eb_app_banner_dismissed", "1");
                      } catch {}
                    }}
                    className="p-1.5 rounded-lg text-sky-200 hover:bg-white/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
            {activeNav === "dashboard" && (
              <OverviewTab
                examData={currentExamData}
                student={student}
                onStartTest={handleStartTest}
                onSelectTab={switchNav}
                onOpenExamDropdown={() => setExamDropOpen((v) => !v)}
                examDropOpen={examDropOpen}
                onSelectExam={handleSelectExam}
                availableExams={availableExams}
                onOpenCpaSuite={handleOpenCpaSuite}
                onDownloadCpaReport={handleDownloadCpaReport}
                isDownloadingCpaReport={isDownloadingCpaReport}
              />
            )}

            {activeNav === "cpa-suite" && isCpaMode && (
              <CpaPrepSuiteTab
                examData={currentExamData}
                student={student}
                initialSubTab={cpaSuiteSubTab}
                onDownloadReport={handleDownloadCpaReport}
                isDownloadingReport={isDownloadingCpaReport}
              />
            )}

            {(activeNav === "series" ||
              activeNav === "mocks" ||
              (isCpaMode && activeNav === "chapterwise")) && (
              <TestSeriesTab
                examData={currentExamData}
                onStartTest={handleStartTest}
              />
            )}

            {activeNav === "chapterwise" && !isCpaMode && (
              <ChapterPracticeTab
                examData={currentExamData}
                onStartTest={handleStartTest}
              />
            )}

            {activeNav === "perf" && (
              <AnalyticsTab
                examData={currentExamData}
                student={student}
                onStartTest={handleStartTest}
                attempts={liveAttempts}
                onDownloadCpaReport={handleDownloadCpaReport}
                isDownloadingCpaReport={isDownloadingCpaReport}
              />
            )}

            {activeNav === "bookmarks" && (
              <MistakeNotebookTab
                examData={currentExamData}
                onStartTest={handleStartTest}
              />
            )}

            {activeNav === "purchases" && (
              <PurchasesTab examData={currentExamData} />
            )}

            {activeNav === "settings" && (
              <ProfileSettingsTab
                student={student}
                examData={currentExamData}
                availableExams={availableExams}
                cleanBackground={cleanBackground}
                onToggleCleanBackground={handleToggleCleanBackground}
                onUpdateStudent={(next) =>
                  setStudent((prev) => ({ ...prev, ...next }))
                }
                onSelectExam={handleSelectExam}
                onBackToDashboard={() => switchNav("dashboard")}
                onLogout={handleLogout}
              />
            )}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/*  MOBILE STICKY BOTTOM NAVIGATION (One-Thumb Phone UX)              */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <nav
        aria-label="Mobile dashboard navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#081326]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_-10px_rgba(20,43,80,0.12)]"
      >
        <div className="grid grid-cols-5 gap-1 max-w-lg mx-auto">
          {(isCpaMode
            ? [
                { id: "dashboard", label: "Home", icon: LayoutDashboard, fn: () => switchNav("dashboard") },
                { id: "series", label: "Series", icon: Trophy, fn: () => switchNav("series") },
                {
                  id: "ai",
                  label: "AI Gen",
                  icon: Sparkles,
                  fn: () => {
                    const sid = currentExamData.series[0]?.id;
                    if (!hasActiveEntitlement || !sid) router.push("/pricing");
                    else router.push(`/series/${sid}/ai-generator`);
                  },
                },
                { id: "perf", label: "Results", icon: TrendingUp, fn: () => switchNav("perf") },
                { id: "more", label: "Menu", icon: Menu, fn: () => setMobileOpen(true) },
              ]
            : [
                { id: "dashboard", label: "Home", icon: LayoutDashboard, fn: () => switchNav("dashboard") },
                { id: "series", label: "Mocks", icon: ClipboardCheck, fn: () => switchNav("series") },
                { id: "chapterwise", label: "Practice", icon: BookOpenCheck, fn: () => switchNav("chapterwise") },
                { id: "perf", label: "Results", icon: TrendingUp, fn: () => switchNav("perf") },
                { id: "more", label: "Menu", icon: Menu, fn: () => setMobileOpen(true) },
              ]
          ).map(({ id, label, icon: Icon, fn }) => {
            const active =
              activeNav === id || (id === "series" && activeNav === "mocks");
            return (
              <button
                key={id}
                type="button"
                onClick={fn}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-[12px] transition-colors min-h-[46px] ${
                  active
                    ? "bg-[#E5F3FC] dark:bg-[#164A83]/35 text-[#142B50] dark:text-white"
                    : "text-slate-500 dark:text-slate-400 hover:text-[#142B50]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    active ? "text-[#FF7014]" : "text-current"
                  }`}
                />
                <span className="text-[10px] font-bold leading-none">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/*  MODALS                                                            */}
      {/* ═══════════════════════════════════════════════════════════════════ */}

      {/* Support / Help Desk */}
      {supportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-[24px] max-w-md w-full max-h-[90dvh] overflow-y-auto p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <GlassIcon3D icon={Headphones} variant="blue" size="md" />
                <div>
                  <p className="text-sm font-extrabold text-[#142B50] dark:text-white">
                    ExamBoost Student Desk
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Instant candidate &amp; doubt support
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSupportOpen(false)}
                aria-label="Close support dialog"
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#142B50] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <a
              href="https://wa.me/918929989312"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-[16px] border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#142B50] dark:text-white">
                  WhatsApp Student Desk
                </p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                  Instant doubt &amp; login assistance
                </p>
              </div>
            </a>
            <a
              href="mailto:support@examboost.in"
              className="flex items-center gap-3 p-3.5 rounded-[16px] border border-[#164A83]/15 dark:border-slate-700 bg-[#F4F9FE] dark:bg-slate-800/80 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 transition-colors"
            >
              <Mail className="w-5 h-5 text-[#164A83] dark:text-sky-300 shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#142B50] dark:text-white">
                  Email: support@examboost.in
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Response within 2 hours
                </p>
              </div>
            </a>
            <div className="flex items-center gap-3 p-3.5 rounded-[16px] border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
              <Phone className="w-5 h-5 text-[#FF7014] shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#142B50] dark:text-white">
                  Helpline: +91 89299 89312
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Mon – Sat: 9:00 AM to 8:00 PM
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSupportOpen(false)}
              className="w-full py-2.5 rounded-[12px] bg-[#142B50] hover:bg-[#164A83] text-white font-bold text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Notifications */}
      {notifOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-[24px] max-w-md w-full max-h-[90dvh] overflow-y-auto p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#FF7014]" />
                <p className="font-extrabold text-sm text-[#142B50] dark:text-white">
                  Notifications
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                aria-label="Close notifications"
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#142B50] dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {liveNotifications.length === 0 ? (
              <div className="p-4 rounded-[16px] bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 text-center">
                No notifications yet. Purchase receipts, access grants, and mock reminders will appear here.
              </div>
            ) : (
              liveNotifications.slice(0, 5).map((n) => (
                <div
                  key={n.id}
                  className="p-3.5 rounded-[16px] bg-[#E5F3FC]/75 dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-xs"
                >
                  <p className="font-bold text-[#142B50] dark:text-white">
                    {n.title}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">
                    {n.message}
                  </p>
                </div>
              ))
            )}
            <button
              type="button"
              onClick={() => setNotifOpen(false)}
              className="w-full py-2.5 rounded-[12px] bg-[#142B50] hover:bg-[#164A83] text-white font-bold text-xs transition-colors"
            >
              Mark All as Read
            </button>
          </div>
        </div>
      )}
      <InstallAppGuideModal
        open={showGuide}
        deviceKind={deviceKind}
        onClose={() => setShowGuide(false)}
      />
    </div>
  );
}

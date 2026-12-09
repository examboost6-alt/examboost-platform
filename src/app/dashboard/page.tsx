"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getSupabaseClient } from "@/lib/supabaseClient";
import {
  Home,
  FileText,
  Layers,
  Sparkles,
  BarChart3,
  Bookmark,
  ShoppingBag,
  Settings,
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
  Headphones,
  LogOut,
  Mail,
  Phone,
  MessageSquare,
  ShieldCheck,
  BookOpen,
  FileQuestion,
  AlertCircle,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";

import { GlassIcon3D } from "./components/GlassIcon3D";
import OverviewTab from "./components/OverviewTab";
import TestSeriesTab from "./components/TestSeriesTab";
import ChapterPracticeTab from "./components/ChapterPracticeTab";
import AnalyticsTab from "./components/AnalyticsTab";
import MistakeNotebookTab from "./components/MistakeNotebookTab";
import PurchasesTab from "./components/PurchasesTab";
import CustomTestView from "./components/CustomTestView";
import PyqsView from "./components/PyqsView";
import { ProfileView, SupportView } from "./components/ProfileSupportViews";
import { buildLiveDashboardModel } from "./liveAdapter";
import { formatShortDate, type StudentWorkspacePayload } from "./types";
import type {
  CustomTestRecord,
  SavedBookmarkItem,
  WorkspaceKey,
} from "@/lib/studentEntitlements";

type ClassicNavTab =
  | "dashboard"
  | "series"
  | "mocks"
  | "chapterwise"
  | "ai"
  | "pyqs"
  | "perf"
  | "bookmarks"
  | "purchases";

export default function StudentDashboard() {
  const router = useRouter();

  const [authToken, setAuthToken] = useState<string | null>(null);
  const [workspaceData, setWorkspaceData] =
    useState<StudentWorkspacePayload | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [activeNav, setActiveNav] = useState<ClassicNavTab>("dashboard");
  const [selectedWsKey, setSelectedWsKey] = useState<WorkspaceKey | null>(null);
  const [examDropOpen, setExamDropOpen] = useState<boolean>(false);
  const [headerSearch, setHeaderSearch] = useState<string>("");

  // Modals
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Sync URL ?tab=
  useEffect(() => {
    if (typeof window === "undefined") return;
    const tabParam = new URLSearchParams(window.location.search).get("tab");
    if (tabParam === "test-series") {
      setActiveNav("series");
    } else if (
      tabParam &&
      [
        "dashboard",
        "series",
        "mocks",
        "chapterwise",
        "ai",
        "pyqs",
        "perf",
        "bookmarks",
        "purchases",
      ].includes(tabParam)
    ) {
      setActiveNav(tabParam as ClassicNavTab);
    }
  }, []);

  const loadWorkspace = useCallback(
    async (token: string) => {
      setIsLoading(true);
      setFetchError(null);
      try {
        const res = await fetch("/api/student/workspace", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        if (res.status === 401) {
          router.replace("/login?redirect=/dashboard");
          return;
        }
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.error || "Unable to load dashboard workspace.");
        }
        setWorkspaceData(json as StudentWorkspacePayload);
        setSelectedWsKey((prev) => {
          const wsList = json.workspaces || [];
          if (prev && wsList.some((w: any) => w.workspaceKey === prev)) return prev;
          return wsList[0]?.workspaceKey || null;
        });
      } catch (err: any) {
        setFetchError(err?.message || "Network error while loading workspace.");
      } finally {
        setIsLoading(false);
      }
    },
    [router]
  );

  // Auth & workspace fetch
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setFetchError("Authentication client unavailable.");
      setIsLoading(false);
      return;
    }

    let mounted = true;
    (async () => {
      const { data } = await supabase.auth.getSession();
      const session = data?.session;
      if (!mounted) return;
      if (!session?.access_token) {
        router.replace("/login?redirect=/dashboard");
        return;
      }
      setAuthToken(session.access_token);
      loadWorkspace(session.access_token);
    })();

    const { data: sub } = supabase.auth.onAuthStateChange(
      (_evt: unknown, session: any) => {
        if (!mounted) return;
        if (!session?.access_token) {
          router.replace("/login?redirect=/dashboard");
          return;
        }
        setAuthToken(session.access_token);
      }
    );

    return () => {
      mounted = false;
      sub?.subscription?.unsubscribe();
    };
  }, [loadWorkspace, router]);

  const activeWorkspace = useMemo(() => {
    const ws = workspaceData?.workspaces || [];
    if (ws.length === 0) return null;
    return ws.find((w) => w.workspaceKey === selectedWsKey) || ws[0];
  }, [workspaceData, selectedWsKey]);

  const liveModel = useMemo(() => {
    if (!workspaceData) return null;
    return buildLiveDashboardModel(workspaceData, activeWorkspace);
  }, [workspaceData, activeWorkspace]);

  const unreadNotifCount = useMemo(
    () => (workspaceData?.notifications || []).filter((n) => !n.read).length,
    [workspaceData]
  );

  const searchMatches = useMemo(() => {
    const q = headerSearch.trim().toLowerCase();
    if (!q || !liveModel) return [];
    const results: { type: "Mock Test" | "Chapter"; label: string; action: () => void }[] = [];

    for (const m of liveModel.mockPapers) {
      if (m.title.toLowerCase().includes(q)) {
        results.push({
          type: "Mock Test",
          label: m.title,
          action: () => {
            setHeaderSearch("");
            handleStartTest(m.id);
          },
        });
      }
      if (results.length >= 6) break;
    }

    if (results.length < 6) {
      for (const sub of liveModel.subjects) {
        for (const ch of liveModel.chaptersBySubject[sub] || []) {
          if (ch.name.toLowerCase().includes(q)) {
            results.push({
              type: "Chapter",
              label: `${sub}: ${ch.name}`,
              action: () => {
                setHeaderSearch("");
                handleStartChapterDrill(sub, ch.name);
              },
            });
          }
          if (results.length >= 6) break;
        }
        if (results.length >= 6) break;
      }
    }
    return results;
  }, [headerSearch, liveModel]);

  const handleLogout = async () => {
    const s = getSupabaseClient();
    if (s) await s.auth.signOut();
    router.push("/login");
  };

  const handleStartTest = (testId: string) => {
    if (!testId) return;
    router.push(`/test/${testId}/instructions`);
  };

  const handleStartChapterDrill = async (subject: string, chapterName: string) => {
    if (!activeWorkspace) return;
    const isMed = activeWorkspace.streamType === "Medical";
    const stream: "Engineering" | "Medical" = isMed ? "Medical" : "Engineering";

    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem(
        "aiMockParams",
        JSON.stringify({
          examType: stream,
          subject,
          selectedChapters: [chapterName],
          difficulty: "Mixed",
          questionCount: 15,
          seriesId: String(activeWorkspace.primarySeriesId),
        })
      );
    }

    if (authToken) {
      await fetch("/api/student/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          action: "save_custom_test",
          customTest: {
            id: `drill-${Date.now()}`,
            title: `${subject} · ${chapterName}`,
            workspaceKey: activeWorkspace.workspaceKey,
            examType: stream,
            subject,
            chapters: [chapterName],
            difficulty: "Mixed",
            questionCount: 15,
            durationMinutes: 20,
            createdAt: new Date().toISOString(),
          },
        }),
      }).catch(() => {});
    }

    router.push(
      `/test/${activeWorkspace.primarySeriesId}-${isMed ? "med-" : ""}ai-mock/instructions`
    );
  };

  const handleSelectWorkspace = (key: WorkspaceKey) => {
    setSelectedWsKey(key);
    setExamDropOpen(false);
  };

  const handleSaveCustomTest = async (record: CustomTestRecord) => {
    if (!authToken) return;
    const res = await fetch("/api/student/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ action: "save_custom_test", customTest: record }),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      setWorkspaceData((prev) =>
        prev ? { ...prev, customTests: json.customTests } : prev
      );
    }
  };

  const handleToggleBookmark = async (item: SavedBookmarkItem) => {
    if (!authToken) return;
    const res = await fetch("/api/student/bookmarks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ bookmark: item }),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      setWorkspaceData((prev) =>
        prev ? { ...prev, bookmarks: json.bookmarks } : prev
      );
    }
  };

  const handleRemoveBookmark = async (questionKey: string) => {
    if (!authToken) return;
    const res = await fetch(
      `/api/student/bookmarks?questionKey=${encodeURIComponent(questionKey)}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${authToken}` },
      }
    );
    const json = await res.json();
    if (res.ok && json.success) {
      setWorkspaceData((prev) =>
        prev ? { ...prev, bookmarks: json.bookmarks } : prev
      );
    }
  };

  const handleMarkNotificationsRead = async () => {
    if (!authToken || !workspaceData) {
      setNotifOpen(false);
      return;
    }
    const ids = workspaceData.notifications.map((n) => n.id);
    await fetch("/api/student/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ action: "mark_notifications_read", notificationIds: ids }),
    }).catch(() => {});

    setWorkspaceData((prev) =>
      prev
        ? {
            ...prev,
            notifications: prev.notifications.map((n) => ({ ...n, read: true })),
          }
        : prev
    );
    setNotifOpen(false);
  };

  const hasActivePurchase = Boolean(
    liveModel && liveModel.activePackages.length > 0
  );
  const canCustom = Boolean(
    activeWorkspace?.allowCustomBuilder ||
      workspaceData?.workspaces.some((w) => w.allowCustomBuilder)
  );
  const canPyqs = Boolean(
    activeWorkspace?.allowPyqs ||
      workspaceData?.workspaces.some((w) => w.allowPyqs)
  );

  // Classic Sidebar navigation items (strictly filtered by active entitlements)
  const navItems: {
    id: string;
    label: string;
    icon: LucideIcon;
    fn: () => void;
    show: boolean;
  }[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      fn: () => setActiveNav("dashboard"),
      show: true,
    },
    {
      id: "series",
      label: "My Test Series",
      icon: FileText,
      fn: () => setActiveNav("series"),
      show: true,
    },
    {
      id: "mocks",
      label: "Mock Papers",
      icon: BookOpen,
      fn: () => setActiveNav("mocks"),
      show: hasActivePurchase,
    },
    {
      id: "chapterwise",
      label: "Chapter Practice",
      icon: Layers,
      fn: () => setActiveNav("chapterwise"),
      show: hasActivePurchase,
    },
    {
      id: "ai",
      label: "AI Paper Generator",
      icon: Sparkles,
      fn: () => setActiveNav("ai"),
      show: hasActivePurchase && canCustom,
    },
    {
      id: "pyqs",
      label: "Previous Year Qs",
      icon: FileQuestion,
      fn: () => setActiveNav("pyqs"),
      show: hasActivePurchase && canPyqs,
    },
    {
      id: "perf",
      label: "Results & Analysis",
      icon: BarChart3,
      fn: () => setActiveNav("perf"),
      show: hasActivePurchase || (workspaceData?.attempts.length || 0) > 0,
    },
    {
      id: "bookmarks",
      label: "Bookmarks & Mistakes",
      icon: Bookmark,
      fn: () => setActiveNav("bookmarks"),
      show: hasActivePurchase || (workspaceData?.bookmarks.length || 0) > 0,
    },
    {
      id: "purchases",
      label: "My Purchases",
      icon: ShoppingBag,
      fn: () => setActiveNav("purchases"),
      show: true,
    },
    {
      id: "support",
      label: "Help & Support",
      icon: Headphones,
      fn: () => setSupportOpen(true),
      show: true,
    },
    {
      id: "settings",
      label: "Profile & Settings",
      icon: Settings,
      fn: () => setProfileOpen(true),
      show: true,
    },
  ];

  // Clean Loading Skeleton before auth & workspace resolve
  if (isLoading && !workspaceData) {
    return (
      <div className="min-h-screen w-full bg-[#F4F7FC] flex flex-col lg:flex-row">
        <div className="hidden lg:block w-[230px] xl:w-[240px] bg-white border-r border-slate-200 p-5 space-y-4">
          <div className="h-9 w-36 bg-slate-200 rounded-xl animate-pulse" />
          <div className="space-y-2 pt-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-9 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
        </div>
        <div className="flex-1 p-6 space-y-5">
          <div className="h-12 bg-white rounded-xl animate-pulse" />
          <div className="h-52 bg-white rounded-2xl animate-pulse" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((k) => (
              <div key={k} className="h-36 bg-white rounded-2xl animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#F4F7FC] text-slate-900 font-sans antialiased flex flex-col lg:flex-row">
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/*  SIDEBAR (Classic White Chrome + Bottom Mountain Card)             */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[230px] xl:w-[240px] bg-white border-r border-slate-200 flex flex-col h-[100dvh] transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo matching classic layout */}
        <div className="px-5 py-5 flex items-center gap-2.5 border-b border-slate-100 shrink-0">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-8 h-8 shrink-0 overflow-hidden">
              <Image
                src="/logo.png"
                alt="ExamBoost Logo"
                width={110}
                height={36}
                priority
                className="h-8 w-auto max-w-none object-contain object-left scale-[1.35] origin-left"
              />
            </div>
            <div>
              <p className="text-[15px] font-extrabold text-[#0D3875] leading-none tracking-tight">
                ExamBoost
              </p>
              <p className="text-[10px] text-slate-400 mt-1 font-medium">
                Your Exam. Our Mission.
              </p>
            </div>
          </Link>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1 no-scrollbar">
          {navItems
            .filter((item) => item.show)
            .map(({ id, label, icon: Icon, fn }) => {
              const active =
                activeNav === id ||
                (id === "series" && activeNav === "mocks" && false);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    fn();
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all text-left ${
                    active
                      ? "bg-[#104E9E] text-white shadow-xs font-semibold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? "text-white" : "text-slate-500"
                    }`}
                    strokeWidth={active ? 2.2 : 1.8}
                  />
                  <span>{label}</span>
                </button>
              );
            })}

          {workspaceData?.isAdmin && (
            <Link
              href="/admin"
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-[12px] font-bold bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100 transition-colors mt-2"
            >
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Admin Console</span>
            </Link>
          )}
        </nav>

        {/* Classic Bottom Mountain Inspiration Card */}
        <div className="p-3.5 shrink-0 mt-auto">
          <div className="relative rounded-2xl overflow-hidden h-[155px] xl:h-[185px] w-full p-3.5 xl:p-4 flex flex-col justify-start shadow-xs border border-slate-900/10">
            <Image
              src="/dashboardbottommountain.png"
              alt="Snowy mountain peaks"
              fill
              priority
              className="object-cover object-bottom"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#061533]/85 via-[#061533]/35 to-transparent pointer-events-none" />

            <div className="relative z-10">
              <p className="text-[13px] font-black text-white leading-tight tracking-tight">
                Stay Consistent
              </p>
              <p className="text-[13px] font-black text-white leading-tight tracking-tight">
                Stay Ahead
              </p>
              <div className="w-6 h-[2px] bg-amber-400 rounded-full my-2" />
              <p className="text-[11px] text-slate-200/95 leading-relaxed font-normal">
                Small steps every day
                <br />
                lead to big results.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/*  MAIN CONTENT                                                      */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div className="flex-1 min-w-0 flex flex-col lg:pl-[230px] xl:pl-[240px]">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 py-2.5 flex items-center gap-4">
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 shrink-0"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Working Global Search Bar */}
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={headerSearch}
              onChange={(e) => setHeaderSearch(e.target.value)}
              placeholder="Search mock papers, chapters..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50/80 border border-slate-200 rounded-xl placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
            />
            {searchMatches.length > 0 && (
              <div className="absolute top-11 left-0 right-0 z-40 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 space-y-1">
                {searchMatches.map((m, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={m.action}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs hover:bg-blue-50 transition-colors"
                  >
                    <span className="font-bold text-slate-800 truncate">{m.label}</span>
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full shrink-0 ml-2">
                      {m.type}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Header Items */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto shrink-0">
            <button
              type="button"
              onClick={() => setSupportOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              <Headphones className="w-3.5 h-3.5 text-blue-600" />
              Help
            </button>

            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
              )}
            </button>

            {workspaceData && (
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="flex items-center gap-2.5 pl-2 pr-1.5 py-1 rounded-full hover:bg-slate-100 transition-colors"
              >
                <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-slate-200 shrink-0 bg-[#104E9E] text-white flex items-center justify-center text-xs font-black">
                  {workspaceData.profile.avatarUrl ? (
                    <img
                      src={workspaceData.profile.avatarUrl}
                      alt={workspaceData.profile.fullName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    workspaceData.profile.fullName.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-slate-900 leading-none">
                    {workspaceData.profile.fullName}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {activeWorkspace?.examLabel || workspaceData.profile.targetExam || "Student"}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>
            )}
          </div>
        </header>

        {/* Error Recovery */}
        {fetchError && (
          <div className="mx-4 sm:mx-6 mt-4 flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-xs font-bold text-rose-800">
            <span className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {fetchError}
            </span>
            {authToken && (
              <button
                type="button"
                onClick={() => loadWorkspace(authToken)}
                className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1.5 text-white"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry
              </button>
            )}
          </div>
        )}

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-5 xl:p-6 2xl:p-8">
          <div className="max-w-[1440px] mx-auto">
            {workspaceData && liveModel && activeNav === "dashboard" && (
              <OverviewTab
                model={liveModel}
                profile={workspaceData.profile}
                workspaces={workspaceData.workspaces}
                examDropOpen={examDropOpen}
                onOpenExamDropdown={() => setExamDropOpen((v) => !v)}
                onSelectWorkspace={handleSelectWorkspace}
                onStartTest={handleStartTest}
                onStartChapterDrill={handleStartChapterDrill}
                onSelectTab={(tab) => setActiveNav(tab as ClassicNavTab)}
              />
            )}

            {workspaceData &&
              liveModel &&
              (activeNav === "series" || activeNav === "mocks") && (
                <TestSeriesTab
                  model={liveModel}
                  workspaces={workspaceData.workspaces}
                  onSelectWorkspace={handleSelectWorkspace}
                  onStartTest={handleStartTest}
                />
              )}

            {workspaceData && liveModel && activeNav === "chapterwise" && (
              <ChapterPracticeTab
                model={liveModel}
                onStartChapterDrill={handleStartChapterDrill}
                onOpenAiBuilder={() => setActiveNav("ai")}
              />
            )}

            {workspaceData && activeNav === "ai" && (
              <CustomTestView
                workspaces={workspaceData.workspaces}
                activeWorkspace={activeWorkspace}
                customTests={workspaceData.customTests}
                onSaveCustomTest={handleSaveCustomTest}
              />
            )}

            {workspaceData && activeNav === "pyqs" && (
              <PyqsView
                workspaces={workspaceData.workspaces}
                activeWorkspace={activeWorkspace}
                bookmarks={workspaceData.bookmarks}
                onToggleBookmark={handleToggleBookmark}
              />
            )}

            {workspaceData && liveModel && activeNav === "perf" && (
              <AnalyticsTab model={liveModel} onStartTest={handleStartTest} />
            )}

            {workspaceData && liveModel && activeNav === "bookmarks" && (
              <MistakeNotebookTab
                model={liveModel}
                onRemoveBookmark={handleRemoveBookmark}
              />
            )}

            {workspaceData && liveModel && activeNav === "purchases" && (
              <PurchasesTab model={liveModel} profile={workspaceData.profile} />
            )}
          </div>
        </main>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/*  MODALS (Support, Notifications, Full Editable Profile)            */}
      {/* ═══════════════════════════════════════════════════════════════════ */}

      {/* Support / Help Desk Modal (Direct Channels + Real Ticket Submission) */}
      {supportOpen && workspaceData && authToken && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-slate-100 space-y-5 relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <GlassIcon3D icon={Headphones} variant="blue" size="md" />
                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    ExamBoost Student Help &amp; Support
                  </p>
                  <p className="text-xs text-slate-500">
                    WhatsApp, phone, email, and live ticket tracking
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSupportOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="https://wa.me/918929989312"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-2xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">WhatsApp Desk</p>
                  <p className="text-[10px] text-emerald-700">+91 89299 89312</p>
                </div>
              </a>
              <a
                href="mailto:support@examboost.com"
                className="flex items-center gap-2.5 p-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">support@examboost.com</p>
                  <p className="text-[10px] text-slate-500">Account &amp; Tests</p>
                </div>
              </a>
              <div className="flex items-center gap-2.5 p-3 rounded-2xl border border-slate-200 bg-slate-50">
                <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">+91 89299 89312</p>
                  <p className="text-[10px] text-slate-500">Mon–Sat · 9am–8pm</p>
                </div>
              </div>
            </div>

            <SupportView
              tickets={workspaceData.supportTickets}
              authToken={authToken}
              onRefreshWorkspace={() => loadWorkspace(authToken)}
            />
          </div>
        </div>
      )}

      {/* Real Notifications Modal */}
      {notifOpen && workspaceData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <p className="font-extrabold text-sm text-slate-900">
                  Notifications ({workspaceData.notifications.length})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto">
              {workspaceData.notifications.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">
                  No new notifications right now.
                </p>
              ) : (
                workspaceData.notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3.5 rounded-2xl border text-xs ${
                      n.read
                        ? "bg-slate-50 border-slate-200"
                        : "bg-blue-50 border-blue-100"
                    }`}
                  >
                    <p className="font-bold text-slate-900">{n.title}</p>
                    <p className="text-slate-600 mt-1">{n.message}</p>
                    <span className="text-[10px] text-slate-400 mt-2 block">
                      {formatShortDate(n.createdAt)}
                    </span>
                  </div>
                ))
              )}
            </div>

            <button
              type="button"
              onClick={handleMarkNotificationsRead}
              className="w-full py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              Mark All as Read
            </button>
          </div>
        </div>
      )}

      {/* Interactive Profile, Photo, Password & Orders Modal */}
      {profileOpen && workspaceData && authToken && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-slate-100 space-y-5 relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <p className="font-extrabold text-sm text-slate-900">
                Student Profile, Security &amp; Orders
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <ProfileView
              profile={workspaceData.profile}
              packages={workspaceData.packages}
              authToken={authToken}
              onRefreshWorkspace={() => loadWorkspace(authToken)}
              onNavigateSupport={() => {
                setProfileOpen(false);
                setSupportOpen(true);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

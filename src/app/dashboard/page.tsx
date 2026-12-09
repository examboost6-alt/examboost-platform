"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  AlertCircle,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronRight,
  FileQuestion,
  HeadphonesIcon,
  History,
  Home,
  Layers,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  WifiOff,
  X,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabaseClient";
import type {
  CustomTestRecord,
  SavedBookmarkItem,
  WorkspaceKey,
} from "@/lib/studentEntitlements";
import { type DashboardNavId, type StudentWorkspacePayload } from "./types";
import OverviewView from "./components/OverviewView";
import MyTestSeriesView from "./components/MyTestSeriesView";
import MockTestsView from "./components/MockTestsView";
import PyqsView from "./components/PyqsView";
import CustomTestView from "./components/CustomTestView";
import AnalyticsView from "./components/AnalyticsView";
import HistoryView from "./components/HistoryView";
import BookmarksView from "./components/BookmarksView";
import NotificationsView from "./components/NotificationsView";
import { ProfileView, SupportView } from "./components/ProfileSupportViews";

const TAB_LABELS: Record<DashboardNavId, string> = {
  overview: "Overview",
  series: "My Test Series",
  mocks: "Mock Tests",
  pyqs: "Previous Year Questions",
  custom: "Custom Test",
  analytics: "Performance Analytics",
  history: "Test History",
  bookmarks: "Bookmarks",
  notifications: "Notifications",
  profile: "My Profile",
  support: "Help & Support",
};

export default function StudentDashboardPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const [authToken, setAuthToken] = useState<string | null>(null);
  const [workspaceData, setWorkspaceData] = useState<StudentWorkspacePayload | null>(
    null
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(false);

  const [activeNav, setActiveNav] = useState<DashboardNavId>("overview");
  const [activeWsKey, setActiveWsKey] = useState<WorkspaceKey | null>(null);
  const [globalSearch, setGlobalSearch] = useState<string>("");

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [wsDropdownOpen, setWsDropdownOpen] = useState<boolean>(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState<boolean>(false);

  // Sync URL ?tab=...
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab === "purchases" || tab === "test-series" || tab === "series") {
      setActiveNav("series");
    } else if (
      tab &&
      tab in TAB_LABELS
    ) {
      setActiveNav(tab as DashboardNavId);
    }
  }, []);

  // Offline / online network monitoring
  useEffect(() => {
    if (typeof window === "undefined") return;
    const syncOnline = () => setIsOffline(!navigator.onLine);
    syncOnline();
    window.addEventListener("online", syncOnline);
    window.addEventListener("offline", syncOnline);
    return () => {
      window.removeEventListener("online", syncOnline);
      window.removeEventListener("offline", syncOnline);
    };
  }, []);

  const loadWorkspace = useCallback(async (token: string) => {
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
        throw new Error(json.error || "Unable to load student workspace.");
      }
      setWorkspaceData(json as StudentWorkspacePayload);
      setActiveWsKey((prev) => {
        const wsList = json.workspaces || [];
        if (prev && wsList.some((w: any) => w.workspaceKey === prev)) return prev;
        return wsList[0]?.workspaceKey || null;
      });
    } catch (err: any) {
      setFetchError(err?.message || "Failed to load dashboard.");
    } finally {
      setIsLoading(false);
    }
  }, [router]);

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

    const { data: sub } = supabase.auth.onAuthStateChange((_evt: unknown, session: any) => {
      if (!mounted) return;
      if (!session?.access_token) {
        router.replace("/login?redirect=/dashboard");
        return;
      }
      setAuthToken(session.access_token);
    });

    return () => {
      mounted = false;
      sub?.subscription?.unsubscribe();
    };
  }, [loadWorkspace, router]);

  const activeWorkspace = useMemo(() => {
    const ws = workspaceData?.workspaces || [];
    if (ws.length === 0) return null;
    return ws.find((w) => w.workspaceKey === activeWsKey) || ws[0];
  }, [workspaceData, activeWsKey]);

  // Entitlement-driven module visibility (Rule 2 & Rule 3)
  const hasAnyActivePurchase = useMemo(
    () => (workspaceData?.packages || []).some((p) => p.isActive),
    [workspaceData]
  );
  const canAccessPyqs = useMemo(
    () => Boolean(activeWorkspace?.allowPyqs || workspaceData?.workspaces.some((w) => w.allowPyqs)),
    [activeWorkspace, workspaceData]
  );
  const canAccessCustom = useMemo(
    () =>
      Boolean(
        activeWorkspace?.allowCustomBuilder ||
          workspaceData?.workspaces.some((w) => w.allowCustomBuilder)
      ),
    [activeWorkspace, workspaceData]
  );

  const unreadNotifCount = useMemo(
    () => (workspaceData?.notifications || []).filter((n) => !n.read).length,
    [workspaceData]
  );

  const navItems = useMemo(() => {
    const items: {
      id: DashboardNavId;
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      badge?: number;
      show: boolean;
    }[] = [
      { id: "overview", label: "Overview", icon: Home, show: true },
      { id: "series", label: "My Test Series", icon: Layers, show: true },
      { id: "mocks", label: "Mock Tests", icon: BookOpen, show: hasAnyActivePurchase },
      {
        id: "pyqs",
        label: "Previous Year Questions",
        icon: FileQuestion,
        show: hasAnyActivePurchase && canAccessPyqs,
      },
      {
        id: "custom",
        label: "Custom Test",
        icon: Sparkles,
        show: hasAnyActivePurchase && canAccessCustom,
      },
      {
        id: "analytics",
        label: "Performance Analytics",
        icon: BarChart3,
        show: hasAnyActivePurchase,
      },
      {
        id: "history",
        label: "Test History",
        icon: History,
        show: hasAnyActivePurchase || (workspaceData?.attempts.length || 0) > 0,
      },
      {
        id: "bookmarks",
        label: "Bookmarks",
        icon: Bookmark,
        show: hasAnyActivePurchase || (workspaceData?.bookmarks.length || 0) > 0,
      },
      {
        id: "notifications",
        label: "Notifications",
        icon: Bell,
        badge: unreadNotifCount,
        show: true,
      },
      { id: "profile", label: "My Profile", icon: User, show: true },
      { id: "support", label: "Help & Support", icon: HeadphonesIcon, show: true },
    ];
    return items.filter((i) => i.show);
  }, [
    hasAnyActivePurchase,
    canAccessPyqs,
    canAccessCustom,
    workspaceData?.attempts.length,
    workspaceData?.bookmarks.length,
    unreadNotifCount,
  ]);

  const handleNavigate = (tab: DashboardNavId) => {
    setActiveNav(tab);
    setMobileDrawerOpen(false);
    if (typeof window !== "undefined") {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set("tab", tab);
      window.history.replaceState({}, "", nextUrl.toString());
    }
  };

  const handleLogout = async () => {
    const supabase = getSupabaseClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/login");
  };

  const handleStartTest = (testId: string) => {
    if (!testId) return;
    router.push(`/test/${testId}/instructions`);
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

  const handleMarkAllRead = async () => {
    if (!authToken || !workspaceData) return;
    const ids = workspaceData.notifications.map((n) => n.id);
    const res = await fetch("/api/student/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ action: "mark_notifications_read", notificationIds: ids }),
    });
    if (res.ok) {
      setWorkspaceData((prev) =>
        prev
          ? {
              ...prev,
              notifications: prev.notifications.map((n) => ({ ...n, read: true })),
            }
          : prev
      );
    }
  };

  // Loading Skeleton
  if (isLoading && !workspaceData) {
    return (
      <div className="min-h-screen bg-[#F6F8FC] dark:bg-slate-950 flex">
        <div className="hidden lg:block w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="h-9 w-36 rounded-xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          <div className="space-y-2 pt-4">
            {[1, 2, 3, 4, 5, 6].map((k) => (
              <div
                key={k}
                className="h-9 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse"
              />
            ))}
          </div>
        </div>
        <div className="flex-1 p-6 sm:p-8 space-y-6">
          <div className="h-14 rounded-2xl bg-white dark:bg-slate-900 animate-pulse" />
          <div className="h-36 rounded-3xl bg-white dark:bg-slate-900 animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-28 rounded-2xl bg-white dark:bg-slate-900 animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#F6F8FC] dark:bg-slate-950 text-[#102C63] dark:text-slate-100 flex">
      {/* ================================================================= */}
      {/* LEFT SIDEBAR (COLLAPSIBLE ON DESKTOP, DRAWER ON MOBILE)           */}
      {/* ================================================================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-200 ${
          sidebarCollapsed ? "lg:w-20" : "lg:w-64"
        } w-64 ${
          mobileDrawerOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Sidebar Top Brand & Collapse Toggle */}
        <div className="flex h-16 items-center justify-between border-b border-slate-100 dark:border-slate-800 px-4 shrink-0">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-[#EAF4FF] p-1">
              <Image
                src="/logo.png"
                alt="ExamBoost Logo"
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-black tracking-tight text-[#102C63] dark:text-white">
                  ExamBoost
                </p>
                <p className="text-[10px] font-semibold text-slate-400">
                  Student Workspace
                </p>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#102C63]"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileDrawerOpen(false)}
            aria-label="Close menu"
            className="lg:hidden rounded-lg p-1 text-slate-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map(({ id, label, icon: Icon, badge }) => {
            const isActive = activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavigate(id)}
                title={sidebarCollapsed ? label : undefined}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition-colors ${
                  isActive
                    ? "bg-[#102C63] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:bg-[#EAF4FF]/70 dark:hover:bg-slate-800 hover:text-[#102C63]"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-[#FF6B16]" : "text-slate-500 dark:text-slate-400"
                    }`}
                  />
                  {!sidebarCollapsed && <span className="truncate">{label}</span>}
                </span>
                {!sidebarCollapsed && badge && badge > 0 ? (
                  <span className="rounded-full bg-[#FF6B16] px-1.5 py-0.5 text-[10px] font-black text-white">
                    {badge}
                  </span>
                ) : null}
              </button>
            );
          })}

          {workspaceData?.isAdmin && (
            <Link
              href="/admin"
              className="mt-3 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs font-bold text-amber-800 hover:bg-amber-100"
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-amber-600" />
              {!sidebarCollapsed && <span>Admin Console</span>}
            </Link>
          )}
        </nav>

        {/* Bottom Sidebar: Mini Profile + Settings + Logout */}
        <div className="border-t border-slate-100 dark:border-slate-800 p-3 space-y-2 shrink-0">
          {workspaceData && !sidebarCollapsed && (
            <div className="flex items-center gap-2.5 rounded-xl bg-[#F6F8FC] dark:bg-slate-800/70 p-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#102C63] text-xs font-black text-white">
                {workspaceData.profile.avatarUrl ? (
                  <img
                    src={workspaceData.profile.avatarUrl}
                    alt={workspaceData.profile.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  workspaceData.profile.fullName.charAt(0).toUpperCase()
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-extrabold text-[#102C63] dark:text-white">
                  {workspaceData.profile.fullName}
                </p>
                <p className="truncate text-[10px] text-slate-500">
                  {workspaceData.profile.email}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleNavigate("profile")}
              title="Settings"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Settings className="h-3.5 w-3.5" />
              {!sidebarCollapsed && <span>Settings</span>}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/70 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              {!sidebarCollapsed && <span>Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#081529]/50 lg:hidden"
          onClick={() => setMobileDrawerOpen(false)}
        />
      )}

      {/* ================================================================= */}
      {/* MAIN CONTENT SHELL                                                */}
      {/* ================================================================= */}
      <div
        className={`flex min-w-0 flex-1 flex-col transition-all duration-200 pb-20 lg:pb-6 ${
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        {/* TOP HEADER */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-4 sm:px-6 backdrop-blur-sm">
          {/* Left: Mobile Trigger + Title & Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <div className="hidden sm:flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <span>Dashboard</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-[#FF6B16]">{TAB_LABELS[activeNav]}</span>
              </div>
              <h1 className="truncate text-sm font-black text-[#102C63] dark:text-white sm:text-base">
                {TAB_LABELS[activeNav]}
              </h1>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search (Global Dashboard Filter) */}
            <div className="relative hidden md:block w-56 lg:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => {
                  setGlobalSearch(e.target.value);
                  if (e.target.value && activeNav === "overview" && hasAnyActivePurchase) {
                    handleNavigate("mocks");
                  }
                }}
                placeholder="Search mocks, history..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F6F8FC] dark:bg-slate-800 py-2 pr-3 pl-9 text-xs font-medium text-[#102C63] dark:text-white outline-none focus:border-[#102C63]"
              />
            </div>

            {/* Authorized Exam Switcher (shows ONLY owned exam workspaces) */}
            {workspaceData && workspaceData.workspaces.length > 0 && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setWsDropdownOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#EAF4FF]/70 dark:bg-slate-800 px-3 py-2 text-xs font-extrabold text-[#102C63] dark:text-white"
                >
                  <span className="max-w-[110px] truncate">
                    {activeWorkspace?.examLabel || "Workspace"}
                  </span>
                  {workspaceData.workspaces.length > 1 && (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>

                {wsDropdownOpen && workspaceData.workspaces.length > 1 && (
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl z-40">
                    {workspaceData.workspaces.map((ws) => (
                      <button
                        key={ws.workspaceKey}
                        type="button"
                        onClick={() => {
                          setActiveWsKey(ws.workspaceKey);
                          setWsDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-bold ${
                          ws.workspaceKey === activeWorkspace?.workspaceKey
                            ? "bg-[#102C63] text-white"
                            : "text-[#102C63] hover:bg-[#EAF4FF]"
                        }`}
                      >
                        <span>{ws.examLabel}</span>
                        <span className="text-[10px] opacity-80">{ws.planTier}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Notifications Bell */}
            <button
              type="button"
              onClick={() => handleNavigate("notifications")}
              aria-label="Open notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Bell className="h-4 w-4" />
              {unreadNotifCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF6B16] text-[9px] font-black text-white">
                  {unreadNotifCount}
                </span>
              )}
            </button>

            {/* Profile Dropdown */}
            {workspaceData && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((o) => !o)}
                  aria-label="Open profile menu"
                  className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-[#102C63] text-xs font-black text-white"
                >
                  {workspaceData.profile.avatarUrl ? (
                    <img
                      src={workspaceData.profile.avatarUrl}
                      alt={workspaceData.profile.fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    workspaceData.profile.fullName.charAt(0).toUpperCase()
                  )}
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl z-40 text-xs">
                    <div className="border-b border-slate-100 px-3 py-2">
                      <p className="truncate font-extrabold text-[#102C63]">
                        {workspaceData.profile.fullName}
                      </p>
                      <p className="truncate text-[10px] text-slate-400">
                        {workspaceData.profile.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        handleNavigate("profile");
                      }}
                      className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <User className="h-3.5 w-3.5" />
                      My Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        handleNavigate("support");
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <HeadphonesIcon className="h-3.5 w-3.5" />
                      Help &amp; Support
                    </button>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 font-bold text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Offline / Error Banners */}
        {isOffline && (
          <div className="mx-4 mt-4 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-bold text-amber-900 sm:mx-6">
            <WifiOff className="h-4 w-4 shrink-0" />
            Offline mode detected — test answers continue saving locally until your
            connection returns.
          </div>
        )}

        {fetchError && (
          <div className="mx-4 mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-xs font-bold text-rose-900 sm:mx-6">
            <span className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {fetchError}
            </span>
            {authToken && (
              <button
                type="button"
                onClick={() => loadWorkspace(authToken)}
                className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1.5 text-white"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry
              </button>
            )}
          </div>
        )}

        {/* MAIN VIEW BODY */}
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          {workspaceData && activeNav === "overview" && (
            <OverviewView
              profile={workspaceData.profile}
              activeWorkspace={activeWorkspace}
              packages={workspaceData.packages}
              attempts={workspaceData.attempts}
              bookmarks={workspaceData.bookmarks}
              inProgressTests={workspaceData.inProgressTests}
              onNavigate={handleNavigate}
              onStartTest={handleStartTest}
            />
          )}

          {workspaceData && activeNav === "series" && (
            <MyTestSeriesView
              packages={workspaceData.packages}
              onOpenWorkspace={(wsKey, tab) => {
                setActiveWsKey(wsKey);
                handleNavigate(tab || "mocks");
              }}
            />
          )}

          {workspaceData && activeNav === "mocks" && (
            <MockTestsView
              workspaces={workspaceData.workspaces}
              activeWorkspace={activeWorkspace}
              attempts={workspaceData.attempts}
              inProgressTests={workspaceData.inProgressTests}
              globalSearch={globalSearch}
              onSelectWorkspace={(k) => setActiveWsKey(k)}
              onStartTest={handleStartTest}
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

          {workspaceData && activeNav === "custom" && (
            <CustomTestView
              workspaces={workspaceData.workspaces}
              activeWorkspace={activeWorkspace}
              customTests={workspaceData.customTests}
              onSaveCustomTest={handleSaveCustomTest}
            />
          )}

          {workspaceData && activeNav === "analytics" && (
            <AnalyticsView
              activeWorkspace={activeWorkspace}
              attempts={workspaceData.attempts}
              onNavigate={handleNavigate}
            />
          )}

          {workspaceData && activeNav === "history" && (
            <HistoryView
              attempts={workspaceData.attempts}
              workspaces={workspaceData.workspaces}
              globalSearch={globalSearch}
            />
          )}

          {workspaceData && activeNav === "bookmarks" && (
            <BookmarksView
              bookmarks={workspaceData.bookmarks}
              globalSearch={globalSearch}
              onRemoveBookmark={handleRemoveBookmark}
            />
          )}

          {workspaceData && activeNav === "notifications" && (
            <NotificationsView
              notifications={workspaceData.notifications}
              onMarkAllRead={handleMarkAllRead}
            />
          )}

          {workspaceData && activeNav === "profile" && authToken && (
            <ProfileView
              profile={workspaceData.profile}
              packages={workspaceData.packages}
              authToken={authToken}
              onRefreshWorkspace={() => loadWorkspace(authToken)}
              onNavigateSupport={() => handleNavigate("support")}
            />
          )}

          {workspaceData && activeNav === "support" && authToken && (
            <SupportView
              tickets={workspaceData.supportTickets}
              authToken={authToken}
              onRefreshWorkspace={() => loadWorkspace(authToken)}
            />
          )}
        </main>
      </div>

      {/* ================================================================= */}
      {/* MOBILE BOTTOM NAVIGATION                                          */}
      {/* ================================================================= */}
      <nav className="fixed right-0 bottom-0 left-0 z-30 flex items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 lg:hidden">
        {(
          [
            { id: "overview", label: "Overview", icon: Home },
            { id: "series", label: "Series", icon: Layers },
            ...(hasAnyActivePurchase
              ? [
                  { id: "mocks" as DashboardNavId, label: "Mocks", icon: BookOpen },
                  { id: "analytics" as DashboardNavId, label: "Analytics", icon: BarChart3 },
                ]
              : []),
            { id: "profile", label: "Profile", icon: User },
          ] as {
            id: DashboardNavId;
            label: string;
            icon: React.ComponentType<{ className?: string }>;
          }[]
        )
          .slice(0, 5)
          .map(({ id, label, icon: Icon }) => {
            const active = activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavigate(id)}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-bold ${
                  active ? "text-[#FF6B16]" : "text-slate-500"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
      </nav>
    </div>
  );
}

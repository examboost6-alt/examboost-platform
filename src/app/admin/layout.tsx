"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { getSupabaseClient } from "@/lib/supabaseClient";
import LiveVisitorNotifier from "@/components/LiveVisitorNotifier";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CreditCard,
  Settings,
  Menu,
  X,
  Sun,
  Moon,
  LogOut,
  Search,
  TrendingUp,
  FileText,
  Unlock,
  Ticket,
  MessageSquare,
  BarChart,
  Mail,
  Briefcase,
  FileCheck,
  Activity,
  UploadCloud,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

interface SidebarGroup {
  group: string;
  items: {
    href: string;
    label: string;
    keywords: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[];
}

const sidebarGroups: SidebarGroup[] = [
  {
    group: "Command Center",
    items: [
      { href: "/admin", label: "Dashboard", keywords: "overview home kpis metrics", icon: LayoutDashboard },
      { href: "/admin/analytics", label: "Live Analytics", keywords: "traffic views visitors geo devices", icon: Activity, badge: "LIVE" },
      { href: "/admin/reports", label: "Reports & Exports", keywords: "reports revenue test performance csv", icon: BarChart },
    ],
  },
  {
    group: "Students & Access",
    items: [
      { href: "/admin/users", label: "Users & Accounts", keywords: "accounts ban role status", icon: Users },
      { href: "/admin/students", label: "Students & Visitors", keywords: "profiles guests activity timeline", icon: Users },
      { href: "/admin/admissions", label: "Admissions", keywords: "onboarding verification photos", icon: FileCheck },
      { href: "/admin/access", label: "Free Access & Grants", keywords: "grant unlock demo all access", icon: Unlock },
    ],
  },
  {
    group: "Catalog & Revenue",
    items: [
      { href: "/admin/tests", label: "Test Series Catalog", keywords: "jee neet cpa cma cia ea upsc ssc", icon: BookOpen },
      { href: "/admin/tests/upload", label: "Upload Test JSON", keywords: "upload import json questions", icon: UploadCloud },
      { href: "/admin/finances", label: "Finances & Sales", keywords: "purchases razorpay revenue orders", icon: CreditCard },
    ],
  },
  {
    group: "Engagement & Tools",
    items: [
      { href: "/admin/contacts", label: "Contact Messages", keywords: "inquiries messages inbox support", icon: Mail },
      { href: "/admin/support", label: "Student Doubts", keywords: "tickets doubts helpdesk", icon: MessageSquare },
      { href: "/admin/blogs", label: "Blogs & Content", keywords: "posts articles news", icon: FileText },
      { href: "/admin/coupons", label: "Coupons & Offers", keywords: "discounts promo codes", icon: Ticket },
      { href: "/admin/jobs", label: "Job Applications", keywords: "careers hiring", icon: Briefcase },
      { href: "/admin/settings", label: "Settings", keywords: "config preferences", icon: Settings },
    ],
  },
];

const allNavItems = sidebarGroups.flatMap((g) => g.items);

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [navSearch, setNavSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [adminEmail, setAdminEmail] = useState("admin@examboost.in");
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let cancelled = false;

    const checkAdmin = async () => {
      const { data } = await supabase.auth.getSession();
      const session = data.session;

      if (!session) {
        if (!cancelled) {
          router.replace("/login");
        }
        return;
      }

      const adminEmails = [
        "harshbudhauliya892@gmail.com",
        "pokicrazyyz@gmail.com",
      ];
      const emailLower = (session.user.email || "").toLowerCase();
      const isExplicitAdmin = Boolean(emailLower && adminEmails.includes(emailLower));

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .maybeSingle();

      const role = (profile as { role?: string } | null)?.role;

      if (!isExplicitAdmin && (error || !role || role !== "admin")) {
        if (!cancelled) {
          router.replace("/dashboard");
        }
        return;
      }

      if (isExplicitAdmin && role !== "admin") {
        supabase.from("profiles").update({ role: "admin" }).eq("id", session.user.id);
      }

      if (!cancelled) {
        if (session.user.email) setAdminEmail(session.user.email);
        setAuthChecked(true);
      }
    };

    checkAdmin();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const searchResults = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    if (!q) return [];
    return allNavItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.href.toLowerCase().includes(q)
    );
  }, [navSearch]);

  const onLogout = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    router.replace("/login");
  };

  const closeMobileSidebar = () => setMobileSidebarOpen(false);

  if (!authChecked) return null;

  const isExpanded = sidebarOpen || mobileSidebarOpen;

  return (
    <div className="h-[100dvh] w-full bg-slate-50 dark:bg-[#020813] text-slate-900 dark:text-slate-100 font-sans flex overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobileSidebar}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isExpanded ? 280 : 80,
          x: mobileSidebarOpen
            ? 0
            : !sidebarOpen && typeof window !== "undefined" && window.innerWidth < 1024
              ? -280
              : 0,
        }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className={`fixed lg:relative z-50 h-full bg-secondary border-r border-[#193264] shadow-2xl flex flex-col shrink-0 ${!mobileSidebarOpen ? "max-lg:-translate-x-full" : ""}`}
      >
        <div className="h-20 flex items-center px-6 border-b border-[#193264] shrink-0 justify-between">
          <Link
            href="/admin"
            className="flex items-center gap-3 overflow-hidden whitespace-nowrap"
            onClick={closeMobileSidebar}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shrink-0 shadow-lg shadow-primary/30">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            {isExpanded && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="leading-tight">
                <span className="font-black text-xl tracking-tight text-white block">
                  Admin<span className="text-accent">Panel</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  ExamBoost Control
                </span>
              </motion.div>
            )}
          </Link>
          <button
            aria-label="Close sidebar"
            className="lg:hidden text-slate-400 hover:text-white"
            onClick={closeMobileSidebar}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-5 custom-scrollbar-dark">
          {sidebarGroups.map((group) => (
            <div key={group.group} className="flex flex-col gap-1">
              {isExpanded && (
                <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400/80">
                  {group.group}
                </div>
              )}
              {group.items.map((link) => {
                const isActive =
                  link.href === "/admin"
                    ? pathname === "/admin"
                    : link.href === "/admin/tests"
                      ? pathname === "/admin/tests"
                      : pathname === link.href || pathname.startsWith(link.href + "/");
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileSidebar}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                      isActive
                        ? "bg-[#142d5e] text-white shadow-inner"
                        : "text-slate-300/85 hover:bg-[#142d5e]/50 hover:text-white"
                    }`}
                    title={!isExpanded ? link.label : undefined}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`relative flex items-center justify-center shrink-0 ${
                          isActive ? "text-accent" : "text-slate-400 group-hover:text-accent"
                        } transition-colors`}
                      >
                        <Icon className="w-[18px] h-[18px] shrink-0" />
                        {isActive && (
                          <div className="absolute inset-0 bg-accent/20 blur-md rounded-full" />
                        )}
                      </div>
                      {isExpanded && (
                        <span className="font-semibold text-[13px] tracking-wide truncate">
                          {link.label}
                        </span>
                      )}
                    </div>
                    {isExpanded && link.badge && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-extrabold tracking-wider shrink-0">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-[#193264] shrink-0 bg-[#0c1a3b]">
          <button
            onClick={onLogout}
            className="flex items-center gap-3 px-4 py-2.5 w-full rounded-xl text-slate-400 hover:bg-rose-500/10 hover:text-rose-400 transition-colors justify-start"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {isExpanded && <span className="font-semibold text-sm tracking-wide">Secure Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden bg-slate-50 dark:bg-[#020617]">
        {/* Header */}
        <header className="h-20 bg-white/90 dark:bg-[#0f172a]/90 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800/60 flex items-center justify-between px-4 sm:px-6 lg:px-10 shrink-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              aria-label="Toggle sidebar"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileSidebarOpen(true);
                } else {
                  setSidebarOpen(!sidebarOpen);
                }
              }}
              className="p-2.5 -ml-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="hidden md:flex items-center relative group">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                value={navSearch}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setNavSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchResults.length > 0) {
                    router.push(searchResults[0].href);
                    setNavSearch("");
                  }
                }}
                placeholder="Jump to module (Finances, CPA, Access, Contacts...)"
                className="pl-11 pr-4 py-2.5 w-72 lg:w-96 bg-slate-100 dark:bg-[#050b1a] border border-transparent focus:border-primary/30 dark:focus:border-primary/50 focus:bg-white dark:focus:bg-[#020617] focus:ring-4 focus:ring-primary/10 rounded-full text-sm font-medium outline-none transition-all"
              />
              {searchFocused && navSearch.trim().length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden z-50">
                  {searchResults.length > 0 ? (
                    <div className="py-1.5 max-h-72 overflow-y-auto">
                      {searchResults.map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.href}
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              router.push(item.href);
                              setNavSearch("");
                              setSearchFocused(false);
                            }}
                            className="w-full px-4 py-2.5 flex items-center justify-between text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          >
                            <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100">
                              <Icon className="w-4 h-4 text-primary" />
                              {item.label}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="px-4 py-3 text-xs font-medium text-slate-500">
                      No matching admin section found.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
            >
              <span>View Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            {mounted && (
              <button
                aria-label="Toggle theme"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}
            <LiveVisitorNotifier />
            <div
              title={adminEmail}
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-blue-500 text-white flex items-center justify-center font-black text-base shadow-md shadow-primary/20 border-2 border-white dark:border-slate-800"
            >
              {adminEmail.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto px-4 py-8 lg:p-10">
          <div className="max-w-[1600px] mx-auto w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}

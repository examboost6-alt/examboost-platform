"use client";

import React, { useState, useEffect } from "react";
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
  ChevronRight,
  GraduationCap,
  Menu,
  X,
  HelpCircle,
  Headphones,
  LogOut,
  Mail,
  Phone,
  MessageSquare,
  ShieldCheck,
  BookOpen,
} from "lucide-react";

import { GlassIcon3D } from "./components/GlassIcon3D";
import OverviewTab from "./components/OverviewTab";
import TestSeriesTab from "./components/TestSeriesTab";
import ChapterPracticeTab from "./components/ChapterPracticeTab";
import AnalyticsTab from "./components/AnalyticsTab";
import MistakeNotebookTab from "./components/MistakeNotebookTab";
import PurchasesTab from "./components/PurchasesTab";
import { EXAM_DATA, ExamData } from "./dashboardData";

export default function StudentDashboard() {
  const router = useRouter();

  // Navigation states
  const [activeNav, setActiveNav] = useState<string>("dashboard");
  const [selectedExamKey, setSelectedExamKey] = useState<string>("JEE Main 2027");
  const [examDropOpen, setExamDropOpen] = useState(false);

  // Modals
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Student Profile
  const [student, setStudent] = useState({
    name: "Aarav Sharma",
    email: "aarav@examboost.in",
    targetExam: "JEE Main 2027",
  });

  const availableExams = Object.keys(EXAM_DATA);
  const currentExamData: ExamData =
    EXAM_DATA[selectedExamKey] || EXAM_DATA["JEE Main 2027"];

  // Fetch Supabase session and user details
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const supabase = getSupabaseClient();
        if (!supabase) return;
        const { data } = await supabase.auth.getSession();
        if (!data?.session?.user) return;
        const user = data.session.user;
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (!mounted) return;
        const adminEmails = [
          "harshbudhauliya892@gmail.com",
          "pokicrazyyz@gmail.com",
        ];
        setIsAdmin(
          profile?.role === "admin" ||
            Boolean(user.email && adminEmails.includes(user.email.toLowerCase()))
        );

        const fetchedExam =
          profile?.target_exam ||
          (availableExams.includes(user.user_metadata?.target_exam)
            ? user.user_metadata.target_exam
            : "JEE Main 2027");

        if (availableExams.includes(fetchedExam)) {
          setSelectedExamKey(fetchedExam);
        }

        setStudent({
          name:
            profile?.full_name ||
            profile?.name ||
            user.user_metadata?.full_name ||
            "Aarav Sharma",
          email: user.email || "aarav@examboost.in",
          targetExam: fetchedExam,
        });
      } catch (_) {}
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handleLogout = async () => {
    const s = getSupabaseClient();
    if (s) await s.auth.signOut();
    router.push("/login");
  };

  const handleStartTest = (id?: string) => {
    const testId = id || currentExamData.nextMock.id || "mock-eng-1-test-5";
    router.push(`/test/${testId}/instructions`);
  };

  const handleSelectExam = (examName: string) => {
    setSelectedExamKey(examName);
    setStudent((s) => ({ ...s, targetExam: examName }));
    setExamDropOpen(false);
  };

  // Sidebar navigation items
  const navItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      fn: () => setActiveNav("dashboard"),
    },
    {
      id: "series",
      label: "My Test Series",
      icon: FileText,
      fn: () => setActiveNav("series"),
    },
    {
      id: "mocks",
      label: "Mock Papers",
      icon: BookOpen,
      fn: () => setActiveNav("mocks"),
    },
    {
      id: "chapterwise",
      label: "Chapter Practice",
      icon: Layers,
      fn: () => setActiveNav("chapterwise"),
    },
    {
      id: "ai",
      label: "AI Paper Generator",
      icon: Sparkles,
      fn: () =>
        router.push(
          `/series/${currentExamData.series[0]?.id || "mock-eng-1"}/ai-generator`
        ),
    },
    {
      id: "perf",
      label: "Results & Analysis",
      icon: BarChart3,
      fn: () => setActiveNav("perf"),
    },
    {
      id: "bookmarks",
      label: "Bookmarks & Mistakes",
      icon: Bookmark,
      fn: () => setActiveNav("bookmarks"),
    },
    {
      id: "purchases",
      label: "My Purchases",
      icon: ShoppingBag,
      fn: () => setActiveNav("purchases"),
    },
    {
      id: "settings",
      label: "Profile & Settings",
      icon: Settings,
      fn: () => setProfileOpen(true),
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#F4F7FC] text-slate-900 font-sans antialiased flex flex-col lg:flex-row">
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/*  SIDEBAR                                                           */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[230px] xl:w-[240px] bg-white border-r border-slate-200 flex flex-col h-[100dvh] transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo matching exact reference layout */}
        <div className="px-5 py-5 flex items-center gap-2.5 border-b border-slate-100 shrink-0">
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
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1 no-scrollbar">
          {navItems.map(({ id, label, icon: Icon, fn }) => {
            const active =
              activeNav === id || (id === "series" && activeNav === "mocks");
            return (
              <button
                key={id}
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

          {isAdmin && (
            <Link
              href="/admin"
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-[12px] font-bold bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100 transition-colors mt-2"
            >
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Admin Console</span>
            </Link>
          )}
        </nav>

        {/* Bottom Mountain Inspiration Card matching uploaded screenshot exactly */}
        <div className="p-3.5 shrink-0 mt-auto">
          <div className="relative rounded-2xl overflow-hidden h-[155px] xl:h-[185px] w-full p-3.5 xl:p-4 flex flex-col justify-start shadow-xs border border-slate-900/10">
            <Image
              src="/dashboardbottommountain.png"
              alt="Snowy mountain peaks"
              fill
              priority
              className="object-cover object-bottom"
            />
            {/* Top gradient so white motivation text is 100% crisp against sky */}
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
                Small steps every day<br />lead to big results.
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
        {/* ── Top Header matching reference ─────────────────────────────── */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 py-2.5 flex items-center gap-4">
          <button
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 shrink-0"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search bar matching reference */}
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search test series, mock papers, chapters..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50/80 border border-slate-200 rounded-xl placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>

          {/* Right side items matching reference */}
          <div className="flex items-center gap-3 ml-auto shrink-0">
            {/* Notification bell with red badge */}
            <button
              onClick={() => setNotifOpen(true)}
              className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            {/* User profile dropdown pill */}
            <button
              onClick={() => setProfileOpen(true)}
              className="flex items-center gap-2.5 pl-2 pr-1.5 py-1 rounded-full hover:bg-slate-100 transition-colors"
            >
              <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-slate-200 shrink-0 bg-slate-100">
                <Image
                  src="/aarav_sharma.jpg"
                  alt={student.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-slate-900 leading-none">
                  {student.name}
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {student.targetExam}
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>
          </div>
        </header>

        {/* ── Page body ──────────────────────────────────────────────────── */}
        <main className="flex-1 p-4 sm:p-5 xl:p-6 2xl:p-8">
          <div className="max-w-[1440px] mx-auto">
            {/* Tab Routing */}
            {activeNav === "dashboard" && (
              <OverviewTab
                examData={currentExamData}
                student={student}
                onStartTest={handleStartTest}
                onSelectTab={setActiveNav}
                onOpenExamDropdown={() => setExamDropOpen((v) => !v)}
                examDropOpen={examDropOpen}
                onSelectExam={handleSelectExam}
                availableExams={availableExams}
              />
            )}

            {(activeNav === "series" || activeNav === "mocks") && (
              <TestSeriesTab
                examData={currentExamData}
                onStartTest={handleStartTest}
              />
            )}

            {activeNav === "chapterwise" && (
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
          </div>
        </main>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/*  MODALS                                                            */}
      {/* ═══════════════════════════════════════════════════════════════════ */}

      {/* Support / Help Desk */}
      {supportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <GlassIcon3D icon={Headphones} variant="blue" size="md" />
                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    ExamBoost Student Desk
                  </p>
                  <p className="text-xs text-slate-500">
                    Instant candidate & doubt support
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSupportOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <a
              href="https://wa.me/918929989312"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-2xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="text-xs font-bold text-slate-900">
                  WhatsApp Student Desk
                </p>
                <p className="text-[11px] text-emerald-700">
                  Instant doubt & login assistance
                </p>
              </div>
            </a>
            <a
              href="mailto:support@examboost.in"
              className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <Mail className="w-5 h-5 text-blue-600 shrink-0" />
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Email: support@examboost.in
                </p>
                <p className="text-[11px] text-slate-500">
                  Response within 2 hours
                </p>
              </div>
            </a>
            <div className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 bg-slate-50">
              <Phone className="w-5 h-5 text-blue-600 shrink-0" />
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Helpline: +91 89299 89312
                </p>
                <p className="text-[11px] text-slate-500">
                  Mon – Sat: 9:00 AM to 8:00 PM
                </p>
              </div>
            </div>
            <button
              onClick={() => setSupportOpen(false)}
              className="w-full py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Notifications */}
      {notifOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <p className="font-extrabold text-sm text-slate-900">
                  Notifications
                </p>
              </div>
              <button
                onClick={() => setNotifOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 text-xs">
              <p className="font-bold text-slate-900">
                {student.targetExam} Grand Mock 05 Live
              </p>
              <p className="text-slate-600 mt-1">
                New CBT mock tests and chapter questions are now active in your
                portal.
              </p>
              <span className="text-[11px] text-slate-400 mt-2 block">
                14 Oct 2026
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
              <p className="font-bold text-slate-900">
                Score Improvement Alert
              </p>
              <p className="text-slate-600 mt-1">
                Your accuracy jumped to {currentExamData.stats.accuracy}% in
                the recent mock test!
              </p>
              <span className="text-[11px] text-slate-400 mt-2 block">
                12 Oct 2026
              </span>
            </div>
            <button
              onClick={() => setNotifOpen(false)}
              className="w-full py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              Mark All as Read
            </button>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {profileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <p className="font-extrabold text-sm text-slate-900">
                Student Profile & Account
              </p>
              <button
                onClick={() => setProfileOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1A5EA1] to-[#0C2456] text-white font-black text-lg flex items-center justify-center shadow-md shrink-0">
                {student.name.charAt(0)}
              </div>
              <div>
                <p className="font-extrabold text-sm text-slate-900">
                  {student.name}
                </p>
                <p className="text-xs text-slate-500">{student.email}</p>
                <span className="inline-block mt-1 text-[11px] font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {student.targetExam} Candidate
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {[
                {
                  label: "Subscription Status:",
                  value: "Active (Full Access)",
                  col: "text-emerald-600",
                },
                {
                  label: "Validity:",
                  value: "12 Aug 2026 – 11 Aug 2027",
                  col: "text-slate-800",
                },
                {
                  label: "CBT Test Engine:",
                  value: "Official NTA Simulation",
                  col: "text-slate-800",
                },
                {
                  label: "AIR Prediction:",
                  value: currentExamData.stats.estimatedAir,
                  col: "text-blue-600",
                },
              ].map(({ label, value, col }) => (
                <div
                  key={label}
                  className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className={`font-bold ${col}`}>{value}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => setProfileOpen(false)}
                className="flex-1 py-2.5 rounded-2xl bg-[#1A5EA1] hover:bg-[#144D86] text-white font-bold text-xs transition-colors"
              >
                Done
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2.5 rounded-2xl bg-red-50 text-red-600 hover:bg-red-100 font-bold text-xs transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

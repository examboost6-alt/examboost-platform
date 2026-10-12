"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getSupabaseClient } from "@/lib/supabaseClient";
import {
  Home,
  BookOpen,
  CheckSquare,
  FileText,
  BarChart3,
  Clock,
  User,
  Bell,
  HelpCircle,
  LogOut,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Play,
  Calendar,
  Headphones,
  Briefcase,
  Menu,
  X,
  Mail,
  Phone,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Flame,
  Zap,
  Award,
  Trophy,
  CheckCircle2,
  Target,
  TrendingUp,
  RotateCcw,
  Search,
  Layers,
  GraduationCap,
} from "lucide-react";

interface TestItem {
  id: string;
  testNumber: number;
  title: string;
  category: "JEE Main" | "NEET UG" | "Diagnostic";
  questions: number;
  duration: number;
  marks: number;
  syllabus: string;
  difficulty: "Standard" | "Rank Booster" | "Advanced";
  badge: string;
}

const ALL_MOCK_TESTS: TestItem[] = [
  {
    id: "mock-eng-1-test-1",
    testNumber: 1,
    title: "JEE Main 2025 - Full Syllabus Mock Test",
    category: "JEE Main",
    questions: 75,
    duration: 180,
    marks: 300,
    syllabus: "Full PCM Syllabus • Real NTA Computer Based Test Interface",
    difficulty: "Standard",
    badge: "Full Syllabus",
  },
  {
    id: "mock-eng-1-test-2",
    title: "JEE Main 2025 - Mathematics Specialist",
    testNumber: 2,
    category: "JEE Main",
    questions: 25,
    duration: 60,
    marks: 100,
    syllabus: "Calculus, Coordinate Geometry, Vectors & 3D, High-Weightage Algebra",
    difficulty: "Rank Booster",
    badge: "Subject Wise",
  },
  {
    id: "mock-eng-1-test-3",
    testNumber: 3,
    title: "Physics Chapter Test - Current Electricity",
    category: "JEE Main",
    questions: 15,
    duration: 45,
    marks: 60,
    syllabus: "Kirchhoff's Laws, Potentiometer, RC Circuits & Drift Velocity Analysis",
    difficulty: "Standard",
    badge: "Chapter Wise",
  },
  {
    id: "mock-eng-1-test-4",
    testNumber: 4,
    title: "JEE Main 2024 (PYQ) Official Shift",
    category: "JEE Main",
    questions: 30,
    duration: 75,
    marks: 120,
    syllabus: "Past Year Official Questions with Step-by-Step Stepwise Explanations",
    difficulty: "Standard",
    badge: "Previous Year",
  },
  {
    id: "mock-eng-1-test-5",
    testNumber: 5,
    title: "Chemistry - Full Syllabus Grand Mock",
    category: "JEE Main",
    questions: 45,
    duration: 90,
    marks: 180,
    syllabus: "Physical Chemistry Numericals, Reaction Mechanisms & Coordination Compounds",
    difficulty: "Standard",
    badge: "Full Length",
  },
  {
    id: "mock-med-1-test-1",
    testNumber: 6,
    title: "NEET UG 2025 - Full Syllabus Grand Mock 1",
    category: "NEET UG",
    questions: 200,
    duration: 200,
    marks: 720,
    syllabus: "Complete NCERT Biology (Botany & Zoology), Physics & Organic/Inorganic Chemistry",
    difficulty: "Standard",
    badge: "720 Marks",
  },
];

interface RecentAttemptItem {
  id: string;
  name: string;
  type: string;
  date: string;
  scoreEarned: number;
  totalScore: number;
  accuracy: number;
  status: "Completed";
  testId: string;
}

const SCREENSHOT_ATTEMPTS: RecentAttemptItem[] = [
  {
    id: "att-1",
    name: "JEE Main 2025 - Mathematics Specialist",
    type: "Subject Wise",
    date: "10 Oct 2025",
    scoreEarned: 68,
    totalScore: 100,
    accuracy: 78,
    status: "Completed",
    testId: "mock-eng-1-test-2",
  },
  {
    id: "att-2",
    name: "Physics Chapter Test - Current Electricity",
    type: "Chapter Wise",
    date: "08 Oct 2025",
    scoreEarned: 42,
    totalScore: 60,
    accuracy: 70,
    status: "Completed",
    testId: "mock-eng-1-test-3",
  },
  {
    id: "att-3",
    name: "JEE Main 2024 (PYQ) Official Shift",
    type: "Previous Year",
    date: "05 Oct 2025",
    scoreEarned: 76,
    totalScore: 120,
    accuracy: 63,
    status: "Completed",
    testId: "mock-eng-1-test-4",
  },
  {
    id: "att-4",
    name: "Chemistry - Full Syllabus Grand Mock",
    type: "Full Length",
    date: "02 Oct 2025",
    scoreEarned: 98,
    totalScore: 180,
    accuracy: 82,
    status: "Completed",
    testId: "mock-eng-1-test-5",
  },
];

export default function StudentDashboard() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<
    "home" | "series" | "mocks" | "pyq" | "performance" | "attempts"
  >("home");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const [isAdmin, setIsAdmin] = useState(false);

  const [studentInfo, setStudentInfo] = useState({
    name: "Harsh Budhauliya",
    email: "harsh@examboost.in",
    targetExam: "JEE Main & Advanced 2026",
  });

  const [testFilter, setTestFilter] = useState<"All" | "JEE Main" | "NEET UG">("All");

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const supabase = getSupabaseClient();
        if (supabase) {
          const { data } = await supabase.auth.getSession();
          if (data?.session?.user) {
            const user = data.session.user;
            const { data: profile } = await supabase
              .from("profiles")
              .select("*")
              .eq("id", user.id)
              .maybeSingle();

            if (isMounted) {
              const adminEmails = [
                "harshbudhauliya892@gmail.com",
                "pokicrazyyz@gmail.com",
              ];
              const isUserAdmin =
                profile?.role === "admin" ||
                Boolean(user.email && adminEmails.includes(user.email.toLowerCase()));
              setIsAdmin(isUserAdmin);

              const fullName =
                profile?.full_name ||
                profile?.name ||
                user.user_metadata?.full_name ||
                "Learner";

              setStudentInfo({
                name: fullName,
                email: user.email || "student@examboost.in",
                targetExam: profile?.target_exam || "JEE Main & Advanced 2026",
              });
            }
          }
        }
      } catch (err) {
        console.error("Session load error:", err);
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/login");
  };

  const startTest = (testId: string = "mock-eng-1-test-1") => {
    router.push(`/test/${testId}/instructions`);
  };

  const primaryMenuItems = [
    {
      id: "home",
      name: "Dashboard",
      icon: Home,
      action: () => setActiveTab("home"),
    },
    {
      id: "series",
      name: "My Test Series",
      icon: BookOpen,
      action: () => setActiveTab("series"),
      badge: "Active",
    },
    {
      id: "mocks",
      name: "Mock Tests (CBT)",
      icon: CheckSquare,
      action: () => setActiveTab("mocks"),
    },
    {
      id: "pyq",
      name: "PYQ Papers",
      icon: FileText,
      action: () => setActiveTab("pyq"),
    },
    {
      id: "performance",
      name: "Analytics & AIR",
      icon: BarChart3,
      action: () => setActiveTab("performance"),
    },
    {
      id: "attempts",
      name: "Attempt History",
      icon: Clock,
      action: () => setActiveTab("attempts"),
    },
  ];

  const secondaryMenuItems = [
    {
      id: "profile",
      name: "My Profile",
      icon: User,
      action: () => setProfileModalOpen(true),
    },
    {
      id: "notifications",
      name: "Notifications",
      icon: Bell,
      action: () => setNotificationsOpen(true),
      count: "2",
    },
    {
      id: "help",
      name: "Student Support",
      icon: Headphones,
      action: () => setSupportModalOpen(true),
    },
  ];

  const filteredTests =
    testFilter === "All"
      ? ALL_MOCK_TESTS
      : ALL_MOCK_TESTS.filter((t) => t.category === testFilter);

  return (
    <div className="min-h-screen w-full bg-[#0B1120] text-slate-100 font-sans antialiased flex flex-col lg:flex-row selection:bg-blue-600 selection:text-white">
      {/* ========================================================================= */}
      {/* 1. SIDEBAR (Ultra-Modern Dark Obsidian with Glowing Accents) */}
      {/* ========================================================================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col justify-between w-[275px] bg-[#0A0F1D] text-slate-300 transition-transform duration-300 ease-in-out h-screen shrink-0 border-r border-slate-800/80 shadow-2xl ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full justify-between overflow-y-auto custom-scrollbar">
          <div>
            {/* Brand Logo Header */}
            <div className="h-20 px-6 flex items-center justify-between border-b border-slate-800/60">
              <Link
                href="/dashboard"
                onClick={() => setActiveTab("home")}
                className="flex items-center gap-3 group py-2"
              >
                <div className="relative">
                  <Image
                    src="/white-logo.png"
                    alt="ExamBoost Logo"
                    width={150}
                    height={38}
                    className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                    priority
                  />
                  <span className="absolute -top-1 -right-3 px-1.5 py-0.2 bg-gradient-to-r from-blue-600 to-indigo-600 text-[9px] font-black tracking-widest text-white rounded-full uppercase shadow-xs">
                    PRO
                  </span>
                </div>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="lg:hidden p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Section */}
            <div className="px-3.5 py-5 space-y-6">
              {/* Primary Menu */}
              <div>
                <p className="px-3.5 mb-2.5 text-[10px] font-extrabold tracking-wider uppercase text-slate-500">
                  Study Platform
                </p>
                <nav className="space-y-1">
                  {primaryMenuItems.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          item.action();
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all group relative ${
                          isActive
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg shadow-blue-500/20"
                            : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                        }`}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <item.icon
                            className={`w-4.5 h-4.5 shrink-0 transition-colors ${
                              isActive
                                ? "text-white"
                                : "text-slate-400 group-hover:text-blue-400"
                            }`}
                          />
                          <span className="truncate">{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Secondary Menu */}
              <div>
                <p className="px-3.5 mb-2.5 text-[10px] font-extrabold tracking-wider uppercase text-slate-500">
                  Account & Help
                </p>
                <nav className="space-y-1">
                  {secondaryMenuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        item.action();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] text-slate-400 hover:text-white hover:bg-slate-800/50 font-medium transition-all group"
                    >
                      <div className="flex items-center gap-3 truncate">
                        <item.icon className="w-4.5 h-4.5 text-slate-400 group-hover:text-blue-400 shrink-0 transition-colors" />
                        <span className="truncate">{item.name}</span>
                      </div>
                      {item.count && (
                        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-blue-600 text-white text-[10px] font-bold">
                          {item.count}
                        </span>
                      )}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          {/* Bottom Area: User Info + Admin Link + Logout */}
          <div className="p-3.5 space-y-2 border-t border-slate-800/60 bg-slate-950/40">
            {/* Admin Switcher if role is admin */}
            {isAdmin && (
              <Link
                href="/admin"
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs bg-amber-500/10 border border-amber-500/25 text-amber-300 hover:bg-amber-500/20 font-semibold transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Admin Console</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}

            {/* User Mini Card */}
            <div className="flex items-center justify-between p-2 rounded-xl bg-slate-800/40 border border-slate-800/60">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
                  {studentInfo.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 text-left">
                  <p className="text-xs font-bold text-slate-200 truncate">
                    {studentInfo.name}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">
                    {studentInfo.targetExam.split(" ")[0]} Aspirant
                  </p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      {/* ========================================================================= */}
      {/* 2. MAIN WORKSPACE */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[275px] bg-[#F8FAFC] text-slate-800">
        {/* TOP HEADER (Modern Clean Bar) */}
        <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-5 lg:px-8 py-3.5 flex items-center justify-between transition-all">
          <div className="flex items-center gap-3.5 min-w-0">
            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <span>Hello, {studentInfo.name.split(" ")[0]}</span>
                  <span className="inline-block animate-bounce text-base">👋</span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200/60">
                  <Target className="w-3 h-3 text-blue-600" />
                  {studentInfo.targetExam}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                Daily goal: 1 Mock Test • Complete before midnight
              </p>
            </div>
          </div>

          {/* Header Right Actions */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Live Streak Pill */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 shadow-xs">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
              <span className="text-xs font-extrabold text-orange-700">
                5 Day Streak
              </span>
            </div>

            {/* Notification Bell */}
            <button
              onClick={() => setNotificationsOpen(true)}
              className="relative p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all border border-slate-200/70 bg-white shadow-xs"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            {/* User Profile Pill */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1 pr-2 rounded-full hover:bg-slate-100/80 transition-all border border-slate-200/60 bg-white"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                  {studentInfo.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden md:block text-left leading-tight">
                  <p className="text-xs font-bold text-slate-800">
                    {studentInfo.name}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    Online Candidate
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-0.5" />
              </button>

              {/* Profile Dropdown Menu */}
              {profileDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setProfileDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-40 animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">
                        {studentInfo.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {studentInfo.email}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        setProfileModalOpen(true);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>View Profile & Validity</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        setActiveTab("series");
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                    >
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span>My Enrolled Test Series</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        setActiveTab("attempts");
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                    >
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>Attempt History & Reviews</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        setSupportModalOpen(true);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                    >
                      <HelpCircle className="w-4 h-4 text-slate-400" />
                      <span>Support & WhatsApp Help</span>
                    </button>
                    <div className="h-px bg-slate-100 my-1" />
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5"
                    >
                      <LogOut className="w-4 h-4 text-rose-500" />
                      <span>Logout Account</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* MAIN BODY AREA */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* ========================================================================= */}
          {/* VIEW: HOME (HERO JOURNEY + CONTINUE + 4 CARDS + RECENT ATTEMPTS + RIGHT RAIL) */}
          {/* ========================================================================= */}
          {activeTab === "home" && (
            <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* ------------------------------------------------------------------ */}
              {/* LEFT MAIN COLUMN (8 OF 12 COLS) */}
              {/* ------------------------------------------------------------------ */}
              <div className="lg:col-span-8 space-y-6">
                {/* 1. HERO BANNER: "Your Exam Mastery Journey" with Rich Glowing Aesthetics */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1A3B] via-[#0D2456] to-[#1E40AF] text-white p-6 sm:p-7 shadow-xl shadow-blue-900/10 border border-blue-800/40">
                  {/* Decorative ambient glowing gradient blobs */}
                  <div className="absolute top-0 right-0 -mt-12 -mr-12 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
                  <div className="absolute bottom-0 left-1/3 -mb-12 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    {/* Left content & progress */}
                    <div className="space-y-4 max-w-lg flex-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-blue-200">
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span>Adaptive Prep Engine • Target 2026</span>
                      </div>

                      <div>
                        <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight">
                          Your {studentInfo.targetExam.split(" ")[0]} Mastery Journey
                        </h2>
                        <p className="text-xs sm:text-sm text-blue-100/80 font-normal mt-1 leading-relaxed">
                          Consistent practice is the key to top rank. You've completed 4 high-yield test sessions this month.
                        </p>
                      </div>

                      {/* Progress Bar & KPI Stats Row */}
                      <div className="pt-1">
                        <div className="flex items-center justify-between text-xs font-semibold text-blue-200 mb-1.5">
                          <span>Overall Syllabus Coverage</span>
                          <span className="font-extrabold text-white">68% Completed</span>
                        </div>
                        <div className="h-2.5 w-full bg-blue-950/70 rounded-full overflow-hidden border border-white/10 p-0.5">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 rounded-full transition-all duration-1000 shadow-sm"
                            style={{ width: "68%" }}
                          />
                        </div>

                        {/* Mini Stats Pill Grid */}
                        <div className="grid grid-cols-3 gap-2.5 mt-4 pt-4 border-t border-white/10">
                          <div className="bg-white/5 backdrop-blur-xs rounded-xl p-2.5 border border-white/10 text-center">
                            <p className="text-[10px] uppercase font-bold text-blue-200/80 tracking-wider">
                              Accuracy
                            </p>
                            <p className="text-base font-black text-cyan-300 mt-0.5">
                              74.2%
                            </p>
                          </div>
                          <div className="bg-white/5 backdrop-blur-xs rounded-xl p-2.5 border border-white/10 text-center">
                            <p className="text-[10px] uppercase font-bold text-blue-200/80 tracking-wider">
                              Est. AIR
                            </p>
                            <p className="text-base font-black text-amber-300 mt-0.5">
                              Top 4%
                            </p>
                          </div>
                          <div className="bg-white/5 backdrop-blur-xs rounded-xl p-2.5 border border-white/10 text-center">
                            <p className="text-[10px] uppercase font-bold text-blue-200/80 tracking-wider">
                              Mocks Left
                            </p>
                            <p className="text-base font-black text-emerald-300 mt-0.5">
                              20 Tests
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Quote & Target Bullseye Visual */}
                    <div className="relative z-10 flex md:flex-col items-center justify-between md:justify-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-5 border border-white/15 shrink-0 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-amber-500/30">
                        <Trophy className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Daily Target</p>
                        <p className="text-[11px] text-blue-200 mt-0.5 font-medium">
                          1 Mock or 25 PYQs
                        </p>
                      </div>
                      <button
                        onClick={() => startTest("mock-eng-1-test-1")}
                        className="w-full py-2 px-3.5 rounded-xl bg-white text-blue-900 font-extrabold text-xs hover:bg-blue-50 active:scale-95 transition-all shadow-md shrink-0 flex items-center justify-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Start Today</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. "CONTINUE WHERE YOU LEFT OFF" - Prominent Action Card */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                      <Zap className="w-4 h-4 text-blue-600 fill-blue-600" />
                      <span>Continue Where You Left Off</span>
                    </h3>
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200/60">
                      Recommended Next Test
                    </span>
                  </div>

                  <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden group">
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-blue-600 to-indigo-600" />

                    <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1 pl-1">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-50 to-indigo-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200/80 shadow-xs group-hover:scale-105 transition-transform">
                        <FileText className="w-7 h-7 stroke-[1.8]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-extrabold text-[10px] tracking-wide uppercase border border-blue-200/50">
                            FULL LENGTH
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-bold text-[10px] border border-amber-200/50">
                            OFFICIAL NTA CBT MODE
                          </span>
                        </div>

                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base group-hover:text-blue-600 transition-colors truncate">
                          JEE Main 2025 - Full Syllabus Mock Test #1
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5 font-medium">
                          Physics, Chemistry & Mathematics • 75 Questions • 3 Hours • 300 Marks
                        </p>

                        {/* Progress row */}
                        <div className="flex items-center gap-3 mt-3 text-xs max-w-sm">
                          <span className="text-[11px] text-slate-400 font-medium">Status</span>
                          <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden max-w-[200px]">
                            <div className="h-full bg-blue-600 rounded-full w-0" />
                          </div>
                          <span className="text-[11px] font-bold text-slate-600">
                            Not Started
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Launch CBT Engine Button */}
                    <button
                      onClick={() => startTest("mock-eng-1-test-1")}
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-95 text-white px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm shadow-md shadow-blue-500/25 transition-all shrink-0"
                    >
                      <span>Launch CBT Test</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 3. FOUR FEATURE CARDS GRID (Curated Color Palettes, Rich Accents) */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-3 tracking-tight">
                    Quick Practice Hub
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Card 1: My Test Series */}
                    <div
                      onClick={() => setActiveTab("series")}
                      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-blue-400 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3.5">
                          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200/60 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-xs">
                            <BookOpen className="w-5 h-5 stroke-[2]" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
                            ACTIVE
                          </span>
                        </div>

                        <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                          My Test Series
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          Your unlocked syllabus, chapter tests & diagnostic schedule.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 mt-5 group-hover:translate-x-1 transition-transform">
                        <span>View Series</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Card 2: Mock Tests */}
                    <div
                      onClick={() => setActiveTab("mocks")}
                      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-emerald-400 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3.5">
                          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200/60 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-xs">
                            <CheckSquare className="w-5 h-5 stroke-[2]" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                            CBT MOCKS
                          </span>
                        </div>

                        <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-600 transition-colors">
                          Full Mock Tests
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          Full length, subject-wise, and chapter-wise timed tests.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 mt-5 group-hover:translate-x-1 transition-transform">
                        <span>Start Practice</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Card 3: Previous Year Questions */}
                    <div
                      onClick={() => setActiveTab("pyq")}
                      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-amber-400 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3.5">
                          <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200/60 group-hover:bg-amber-600 group-hover:text-white transition-all shadow-xs">
                            <FileText className="w-5 h-5 stroke-[2]" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60">
                            2015-2025
                          </span>
                        </div>

                        <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">
                          PYQ Archives
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          Official past year question papers with stepwise solutions.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 mt-5 group-hover:translate-x-1 transition-transform">
                        <span>Solve PYQs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Card 4: My Performance */}
                    <div
                      onClick={() => setActiveTab("performance")}
                      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-violet-400 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3.5">
                          <div className="w-11 h-11 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-200/60 group-hover:bg-violet-600 group-hover:text-white transition-all shadow-xs">
                            <BarChart3 className="w-5 h-5 stroke-[2]" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200/60">
                            ANALYTICS
                          </span>
                        </div>

                        <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-violet-600 transition-colors">
                          My Performance
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          Speed diagnostics, accuracy radar, and All India percentiles.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-bold text-violet-600 mt-5 group-hover:translate-x-1 transition-transform">
                        <span>View Analytics</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. "RECENT ATTEMPTS" SECTION */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span>Recent Attempts & Scorecards</span>
                    </h3>
                    <button
                      onClick={() => setActiveTab("attempts")}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors"
                    >
                      <span>View All History</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden sm:block bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 bg-slate-50/60 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                            <th className="py-3.5 pl-6 pr-3">Test Title</th>
                            <th className="py-3.5 px-3">Type</th>
                            <th className="py-3.5 px-3">Date</th>
                            <th className="py-3.5 px-3">Score & Accuracy</th>
                            <th className="py-3.5 pl-3 pr-6 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {SCREENSHOT_ATTEMPTS.map((row) => (
                            <tr
                              key={row.id}
                              className="hover:bg-blue-50/30 transition-colors group"
                            >
                              <td className="py-4 pl-6 pr-3">
                                <div className="font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors truncate max-w-[280px]">
                                  {row.name}
                                </div>
                                <span className="text-[11px] text-slate-400 font-normal">
                                  Official CBT Mode
                                </span>
                              </td>
                              <td className="py-4 px-3 text-slate-600 whitespace-nowrap">
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                                  {row.type}
                                </span>
                              </td>
                              <td className="py-4 px-3 text-slate-500 font-medium whitespace-nowrap">
                                {row.date}
                              </td>
                              <td className="py-4 px-3 whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                  <span className="font-black text-slate-900 text-sm">
                                    {row.scoreEarned}
                                  </span>
                                  <span className="text-slate-400 text-xs">/ {row.totalScore}</span>
                                  <span className="ml-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                                    {row.accuracy}% acc
                                  </span>
                                </div>
                              </td>
                              <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap space-x-2">
                                <button
                                  onClick={() => router.push(`/test/${row.testId}/analysis`)}
                                  className="py-1.5 px-3.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors"
                                >
                                  Solutions
                                </button>
                                <button
                                  onClick={() => startTest(row.testId)}
                                  className="py-1.5 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
                                >
                                  Retake
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Mobile Card View */}
                  <div className="sm:hidden space-y-3">
                    {SCREENSHOT_ATTEMPTS.map((row) => (
                      <div
                        key={row.id}
                        className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-xs text-slate-900 leading-snug">
                            {row.name}
                          </h4>
                          <span className="shrink-0 bg-emerald-50 text-emerald-700 font-bold text-[10px] px-2 py-0.5 rounded-full border border-emerald-200/60">
                            {row.accuracy}% Acc
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                          <span>{row.type} • {row.date}</span>
                          <span className="font-black text-slate-900">
                            Score: {row.scoreEarned} / {row.totalScore}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => router.push(`/test/${row.testId}/analysis`)}
                            className="flex-1 py-2 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs text-center"
                          >
                            Solutions
                          </button>
                          <button
                            onClick={() => startTest(row.testId)}
                            className="flex-1 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs text-center"
                          >
                            Retake
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------------ */}
              {/* RIGHT RAIL COLUMN (4 OF 12 COLS) */}
              {/* ------------------------------------------------------------------ */}
              <div className="lg:col-span-4 space-y-5">
                {/* 1. "Your Active Test Series" Card */}
                <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
                  {/* Top Bar with Brand Gradient Header */}
                  <div className="bg-gradient-to-r from-[#0B1A3B] to-[#1E3A8A] text-white px-5 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="w-4 h-4 text-cyan-300 stroke-[2]" />
                      <span className="font-black text-sm tracking-tight">
                        Enrolled Package
                      </span>
                    </div>
                    <span className="bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                      ACTIVE ACCESS
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200/60 shadow-xs">
                        <GraduationCap className="w-5 h-5 stroke-[2]" />
                      </div>
                      <div>
                        <h5 className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                          {studentInfo.targetExam} Complete Prep
                        </h5>
                        <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
                          Purchased & Verified ID: EXB-89241
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200/60 shadow-xs">
                        <Calendar className="w-5 h-5 stroke-[2]" />
                      </div>
                      <div>
                        <h5 className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                          Access Validity
                        </h5>
                        <p className="text-[11px] text-emerald-600 font-bold mt-0.5">
                          12 Aug 2025 – 11 Aug 2026 (Full Season)
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveTab("series")}
                      className="w-full pt-3 border-t border-slate-100 text-xs font-bold text-slate-700 hover:text-blue-600 flex items-center justify-between group transition-colors"
                    >
                      <span>Explore Series Syllabus</span>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </button>
                  </div>
                </div>

                {/* 2. "WEEKLY CONSISTENCY & GOAL" CARD */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-sm space-y-3.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-sm text-slate-900 tracking-tight flex items-center gap-2">
                      <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                      <span>Weekly Goal Tracker</span>
                    </h4>
                    <span className="text-[11px] font-bold text-orange-600">
                      5 / 7 Days Done
                    </span>
                  </div>

                  {/* Day circles */}
                  <div className="grid grid-cols-7 gap-1.5 text-center">
                    {[
                      { day: "M", done: true },
                      { day: "T", done: true },
                      { day: "W", done: true },
                      { day: "T", done: true },
                      { day: "F", done: true },
                      { day: "S", done: false },
                      { day: "S", done: false },
                    ].map((d, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-all ${
                            d.done
                              ? "bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-xs"
                              : "bg-slate-100 text-slate-400 border border-slate-200"
                          }`}
                        >
                          {d.done ? "✓" : d.day}
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold">{d.day}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    💡 Solving just 1 sectional mock per day boosts your retention by 42% on exam day.
                  </p>
                </div>

                {/* 3. "QUICK ACTIONS" CARD */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-sm">
                  <h4 className="font-extrabold text-sm text-slate-900 mb-3 tracking-tight">
                    Quick Jump
                  </h4>

                  <div className="space-y-1.5">
                    <button
                      onClick={() => startTest("mock-eng-1-test-1")}
                      className="w-full flex items-center justify-between p-2.5 rounded-2xl hover:bg-blue-50/50 transition-all text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </div>
                        <div>
                          <p className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                            Start Full Mock
                          </p>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            Official 3-hour NTA CBT
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </button>

                    <button
                      onClick={() => startTest("mock-eng-1-test-2")}
                      className="w-full flex items-center justify-between p-2.5 rounded-2xl hover:bg-emerald-50/50 transition-all text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                          <Target className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-xs text-slate-900 group-hover:text-emerald-600 transition-colors leading-tight">
                            Math High-Yield Test
                          </p>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            25 Qs • 60 Mins timed
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                    </button>

                    <button
                      onClick={() => setActiveTab("performance")}
                      className="w-full flex items-center justify-between p-2.5 rounded-2xl hover:bg-violet-50/50 transition-all text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                          <BarChart3 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-xs text-slate-900 group-hover:text-violet-600 transition-colors leading-tight">
                            Check Percentile & AIR
                          </p>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            AI Diagnostic report
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-violet-600 group-hover:translate-x-1 transition-all" />
                    </button>
                  </div>
                </div>

                {/* 4. "DOUBT & SUPPORT" CARD */}
                <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-5 shadow-sm space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-cyan-300">
                      <Headphones className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-white">Need Support?</h4>
                      <p className="text-[11px] text-blue-200">
                        ExamBoost faculty & desk live
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    Facing login issues or have a doubt in any mock test answer? Get instant resolution on WhatsApp.
                  </p>

                  <button
                    onClick={() => setSupportModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-white text-slate-900 font-extrabold text-xs hover:bg-blue-50 transition-all shadow-md active:scale-95"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Open Student Desk</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW: MY TEST SERIES (TAB: SERIES) */}
          {/* ========================================================================= */}
          {activeTab === "series" && (
            <div className="max-w-[1520px] mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    My Enrolled Test Series
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                    Structured syllabus coverage, official pattern mock schedule, and topic mastery.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("home")}
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                >
                  ← Back to Dashboard
                </button>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-slate-100">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
                      <GraduationCap className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base sm:text-lg font-black text-slate-900">
                          {studentInfo.targetExam} Complete Prep Package
                        </h3>
                        <span className="bg-emerald-50 text-emerald-700 text-xs font-extrabold px-3 py-0.5 rounded-full border border-emerald-200">
                          Active Subscription
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 font-medium">
                        Validity: 12 Aug 2025 to 11 Aug 2026 • 24 Full Mocks + 60 Chapter Tests Included
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => startTest("mock-eng-1-test-1")}
                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-6 py-3 rounded-2xl font-bold text-xs shadow-md shadow-blue-500/25 transition-all"
                  >
                    <span>Launch Next Mock</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Subject Syllabus Tracker */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                      <span>Physics Syllabus</span>
                      <span className="text-blue-600 font-extrabold">18 / 22 Topics</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full w-[82%]" />
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium pt-1">
                      Next up: Wave Optics & Thermodynamics Sectional
                    </p>
                  </div>

                  <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                      <span>Chemistry Syllabus</span>
                      <span className="text-emerald-600 font-extrabold">16 / 20 Topics</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full w-[80%]" />
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium pt-1">
                      Next up: Coordination Chemistry & Biomolecules
                    </p>
                  </div>

                  <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                      <span>Mathematics Syllabus</span>
                      <span className="text-amber-600 font-extrabold">14 / 20 Topics</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full w-[70%]" />
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium pt-1">
                      Next up: Differential Equations & Probability
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW: MOCK TESTS CATALOG (TAB: MOCKS) */}
          {/* ========================================================================= */}
          {activeTab === "mocks" && (
            <div className="max-w-[1520px] mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Official CBT Mock Tests Catalog
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                    Strict NTA exam interface, +4 / -1 negative marking engine, and instant verified solutions.
                  </p>
                </div>

                <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-slate-200/80 shadow-xs">
                  {(["All", "JEE Main", "NEET UG"] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setTestFilter(cat)}
                      className={`text-xs font-bold px-4 py-2 rounded-xl transition-all ${
                        testFilter === cat
                          ? "bg-blue-600 text-white shadow-xs"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTests.map((test) => (
                  <div
                    key={test.id}
                    className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:border-blue-400 hover:shadow-lg transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
                          {test.badge}
                        </span>
                        <span className="text-xs text-slate-400 font-bold">
                          {test.difficulty}
                        </span>
                      </div>

                      <h3 className="font-extrabold text-base text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                        {test.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed font-medium">
                        {test.syllabus}
                      </p>

                      <div className="flex items-center gap-3 text-xs text-slate-600 mt-5 pt-4 border-t border-slate-100 font-bold">
                        <span>{test.questions} Questions</span>
                        <span>•</span>
                        <span>{test.duration} Mins</span>
                        <span>•</span>
                        <span>{test.marks} Marks</span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <button
                        onClick={() => startTest(test.id)}
                        className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-95 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                      >
                        <span>Start Computer-Based Test</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW: PREVIOUS YEAR QUESTIONS (TAB: PYQ) */}
          {/* ========================================================================= */}
          {activeTab === "pyq" && (
            <div className="max-w-[1520px] mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Previous Year Questions Archive (2015-2025)
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                    Solve real NTA questions shift-by-shift with verified step-by-step solutions.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("home")}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  ← Back to Dashboard
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { year: "2025 Session 1", title: "JEE Main 2025 Jan Session (All Shifts)", questions: 300, marks: 1200 },
                  { year: "2024 Session 2", title: "JEE Main 2024 April Session Grand Set", questions: 300, marks: 1200 },
                  { year: "2024 Session 1", title: "JEE Main 2024 January Session Grand Set", questions: 300, marks: 1200 },
                  { year: "2023 Archive", title: "JEE Main 2023 Official Archive (24 Shifts)", questions: 720, marks: 2880 },
                  { year: "NEET 2024", title: "NEET UG 2024 Official Re-Verified Paper", questions: 200, marks: 720 },
                  { year: "NEET 2023", title: "NEET UG 2023 Official Question Paper", questions: 200, marks: 720 },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between hover:border-amber-400 hover:shadow-md transition-all group"
                  >
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60">
                        {item.year}
                      </span>
                      <h3 className="font-extrabold text-base text-slate-900 mt-3 group-hover:text-amber-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5 font-medium">
                        {item.questions} MCQs & Numerical Questions with full text solutions.
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-700">
                        {item.marks} Total Marks
                      </span>
                      <button
                        onClick={() => startTest("mock-eng-1-test-4")}
                        className="py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95"
                      >
                        <span>Solve Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW: RESULTS & PERFORMANCE (TAB: PERFORMANCE) */}
          {/* ========================================================================= */}
          {activeTab === "performance" && (
            <div className="max-w-[1520px] mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Diagnostic Scorecard & All India Rank Predictor
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                    AI-powered metrics assessing your real exam readiness, accuracy ratios, and speed.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("home")}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  ← Back to Dashboard
                </button>
              </div>

              {/* 4 Stats Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-1">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    Tests Completed
                  </p>
                  <p className="text-3xl font-black text-slate-900">4</p>
                  <span className="text-xs text-emerald-600 font-bold inline-block">
                    +1 this week
                  </span>
                </div>

                <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-1">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    Overall Accuracy
                  </p>
                  <p className="text-3xl font-black text-blue-600">74.2%</p>
                  <span className="text-xs text-slate-400 font-medium inline-block">
                    Target: 80%+
                  </span>
                </div>

                <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-1">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    Predicted AIR
                  </p>
                  <p className="text-3xl font-black text-violet-600">Top 4.2%</p>
                  <span className="text-xs text-violet-600 font-bold inline-block">
                    95.8th Percentile
                  </span>
                </div>

                <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-1">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    Daily Streak
                  </p>
                  <p className="text-3xl font-black text-amber-500 flex items-center gap-1">
                    5 🔥
                  </p>
                  <span className="text-xs text-amber-600 font-bold inline-block">
                    Consistency high
                  </span>
                </div>
              </div>

              {/* Subject Breakdown Card */}
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-5">
                <h3 className="font-extrabold text-base text-slate-900">
                  Subject-Wise Accuracy & Time Analysis
                </h3>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-slate-800">
                      <span>Physics (Mechanics, Optics & Current Electricity)</span>
                      <span className="text-blue-600 font-extrabold">72% Accuracy • 1.8 mins/Q</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full w-[72%]" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-slate-800">
                      <span>Chemistry (Organic Reactions & Physical Equilibria)</span>
                      <span className="text-emerald-600 font-extrabold">81% Accuracy • 1.2 mins/Q</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full w-[81%]" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-slate-800">
                      <span>Mathematics (Coordinate Geometry, Calculus & 3D)</span>
                      <span className="text-amber-600 font-extrabold">68% Accuracy • 2.4 mins/Q</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full w-[68%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW: MY ATTEMPTS (TAB: ATTEMPTS) */}
          {/* ========================================================================= */}
          {activeTab === "attempts" && (
            <div className="max-w-[1520px] mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Complete Attempt History
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                    Every attempt recorded with timestamp, sectional marks, and full answer key solutions.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("home")}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  ← Back to Dashboard
                </button>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/70 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                        <th className="py-4 px-6">Test Title</th>
                        <th className="py-4 px-4">Pattern</th>
                        <th className="py-4 px-4">Timestamp</th>
                        <th className="py-4 px-4">Marks Earned</th>
                        <th className="py-4 px-4">Accuracy</th>
                        <th className="py-4 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {SCREENSHOT_ATTEMPTS.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-4 px-6 font-extrabold text-slate-900">
                            {row.name}
                          </td>
                          <td className="py-4 px-4 text-slate-500 font-semibold">{row.type}</td>
                          <td className="py-4 px-4 text-slate-500 font-medium">{row.date}</td>
                          <td className="py-4 px-4">
                            <span className="font-black text-slate-900 text-sm">
                              {row.scoreEarned}
                            </span>
                            <span className="text-slate-400"> / {row.totalScore}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="inline-block bg-emerald-50 text-emerald-700 font-bold text-[11px] px-3 py-1 rounded-full border border-emerald-200">
                              {row.accuracy}%
                            </span>
                          </td>
                          <td className="py-4 px-6 text-right space-x-2">
                            <button
                              onClick={() => router.push(`/test/${row.testId}/analysis`)}
                              className="py-1.5 px-3.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors"
                            >
                              Review Solutions
                            </button>
                            <button
                              onClick={() => startTest(row.testId)}
                              className="py-1.5 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
                            >
                              Retake
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================================= */}
      {/* 3. MODALS (NOTIFICATIONS, PROFILE, SUPPORT) */}
      {/* ========================================================================= */}

      {/* Support Modal */}
      {supportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">
                    ExamBoost Student Desk
                  </h4>
                  <p className="text-xs text-slate-500">
                    Active 7 days a week for candidate support
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSupportModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <a
                href="https://wa.me/918929989312"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 transition-colors"
              >
                <MessageSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-xs">WhatsApp Student Desk</p>
                  <p className="text-[11px] text-emerald-700">Instant doubt & login assistance</p>
                </div>
              </a>

              <a
                href="mailto:support@examboost.in"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 transition-colors"
              >
                <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                <div>
                  <p className="font-bold text-xs">Email: support@examboost.in</p>
                  <p className="text-[11px] text-slate-500">Response within 2 hours</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-slate-800">
                <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                <div>
                  <p className="font-bold text-xs">Helpline: +91 89299 89312</p>
                  <p className="text-[11px] text-slate-500">Mon - Sat: 9:00 AM to 8:00 PM</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSupportModalOpen(false)}
              className="w-full py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Notifications Modal */}
      {notificationsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <Bell className="w-5 h-5 text-blue-600" />
                <h4 className="font-extrabold text-sm text-slate-900">Notifications</h4>
              </div>
              <button
                onClick={() => setNotificationsOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
                aria-label="Close notifications"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs">
                <p className="font-bold text-slate-900">JEE Main 2026 Live CBT Grand Mock 1</p>
                <p className="text-slate-600 mt-1 font-medium">
                  New Mathematics and Organic Chemistry chapter tests are now available in your portal.
                </p>
                <span className="text-[11px] text-slate-400 mt-2 block font-medium">10 Oct 2025</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <p className="font-bold text-slate-900">Score Improvement Alert</p>
                <p className="text-slate-600 mt-1 font-medium">
                  You scored 68/100 in Mathematics. Speed improved by 14% compared to previous attempt!
                </p>
                <span className="text-[11px] text-slate-400 mt-2 block font-medium">08 Oct 2025</span>
              </div>
            </div>

            <button
              onClick={() => setNotificationsOpen(false)}
              className="w-full py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs"
            >
              Mark All as Read
            </button>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h4 className="font-extrabold text-sm text-slate-900">Student Profile</h4>
              <button
                onClick={() => setProfileModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
                aria-label="Close profile"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-lg flex items-center justify-center shrink-0 shadow-md">
                {studentInfo.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h5 className="font-extrabold text-sm text-slate-900">{studentInfo.name}</h5>
                <p className="text-xs text-slate-500 font-medium">{studentInfo.email}</p>
                <span className="inline-block mt-1 text-[11px] font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-200/60">
                  {studentInfo.targetExam} Aspirant
                </span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 text-xs">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-medium">Subscription Status:</span>
                <span className="font-bold text-emerald-600">Active (Full Access)</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-medium">Validity:</span>
                <span className="font-bold text-slate-800">12 Aug 2025 – 11 Aug 2026</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-medium">CBT Engine:</span>
                <span className="font-bold text-slate-800">Official NTA Mode</span>
              </div>
            </div>

            <button
              onClick={() => setProfileModalOpen(false)}
              className="w-full py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

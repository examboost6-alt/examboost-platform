"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getSupabaseClient } from "@/lib/supabaseClient";
import {
  GraduationCap,
  Home,
  BookOpen,
  CheckSquare,
  FileText,
  BarChart2,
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
    title: "JEE Main 2025 - Mathematics",
    testNumber: 2,
    category: "JEE Main",
    questions: 25,
    duration: 60,
    marks: 100,
    syllabus: "Calculus, Coordinate Geometry, Vectors & 3D, Algebra",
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
    syllabus: "Kirchhoff's Laws, Potentiometer, RC Circuits & Drift Velocity",
    difficulty: "Standard",
    badge: "Chapter Wise",
  },
  {
    id: "mock-eng-1-test-4",
    testNumber: 4,
    title: "JEE Main 2024 (PYQ)",
    category: "JEE Main",
    questions: 30,
    duration: 75,
    marks: 120,
    syllabus: "Past Year Official Questions with Step-by-Step Explanations",
    difficulty: "Standard",
    badge: "Previous Year",
  },
  {
    id: "mock-eng-1-test-5",
    testNumber: 5,
    title: "Chemistry - Full Syllabus Mock Test",
    category: "JEE Main",
    questions: 45,
    duration: 90,
    marks: 180,
    syllabus: "Physical, Organic & Inorganic Complete Units",
    difficulty: "Standard",
    badge: "Full Length",
  },
  {
    id: "mock-med-1-test-1",
    testNumber: 6,
    title: "NEET UG 2025 - Full Syllabus Mock 1",
    category: "NEET UG",
    questions: 200,
    duration: 200,
    marks: 720,
    syllabus: "Complete NCERT Biology, Physics & Chemistry",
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
  status: "Completed";
  testId: string;
}

const SCREENSHOT_ATTEMPTS: RecentAttemptItem[] = [
  {
    id: "att-1",
    name: "JEE Main 2025 - Mathematics",
    type: "Subject Wise",
    date: "10 Oct 2025",
    scoreEarned: 68,
    totalScore: 100,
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
    status: "Completed",
    testId: "mock-eng-1-test-3",
  },
  {
    id: "att-3",
    name: "JEE Main 2024 (PYQ)",
    type: "Previous Year",
    date: "05 Oct 2025",
    scoreEarned: 76,
    totalScore: 120,
    status: "Completed",
    testId: "mock-eng-1-test-4",
  },
  {
    id: "att-4",
    name: "Chemistry - Full Syllabus Mock Test",
    type: "Full Length",
    date: "02 Oct 2025",
    scoreEarned: 98,
    totalScore: 180,
    status: "Completed",
    testId: "mock-eng-1-test-5",
  },
];

export default function StudentDashboard() {
  const router = useRouter();

  // Tab State: "home" is default and mirrors the exact screenshot
  const [activeTab, setActiveTab] = useState<
    "home" | "series" | "mocks" | "pyq" | "performance" | "attempts"
  >("home");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const [isAdmin, setIsAdmin] = useState(false);

  // Student Info state
  const [studentInfo, setStudentInfo] = useState({
    name: "Harsh Budhauliya",
    email: "harsh@examboost.in",
    targetExam: "JEE Main & Advanced",
  });

  const [testFilter, setTestFilter] = useState<
    "All" | "JEE Main" | "NEET UG"
  >("All");

  // Load auth session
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
                "Harsh Budhauliya";

              setStudentInfo({
                name: fullName,
                email: user.email || "harsh@examboost.in",
                targetExam: profile?.target_exam || "JEE Main & Advanced",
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

  // Primary navigation items
  const primaryMenuItems = [
    {
      id: "home",
      name: "Home",
      icon: Home,
      action: () => setActiveTab("home"),
    },
    {
      id: "series",
      name: "My Test Series",
      icon: BookOpen,
      action: () => setActiveTab("series"),
    },
    {
      id: "mocks",
      name: "Mock Tests",
      icon: CheckSquare,
      action: () => setActiveTab("mocks"),
    },
    {
      id: "pyq",
      name: "Previous Year Questions",
      icon: FileText,
      action: () => setActiveTab("pyq"),
    },
    {
      id: "performance",
      name: "Results & Performance",
      icon: BarChart2,
      action: () => setActiveTab("performance"),
    },
    {
      id: "attempts",
      name: "My Attempts",
      icon: Clock,
      action: () => setActiveTab("attempts"),
    },
  ];

  // Secondary navigation items
  const secondaryMenuItems = [
    {
      id: "profile",
      name: "Profile",
      icon: User,
      action: () => setProfileModalOpen(true),
    },
    {
      id: "notifications",
      name: "Notifications",
      icon: Bell,
      action: () => setNotificationsOpen(true),
    },
    {
      id: "help",
      name: "Help & Support",
      icon: HelpCircle,
      action: () => setSupportModalOpen(true),
    },
  ];

  const filteredTests =
    testFilter === "All"
      ? ALL_MOCK_TESTS
      : ALL_MOCK_TESTS.filter((t) => t.category === testFilter);

  return (
    <div className="min-h-screen w-full bg-[#F4F7FC] font-sans text-slate-800 antialiased flex flex-col lg:flex-row selection:bg-[#1D68D8] selection:text-white">
      {/* ========================================================================= */}
      {/* 1. SIDEBAR (Exact Proportions & Colors matching Reference Screenshot) */}
      {/* ========================================================================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col justify-between w-[270px] bg-[#0A1C3E] text-slate-300 transition-transform duration-300 ease-in-out h-screen shrink-0 border-r border-[#07172F] ${
          mobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full justify-between overflow-y-auto">
          <div>
            {/* Brand Logo Header */}
            <div className="h-20 px-6 flex items-center justify-between">
              <Link
                href="/dashboard"
                onClick={() => setActiveTab("home")}
                className="flex items-center group py-2"
              >
                <Image
                  src="/white-logo.png"
                  alt="ExamBoost Logo"
                  width={160}
                  height={42}
                  className="h-9 sm:h-[38px] w-auto object-contain drop-shadow-sm"
                  priority
                />
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="px-4 py-2 space-y-7">
              {/* Primary Menu */}
              <nav className="space-y-1.5">
                {primaryMenuItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        item.action();
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-[13.5px] transition-all group whitespace-nowrap ${
                        isActive
                          ? "bg-[#1D68D8] text-white font-semibold shadow-md shadow-[#1D68D8]/20"
                          : "text-slate-300 hover:text-white hover:bg-white/5 font-medium"
                      }`}
                    >
                      <item.icon
                        className={`w-5 h-5 shrink-0 transition-colors ${
                          isActive
                            ? "text-white"
                            : "text-slate-400 group-hover:text-white"
                        }`}
                      />
                      <span className="truncate">{item.name}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Secondary Menu */}
              <nav className="space-y-1.5 pt-2">
                {secondaryMenuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      item.action();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-[13.5px] text-slate-300 hover:text-white hover:bg-white/5 font-medium transition-all group whitespace-nowrap"
                  >
                    <item.icon className="w-5 h-5 text-slate-400 group-hover:text-white shrink-0 transition-colors" />
                    <span className="truncate">{item.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Admin link if user is admin */}
          {isAdmin && (
            <div className="px-4 mb-2">
              <Link
                href="/admin"
                className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-[13.5px] bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 font-semibold transition-all group"
              >
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                <span>Admin Panel</span>
              </Link>
            </div>
          )}

          {/* Logout at bottom */}
          <div className="p-4 mb-3">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-[13.5px] text-slate-300 hover:text-red-400 hover:bg-white/5 font-medium transition-colors group"
            >
              <LogOut className="w-5 h-5 text-slate-400 group-hover:text-red-400 transition-colors" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-xs"
        />
      )}

      {/* ========================================================================= */}
      {/* 2. MAIN WORKSPACE */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[270px]">
        {/* TOP HEADER */}
        <header className="px-6 lg:px-8 pt-7 pb-4 flex items-center justify-between z-20">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-white/80 transition-colors shrink-0"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <span>Hello, {studentInfo.name.split(" ")[0]}!</span>
                <span className="text-xl sm:text-2xl">👋</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
                Keep going! Consistency brings results.
              </p>
            </div>
          </div>

          {/* Header Right Profile & Notification Actions */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Notification Bell with Red Dot Indicator */}
            <button
              onClick={() => setNotificationsOpen(true)}
              className="relative p-2.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-white transition-all bg-white shadow-xs border border-slate-100"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            {/* User Profile Pill */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2.5 p-1 sm:pr-2 rounded-full hover:bg-white/80 transition-all group"
              >
                <div className="w-9 h-9 rounded-full bg-[#0A1C3E] text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                  {studentInfo.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <p className="text-xs font-bold text-slate-900 group-hover:text-[#1D68D8] transition-colors">
                    {studentInfo.name}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {studentInfo.targetExam}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors ml-0.5" />
              </button>

              {/* Profile Dropdown Menu */}
              {profileDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setProfileDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-40">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">
                        {studentInfo.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {studentInfo.email}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        setProfileModalOpen(true);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>View Profile</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        setActiveTab("series");
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                    >
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span>My Test Series</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        setActiveTab("attempts");
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                    >
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>Attempt History</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        setSupportModalOpen(true);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                    >
                      <HelpCircle className="w-4 h-4 text-slate-400" />
                      <span>Help & Support</span>
                    </button>
                    <div className="h-px bg-slate-100 my-1" />
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 flex items-center gap-2.5"
                    >
                      <LogOut className="w-4 h-4 text-red-500" />
                      <span>Logout</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* MAIN BODY AREA */}
        <main className="flex-1 px-6 lg:px-8 pb-8 pt-2">
          {/* ========================================================================= */}
          {/* VIEW: HOME (IDENTICAL MATCH WITH SCREENSHOT DESIGN) */}
          {/* ========================================================================= */}
          {activeTab === "home" && (
            <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* ------------------------------------------------------------------ */}
              {/* LEFT COLUMN (8 OF 12 COLS) */}
              {/* ------------------------------------------------------------------ */}
              <div className="lg:col-span-8 space-y-6">
                {/* 1. "Your JEE Journey" Banner Card with Authentic Illustration Waves & Bullseye Target */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#EBF3FE] via-[#EEF5FF] to-[#F1F6FF] border border-[#D5E4F7] p-6 lg:p-7 shadow-xs">
                  {/* Background decorative waves & concentric ripple arcs */}
                  <div className="absolute right-0 top-0 bottom-0 w-80 pointer-events-none overflow-hidden">
                    <svg viewBox="0 0 320 140" fill="none" preserveAspectRatio="none" className="w-full h-full">
                      <defs>
                        <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#CBE0FC" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#E2EEFE" stopOpacity="0.2" />
                        </linearGradient>
                        <linearGradient id="hillGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#BFDBFE" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.1" />
                        </linearGradient>
                      </defs>
                      <path d="M100 140 C160 90 220 60 320 80 L320 140 Z" fill="url(#waveGrad)" />
                      <path d="M160 140 C210 75 250 40 320 30 L320 140 Z" fill="url(#hillGrad)" />
                      <circle cx="260" cy="65" r="45" stroke="#93C5FD" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                      <circle cx="260" cy="65" r="68" stroke="#BFDBFE" strokeWidth="1" opacity="0.5" />
                      <circle cx="260" cy="65" r="95" stroke="#DBEAFE" strokeWidth="0.8" opacity="0.4" />
                    </svg>
                  </div>

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    {/* Left text & Progress Bar */}
                    <div className="space-y-4 max-w-md flex-1">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                          Your JEE Journey
                        </h2>
                        <p className="text-xs text-slate-500 font-medium mt-1">
                          Practice. Improve. Crack.
                        </p>
                      </div>

                      {/* Progress bar with label and percentage */}
                      <div>
                        <div className="w-full max-w-md">
                          <div className="h-2 w-full bg-[#D3E3FA] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#1D68D8] rounded-full transition-all duration-700"
                              style={{ width: "68%" }}
                            />
                          </div>
                          <div className="flex items-center justify-between mt-2 text-xs">
                            <span className="text-slate-500 font-medium">
                              Overall Progress
                            </span>
                            <span className="text-slate-800 font-bold">
                              68%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Quote & Authentic Target Bullseye with Arrow matching screenshot */}
                    <div className="relative z-10 flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 sm:self-center pr-2 shrink-0">
                      <div className="text-right">
                        <p className="text-xs sm:text-[13px] text-slate-700 font-medium italic leading-relaxed">
                          <span className="text-blue-500 font-serif text-sm mr-0.5">“</span>
                          Small steps every day<br />lead to big results.
                          <span className="text-blue-500 font-serif text-sm ml-0.5">”</span>
                        </p>
                      </div>

                      {/* Bullseye Target with Arrow striking center */}
                      <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 48 48" className="w-12 h-12 drop-shadow-xs" fill="none">
                          {/* Outer Blue Ring */}
                          <circle cx="24" cy="24" r="19" stroke="#1D68D8" strokeWidth="2.8" fill="#FFFFFF" />
                          {/* Inner Blue Ring */}
                          <circle cx="24" cy="24" r="12" stroke="#1D68D8" strokeWidth="2.2" fill="#FFFFFF" />
                          {/* Bullseye center dot */}
                          <circle cx="24" cy="24" r="4.5" fill="#1D68D8" />
                          {/* Arrow shaft hitting center diagonally */}
                          <path d="M37 11 L25 23" stroke="#1D68D8" strokeWidth="2.4" strokeLinecap="round" />
                          {/* Arrowhead */}
                          <polygon points="24,24 23.5,20.5 27.5,24.5" fill="#1D68D8" />
                          {/* Arrow feathers / fletching */}
                          <path d="M35 9 L38 6 M37 11 L40 8 M33 13 L36 10" stroke="#1D68D8" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. "Continue Where You Left Off" Section */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-3 tracking-tight">
                    Continue Where You Left Off
                  </h3>

                  <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-blue-200 transition-all">
                    {/* Left Icon & Test Details */}
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center shrink-0 border border-blue-100">
                        <FileText className="w-6 h-6 stroke-[1.8]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base truncate">
                          JEE Main 2025 - Full Syllabus Mock Test
                        </h4>
                        <p className="text-xs text-slate-500 mt-1">
                          Full Length • 180 Questions • 3 Hours
                        </p>

                        {/* Progress row */}
                        <div className="flex items-center gap-2.5 mt-2 text-xs max-w-md">
                          <span className="text-[11px] text-slate-400 font-medium shrink-0">
                            Progress
                          </span>
                          <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden max-w-[220px]">
                            <div className="h-full bg-[#1D68D8] rounded-full w-[0%]" />
                          </div>
                          <span className="text-[11px] font-bold text-slate-600 shrink-0">
                            0%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Start Test Action Button */}
                    <button
                      onClick={() => startTest("mock-eng-1-test-1")}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1D68D8] hover:bg-[#1557B0] active:scale-[0.98] text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all shrink-0"
                    >
                      <span>Start Test</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 3. Four Feature Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Card 1: My Test Series */}
                  <div
                    onClick={() => setActiveTab("series")}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center border border-blue-100 group-hover:bg-[#1D68D8] group-hover:text-white transition-colors mb-3">
                        <BookOpen className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-[#1D68D8] transition-colors leading-snug">
                        My Test Series
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed min-h-[36px]">
                        Access your purchased exam series
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D68D8] mt-4 group-hover:translate-x-1 transition-transform">
                      <span>View Series</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Card 2: Mock Tests */}
                  <div
                    onClick={() => setActiveTab("mocks")}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center border border-blue-100 group-hover:bg-[#1D68D8] group-hover:text-white transition-colors mb-3">
                        <CheckSquare className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-[#1D68D8] transition-colors leading-snug">
                        Mock Tests
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed min-h-[36px]">
                        Full length, subject-wise, chapter-wise tests
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D68D8] mt-4 group-hover:translate-x-1 transition-transform">
                      <span>Start Practice</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Card 3: Previous Year Questions */}
                  <div
                    onClick={() => setActiveTab("pyq")}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center border border-blue-100 group-hover:bg-[#1D68D8] group-hover:text-white transition-colors mb-3">
                        <FileText className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-[#1D68D8] transition-colors leading-snug">
                        Previous Year Questions
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed min-h-[36px]">
                        JEE Main & Advanced PYQs
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D68D8] mt-4 group-hover:translate-x-1 transition-transform">
                      <span>Explore PYQs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Card 4: My Performance */}
                  <div
                    onClick={() => setActiveTab("performance")}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center border border-blue-100 group-hover:bg-[#1D68D8] group-hover:text-white transition-colors mb-3">
                        <BarChart2 className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-[#1D68D8] transition-colors leading-snug">
                        My Performance
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed min-h-[36px]">
                        Scores, analysis & progress tracking
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D68D8] mt-4 group-hover:translate-x-1 transition-transform">
                      <span>View Reports</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* 4. "Recent Attempts" Section */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      Recent Attempts
                    </h3>
                    <button
                      onClick={() => setActiveTab("attempts")}
                      className="text-xs font-semibold text-[#1D68D8] hover:text-[#1557B0] flex items-center gap-1 transition-colors"
                    >
                      <span>View All</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Responsive Table for Tablet & Desktop */}
                  <div className="hidden sm:block bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 font-medium text-xs">
                            <th className="py-3.5 pl-5 pr-3">Test Name</th>
                            <th className="py-3.5 px-3">Type</th>
                            <th className="py-3.5 px-3">Date</th>
                            <th className="py-3.5 px-3">Score</th>
                            <th className="py-3.5 pl-3 pr-5 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {SCREENSHOT_ATTEMPTS.map((row) => (
                            <tr
                              key={row.id}
                              onClick={() => {
                                if (row.testId) {
                                  router.push(`/test/${row.testId}/analysis`);
                                }
                              }}
                              className="hover:bg-slate-50/70 transition-colors cursor-pointer group"
                            >
                              <td className="py-3.5 pl-5 pr-3 font-semibold text-slate-800 group-hover:text-[#1D68D8] transition-colors truncate max-w-[280px]">
                                {row.name}
                              </td>
                              <td className="py-3.5 px-3 text-slate-500 font-normal whitespace-nowrap">
                                {row.type}
                              </td>
                              <td className="py-3.5 px-3 text-slate-500 font-normal whitespace-nowrap">
                                {row.date}
                              </td>
                              <td className="py-3.5 px-3 whitespace-nowrap">
                                <span className="font-bold text-slate-900">{row.scoreEarned}</span>
                                <span className="text-slate-400"> / {row.totalScore}</span>
                              </td>
                              <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                                <span className="inline-block bg-[#E8F8EE] text-[#16A34A] font-semibold text-[11px] px-3 py-1 rounded-full">
                                  {row.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Mobile-Optimized Attempt Cards for Phone Screens */}
                  <div className="sm:hidden space-y-2.5">
                    {SCREENSHOT_ATTEMPTS.map((row) => (
                      <div
                        key={row.id}
                        onClick={() => {
                          if (row.testId) {
                            router.push(`/test/${row.testId}/analysis`);
                          }
                        }}
                        className="bg-white rounded-xl border border-slate-200/80 p-3.5 shadow-xs hover:border-blue-200 transition-all cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-xs text-slate-900 leading-snug">
                            {row.name}
                          </h4>
                          <span className="shrink-0 bg-[#E8F8EE] text-[#16A34A] font-semibold text-[10px] px-2.5 py-0.5 rounded-full">
                            {row.status}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">
                          <span>{row.type} • {row.date}</span>
                          <span className="font-bold text-slate-900">
                            Score: {row.scoreEarned} / {row.totalScore}
                          </span>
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
                {/* 1. "Your Test Series" Card */}
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                  {/* Top Bar with Dark Navy Background */}
                  <div className="bg-[#0A1C3E] text-white px-5 py-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="w-4 h-4 text-blue-300 stroke-[2]" />
                      <span className="font-bold text-sm tracking-tight">
                        Your Test Series
                      </span>
                    </div>
                    <span className="bg-[#1D68D8] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs">
                      Active
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center shrink-0 border border-blue-100">
                        <BookOpen className="w-4.5 h-4.5 stroke-[1.8]" />
                      </div>
                      <div>
                        <h5 className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                          JEE Main & Advanced
                        </h5>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Purchased on 12 Aug 2025
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center shrink-0 border border-blue-100">
                        <Calendar className="w-4.5 h-4.5 stroke-[1.8]" />
                      </div>
                      <div>
                        <h5 className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                          Validity
                        </h5>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          12 Aug 2025 – 11 Aug 2026
                        </p>
                      </div>
                    </div>

                    {/* View Details Link */}
                    <button
                      onClick={() => setActiveTab("series")}
                      className="w-full pt-3 border-t border-slate-100 text-xs font-semibold text-slate-700 hover:text-[#1D68D8] flex items-center justify-between group transition-colors"
                    >
                      <span>View Details</span>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D68D8] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  </div>
                </div>

                {/* 2. "Quick Actions" Card */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <h4 className="font-bold text-sm text-slate-900 mb-3 tracking-tight">
                    Quick Actions
                  </h4>

                  <div className="space-y-1">
                    {/* Action 1: Start Mock Test */}
                    <button
                      onClick={() => startTest("mock-eng-1-test-1")}
                      className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-all text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center shrink-0 group-hover:bg-[#1D68D8] group-hover:text-white transition-colors">
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                        </div>
                        <div>
                          <p className="font-bold text-xs text-slate-900 group-hover:text-[#1D68D8] transition-colors leading-tight">
                            Start Mock Test
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Begin your next test
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D68D8] group-hover:translate-x-0.5 transition-all" />
                    </button>

                    {/* Action 2: View All Tests */}
                    <button
                      onClick={() => setActiveTab("mocks")}
                      className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-all text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center shrink-0 group-hover:bg-[#1D68D8] group-hover:text-white transition-colors">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-xs text-slate-900 group-hover:text-[#1D68D8] transition-colors leading-tight">
                            View All Tests
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Explore test series
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D68D8] group-hover:translate-x-0.5 transition-all" />
                    </button>

                    {/* Action 3: Check Results */}
                    <button
                      onClick={() => setActiveTab("performance")}
                      className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-all text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center shrink-0 group-hover:bg-[#1D68D8] group-hover:text-white transition-colors">
                          <BarChart2 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-xs text-slate-900 group-hover:text-[#1D68D8] transition-colors leading-tight">
                            Check Results
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Track your performance
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D68D8] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  </div>
                </div>

                {/* 3. "Need Help?" Card */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <h4 className="font-bold text-sm text-slate-900 tracking-tight">
                    Need Help?
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 mb-4 leading-relaxed">
                    Our support team is here for you.
                  </p>

                  <button
                    onClick={() => setSupportModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 hover:border-[#1D68D8] hover:bg-[#EAF2FE]/50 text-slate-700 hover:text-[#1D68D8] font-semibold text-xs transition-all"
                  >
                    <Headphones className="w-4 h-4 text-[#1D68D8]" />
                    <span>Contact Support</span>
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
                  <h2 className="text-xl font-bold text-slate-900">
                    My Enrolled Test Series
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Your active subscriptions, syllabus tracking, and chapter test access.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("home")}
                  className="text-xs font-semibold text-[#1D68D8] hover:underline"
                >
                  ← Back to Dashboard
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center border border-blue-100 shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900">
                          JEE Main & Advanced Complete Prep 2026
                        </h3>
                        <span className="bg-[#E8F8EE] text-[#16A34A] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                          Active
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Validity: 12 Aug 2025 to 11 Aug 2026 • 24 Full Mocks + 60 Chapter Tests
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => startTest("mock-eng-1-test-1")}
                    className="inline-flex items-center gap-2 bg-[#1D68D8] hover:bg-[#1557B0] text-white px-5 py-2.5 rounded-xl font-semibold text-xs shadow-sm transition-all"
                  >
                    <span>Launch Next Mock</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                    <p className="text-xs text-slate-500 font-medium">Physics Syllabus</p>
                    <p className="text-base font-bold text-slate-900 mt-1">18/22 Topics Covered</p>
                    <div className="h-2 w-full bg-slate-200 rounded-full mt-3 overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full w-[80%]" />
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                    <p className="text-xs text-slate-500 font-medium">Chemistry Syllabus</p>
                    <p className="text-base font-bold text-slate-900 mt-1">16/20 Topics Covered</p>
                    <div className="h-2 w-full bg-slate-200 rounded-full mt-3 overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full w-[80%]" />
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                    <p className="text-xs text-slate-500 font-medium">Mathematics Syllabus</p>
                    <p className="text-base font-bold text-slate-900 mt-1">14/20 Topics Covered</p>
                    <div className="h-2 w-full bg-slate-200 rounded-full mt-3 overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full w-[70%]" />
                    </div>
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
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Computer-Based Mock Tests (CBT)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Official NTA timed interface, marking scheme (+4 / -1), and verified text solutions.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {(["All", "JEE Main", "NEET UG"] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setTestFilter(cat)}
                      className={`text-xs font-semibold px-3.5 py-1.5 rounded-xl transition-all ${
                        testFilter === cat
                          ? "bg-[#1D68D8] text-white shadow-xs"
                          : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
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
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#EAF2FE] text-[#1D68D8]">
                          {test.badge}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {test.difficulty}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-slate-900 leading-snug">
                        {test.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                        {test.syllabus}
                      </p>

                      <div className="flex items-center gap-2.5 text-xs text-slate-600 mt-4 font-medium">
                        <span>{test.questions} Qs</span>
                        <span>•</span>
                        <span>{test.duration} Mins</span>
                        <span>•</span>
                        <span>{test.marks} Marks</span>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => startTest(test.id)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#1D68D8] hover:bg-[#1557B0] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
                      >
                        <span>Start Test</span>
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
                  <h2 className="text-xl font-bold text-slate-900">
                    Previous Year Questions (PYQs)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Official solved papers from 2015 to 2025 with step-by-step verified solutions.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("home")}
                  className="text-xs font-semibold text-[#1D68D8] hover:underline"
                >
                  ← Back to Dashboard
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { year: "2025 Session 1", title: "JEE Main 2025 Jan Session (All Shifts)", questions: 300, marks: 1200 },
                  { year: "2024 Session 2", title: "JEE Main 2024 April Session", questions: 300, marks: 1200 },
                  { year: "2024 Session 1", title: "JEE Main 2024 January Session", questions: 300, marks: 1200 },
                  { year: "2023 Full Set", title: "JEE Main 2023 Archive (All 24 Shifts)", questions: 720, marks: 2880 },
                  { year: "NEET 2024", title: "NEET UG 2024 Official Question Paper", questions: 200, marks: 720 },
                  { year: "NEET 2023", title: "NEET UG 2023 Official Question Paper", questions: 200, marks: 720 },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#EAF2FE] text-[#1D68D8]">
                        {item.year}
                      </span>
                      <h3 className="font-bold text-sm text-slate-900 mt-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5">
                        {item.questions} MCQs & Numerical Questions with full text solutions.
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600">
                        {item.marks} Total Marks
                      </span>
                      <button
                        onClick={() => startTest("mock-eng-1-test-4")}
                        className="py-1.5 px-3 rounded-lg bg-[#1D68D8] hover:bg-[#1557B0] text-white text-xs font-semibold flex items-center gap-1.5"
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
                  <h2 className="text-xl font-bold text-slate-900">
                    Performance & Diagnostics
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Track accuracy trends, subject mastery, and All India Rank benchmarks.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("home")}
                  className="text-xs font-semibold text-[#1D68D8] hover:underline"
                >
                  ← Back to Dashboard
                </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Tests Completed</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">4</p>
                  <span className="text-xs text-emerald-600 font-semibold mt-1 inline-block">
                    +1 this week
                  </span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Overall Accuracy</p>
                  <p className="text-2xl font-bold text-[#1D68D8] mt-1">74.2%</p>
                  <span className="text-xs text-slate-400 font-medium mt-1 inline-block">
                    Target: 80%
                  </span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Projected AIR</p>
                  <p className="text-2xl font-bold text-purple-600 mt-1">Top 4.2%</p>
                  <span className="text-xs text-purple-600 font-semibold mt-1 inline-block">
                    95.8th Percentile
                  </span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Daily Streak</p>
                  <p className="text-2xl font-bold text-amber-500 mt-1">5 Days 🔥</p>
                  <span className="text-xs text-slate-400 font-medium mt-1 inline-block">
                    Consistency high
                  </span>
                </div>
              </div>

              {/* Subject Breakdown Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
                <h3 className="font-bold text-sm sm:text-base text-slate-900">
                  Subject-wise Accuracy & Speed
                </h3>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                      <span>Physics (Mechanics & Electrodynamics)</span>
                      <span>72% Accuracy</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full w-[72%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                      <span>Chemistry (Organic & Physical)</span>
                      <span>81% Accuracy</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full w-[81%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                      <span>Mathematics (Calculus & Algebra)</span>
                      <span>68% Accuracy</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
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
                  <h2 className="text-xl font-bold text-slate-900">
                    All Test Attempts
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Detailed record of your tests, time spent, and complete question reviews.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("home")}
                  className="text-xs font-semibold text-[#1D68D8] hover:underline"
                >
                  ← Back to Dashboard
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-medium text-xs">
                        <th className="py-3.5 px-6">Test Name</th>
                        <th className="py-3.5 px-4">Type</th>
                        <th className="py-3.5 px-4">Date</th>
                        <th className="py-3.5 px-4">Score</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {SCREENSHOT_ATTEMPTS.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3.5 px-6 font-semibold text-slate-800">
                            {row.name}
                          </td>
                          <td className="py-3.5 px-4 text-slate-500">{row.type}</td>
                          <td className="py-3.5 px-4 text-slate-500">{row.date}</td>
                          <td className="py-3.5 px-4">
                            <span className="font-bold text-slate-900">{row.scoreEarned}</span>
                            <span className="text-slate-400"> / {row.totalScore}</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-block bg-[#E8F8EE] text-[#16A34A] font-semibold text-[11px] px-3 py-1 rounded-full">
                              {row.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-6 text-right space-x-2">
                            <button
                              onClick={() => router.push(`/test/${row.testId}/analysis`)}
                              className="py-1 px-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#1D68D8] font-semibold text-xs transition-colors"
                            >
                              Review Solutions
                            </button>
                            <button
                              onClick={() => startTest(row.testId)}
                              className="py-1 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors"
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
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2FE] text-[#1D68D8] flex items-center justify-center">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    Contact ExamBoost Support
                  </h4>
                  <p className="text-xs text-slate-500">
                    We're available 7 days a week for students
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSupportModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 transition-colors"
              >
                <MessageSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-xs">WhatsApp Student Desk</p>
                  <p className="text-[11px] text-emerald-700">Instant doubt & login assistance</p>
                </div>
              </a>

              <a
                href="mailto:support@examboost.in"
                className="flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 transition-colors"
              >
                <Mail className="w-5 h-5 text-[#1D68D8] shrink-0" />
                <div>
                  <p className="font-bold text-xs">Email: support@examboost.in</p>
                  <p className="text-[11px] text-slate-500">Response within 2 hours</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800">
                <Phone className="w-5 h-5 text-[#1D68D8] shrink-0" />
                <div>
                  <p className="font-bold text-xs">Toll Free: 1800-890-XXXX</p>
                  <p className="text-[11px] text-slate-500">Mon - Sat: 9:00 AM to 8:00 PM</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSupportModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Notifications Modal */}
      {notificationsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <Bell className="w-5 h-5 text-[#1D68D8]" />
                <h4 className="font-bold text-sm text-slate-900">Notifications</h4>
              </div>
              <button
                onClick={() => setNotificationsOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-xs">
                <p className="font-bold text-slate-900">JEE Main 2025 Test Series Live</p>
                <p className="text-slate-600 mt-1">
                  New Mathematics and Organic Chemistry chapter tests are now available in your portal.
                </p>
                <span className="text-[11px] text-slate-400 mt-2 block">10 Oct 2025</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <p className="font-bold text-slate-900">Score Improvement Alert</p>
                <p className="text-slate-600 mt-1">
                  You scored 68/100 in Mathematics. Your speed improved by 14% compared to your previous attempt!
                </p>
                <span className="text-[11px] text-slate-400 mt-2 block">08 Oct 2025</span>
              </div>
            </div>

            <button
              onClick={() => setNotificationsOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs"
            >
              Mark All as Read
            </button>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h4 className="font-bold text-sm text-slate-900">Student Profile</h4>
              <button
                onClick={() => setProfileModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#0A1C3E] text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-md">
                {studentInfo.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h5 className="font-bold text-sm text-slate-900">{studentInfo.name}</h5>
                <p className="text-xs text-slate-500">{studentInfo.email}</p>
                <span className="inline-block mt-1 text-[11px] font-semibold bg-[#EAF2FE] text-[#1D68D8] px-2.5 py-0.5 rounded-full">
                  {studentInfo.targetExam} Aspirant
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500">Subscription Status:</span>
                <span className="font-bold text-emerald-600">Active (Full Access)</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500">Validity:</span>
                <span className="font-bold text-slate-800">12 Aug 2025 – 11 Aug 2026</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500">CBT Engine:</span>
                <span className="font-bold text-slate-800">Official NTA Mode</span>
              </div>
            </div>

            <button
              onClick={() => setProfileModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#1D68D8] hover:bg-[#1557B0] text-white font-semibold text-xs"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

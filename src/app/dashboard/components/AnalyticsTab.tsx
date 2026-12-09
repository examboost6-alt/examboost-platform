"use client";

import React, { useState, useEffect } from "react";
import {
  BarChart3,
  TrendingUp,
  Target,
  Zap,
  Award,
  ArrowRight,
  RotateCcw,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";
import { useRouter } from "next/navigation";

interface AnalyticsTabProps {
  examData: ExamData;
  student: {
    name: string;
    email: string;
    targetExam: string;
  };
  onStartTest: (testId?: string) => void;
}

export default function AnalyticsTab({
  examData,
  student,
  onStartTest,
}: AnalyticsTabProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scoreData = examData.scoreTrend;
  const subjectData = examData.subjectPerformance;

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-[#0C2456] via-[#153D8A] to-[#1A5EA1] rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <GlassIcon3D icon={BarChart3} variant="amber" size="lg" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-white">
                  Performance & Forensic Analytics
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-900">
                  {examData.stats.percentile} Percentile
                </span>
              </div>
              <p className="text-xs text-blue-100 mt-1">
                Deep dive into your accuracy, time management, and predicted All
                India Rank for {examData.shortName}.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/15">
            <div>
              <p className="text-[10px] text-blue-200">Predicted Rank</p>
              <p className="text-sm font-black text-amber-300">
                {examData.stats.estimatedAir}
              </p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div>
              <p className="text-[10px] text-blue-200">Accuracy</p>
              <p className="text-sm font-black text-white">
                {examData.stats.accuracy}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Analytics Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Award} variant="blue" size="sm" />
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Average Score</p>
              <p className="text-lg font-black text-slate-900">
                {examData.stats.avgScore}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-emerald-600 font-bold mt-2">
            +18% from first diagnostic
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Target} variant="emerald" size="sm" />
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Overall Accuracy</p>
              <p className="text-lg font-black text-slate-900">
                {examData.stats.accuracy}%
              </p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">
            Top 5% candidate benchmark: 82%
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Zap} variant="orange" size="sm" />
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Study Streak</p>
              <p className="text-lg font-black text-slate-900">
                {examData.stats.streakDays} Days
              </p>
            </div>
          </div>
          <p className="text-[10px] text-orange-600 font-bold mt-2">
            Consistency flame active!
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Clock} variant="purple" size="sm" />
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Study Hours (Week)</p>
              <p className="text-lg font-black text-slate-900">
                {examData.stats.studyHoursThisWeek} Hours
              </p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">
            Avg 3.7 hrs/day practice
          </p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Score Trend Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Score Progression Trend
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Comparison of your test scores vs. average and top scorers
              </p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
              Last {scoreData.length} Mocks
            </span>
          </div>

          <div className="h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={scoreData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1A5EA1" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#1A5EA1" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="test"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                  />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0F172A",
                      borderColor: "#1E293B",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    name="Your Score"
                    stroke="#1A5EA1"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#scoreGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="avgScore"
                    name="Avg Aspirant"
                    stroke="#94a3b8"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    fill="transparent"
                  />
                  <Area
                    type="monotone"
                    dataKey="topperScore"
                    name="Top 1% Score"
                    stroke="#F59E0B"
                    strokeWidth={1.5}
                    fill="transparent"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                Loading analytics...
              </div>
            )}
          </div>
        </div>

        {/* Subject Accuracy Bar Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Subject-wise Accuracy & Speed
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Accuracy percentage achieved per subject
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={subjectData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="subject"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0F172A",
                      borderColor: "#1E293B",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="accuracy"
                    name="Accuracy %"
                    radius={[6, 6, 0, 0]}
                    fill="#1A5EA1"
                  >
                    {subjectData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.accuracy >= 85
                            ? "#10B981"
                            : entry.accuracy >= 75
                            ? "#1A5EA1"
                            : "#F59E0B"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                Loading accuracy data...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Strengths and Weaknesses Matrix */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Topic Mastery Matrix
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Identify where you score easily and topics that need revision
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {examData.topicStrengths.map((t, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border flex flex-col justify-between ${
                t.status === "Strong"
                  ? "bg-emerald-50/60 border-emerald-200 text-emerald-900"
                  : t.status === "Average"
                  ? "bg-blue-50/60 border-blue-200 text-blue-900"
                  : "bg-amber-50/60 border-amber-200 text-amber-900"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {t.subject}
                </span>
                <span
                  className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                    t.status === "Strong"
                      ? "bg-emerald-200 text-emerald-800"
                      : t.status === "Average"
                      ? "bg-blue-200 text-blue-800"
                      : "bg-amber-200 text-amber-800"
                  }`}
                >
                  {t.status}
                </span>
              </div>
              <p className="text-xs font-bold text-slate-900 mt-2 mb-3">
                {t.topic}
              </p>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-semibold text-slate-600">
                  <span>Mastery Level</span>
                  <span>{t.mastery}%</span>
                </div>
                <div className="h-1.5 bg-white rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      t.status === "Strong"
                        ? "bg-emerald-500"
                        : t.status === "Average"
                        ? "bg-blue-600"
                        : "bg-amber-500"
                    }`}
                    style={{ width: `${t.mastery}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Test Attempt History */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Mock Test Attempt History
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Review your complete solutions, question-by-question analysis, and
              marking breakdown
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {examData.mockPapers
            .filter((p) => p.status === "completed")
            .map((test) => (
              <div
                key={test.id}
                className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <GlassIcon3D icon={CheckCircle2} variant="emerald" size="sm" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-slate-900">
                        {test.title}
                      </p>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                        {test.badge}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Score:{" "}
                      <strong className="text-slate-700">
                        {test.score} / {test.maxScore}
                      </strong>{" "}
                      · Accuracy:{" "}
                      <strong className="text-slate-700">
                        {Math.round(((test.score || 0) / test.maxScore) * 100)}%
                      </strong>{" "}
                      · {test.duration}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() =>
                      router.push(
                        `/test/${test.id}/analysis?score=${test.score || 180}&correct=45&incorrect=10&unattempted=20`
                      )
                    }
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-xl border border-blue-200 hover:bg-blue-50 transition-colors flex items-center gap-1"
                  >
                    Review Solutions <ArrowRight className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => onStartTest(test.id)}
                    className="text-xs font-bold text-slate-600 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                    title="Re-attempt test"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

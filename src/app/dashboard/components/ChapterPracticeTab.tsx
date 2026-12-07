"use client";

import React, { useState } from "react";
import {
  Layers,
  Sparkles,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Play,
  Flame,
  Search,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";
import { useRouter } from "next/navigation";

interface ChapterPracticeTabProps {
  examData: ExamData;
  onStartTest: (testId?: string) => void;
}

export default function ChapterPracticeTab({
  examData,
  onStartTest,
}: ChapterPracticeTabProps) {
  const router = useRouter();
  const [activeSubject, setActiveSubject] = useState<string>(
    examData.subjects[0] || "Physics"
  );
  const [searchQuery, setSearchQuery] = useState("");

  React.useEffect(() => {
    if (examData.subjects.length > 0 && !examData.subjects.includes(activeSubject)) {
      setActiveSubject(examData.subjects[0]);
    }
  }, [examData, activeSubject]);

  const chapters = examData.chapters[activeSubject] || [];
  const filteredChapters = chapters.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top AI Generator Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 rounded-2xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <GlassIcon3D icon={Sparkles} variant="purple" size="lg" />
          <div>
            <h2 className="text-xl font-extrabold text-white">
              AI Adaptive Chapter Drills
            </h2>
            <p className="text-xs text-indigo-200 mt-1 max-w-xl">
              Target individual high-weightage chapters. Choose your topics and
              difficulty to auto-generate a targeted 15 to 30 question drill.
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            router.push(
              `/series/${examData.series[0]?.id || "mock-eng-1"}/ai-generator`
            )
          }
          className="bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-slate-900" />
          Launch AI Question Generator
        </button>
      </div>

      {/* Subject Tabs and Search */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        {/* Subject pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto">
          {examData.subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setActiveSubject(sub)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeSubject === sub
                  ? "bg-[#1A5EA1] text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder={`Search ${activeSubject} chapters...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-blue-400"
          />
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredChapters.map((ch, idx) => {
          const percent = Math.round(
            (ch.completedCount / ch.questionsCount) * 100
          );
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      ch.difficulty === "Hard"
                        ? "bg-rose-50 text-rose-700 border border-rose-200"
                        : ch.difficulty === "Medium"
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    }`}
                  >
                    {ch.difficulty}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {ch.questionsCount} Questions
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {ch.name}
                </h4>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-slate-500">
                    {ch.completedCount} / {ch.questionsCount} solved
                  </span>
                  <span className="font-bold text-slate-800">{percent}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <button
                  onClick={() =>
                    router.push(
                      `/series/${examData.series[0]?.id || "mock-eng-1"}/ai-generator`
                    )
                  }
                  className="w-full mt-2 py-2 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <Play className="w-3 h-3 text-blue-600" /> Practice Drill
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

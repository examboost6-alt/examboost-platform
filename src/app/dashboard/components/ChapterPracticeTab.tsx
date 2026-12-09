"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Play,
  Search,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import type { LiveDashboardModel } from "../liveAdapter";

interface ChapterPracticeTabProps {
  model: LiveDashboardModel;
  onStartChapterDrill: (subject: string, chapterName: string) => void;
  onOpenAiBuilder: () => void;
}

export default function ChapterPracticeTab({
  model,
  onStartChapterDrill,
  onOpenAiBuilder,
}: ChapterPracticeTabProps) {
  const [activeSubject, setActiveSubject] = useState<string>(
    model.subjects[0] || "Physics"
  );
  const [classFilter, setClassFilter] = useState<"All" | "11th" | "12th">("All");
  const [searchQuery, setSearchQuery] = useState("");

  React.useEffect(() => {
    if (model.subjects.length > 0 && !model.subjects.includes(activeSubject)) {
      setActiveSubject(model.subjects[0]);
    }
  }, [model.subjects, activeSubject]);

  const chapters = model.chaptersBySubject[activeSubject] || [];
  const filteredChapters = chapters.filter((c) => {
    if (classFilter !== "All" && c.classLevel !== classFilter) return false;
    return c.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Top AI Generator Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 rounded-2xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <GlassIcon3D icon={Sparkles} variant="purple" size="lg" />
          <div>
            <h2 className="text-xl font-extrabold text-white">
              AI Adaptive Chapter Drills ({model.activeWorkspace?.examLabel || "Practice"})
            </h2>
            <p className="text-xs text-indigo-200 mt-1 max-w-xl">
              Target individual high-weightage NCERT chapters or build a multi-chapter
              custom exam paper directly in your dashboard.
            </p>
          </div>
        </div>

        {model.activeWorkspace?.allowCustomBuilder && (
          <button
            type="button"
            onClick={onOpenAiBuilder}
            className="bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2 shrink-0"
          >
            <Sparkles className="w-4 h-4 text-slate-900" />
            Launch Custom Test Builder
          </button>
        )}
      </div>

      {/* Subject Tabs, Class Filter & Search */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto">
          {model.subjects.map((sub) => (
            <button
              key={sub}
              type="button"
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

        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {(["All", "11th", "12th"] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setClassFilter(cls)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  classFilter === cls
                    ? "bg-white text-[#1A5EA1] shadow-xs"
                    : "text-slate-600"
                }`}
              >
                {cls === "All" ? "All" : `Class ${cls}`}
              </button>
            ))}
          </div>

          <div className="relative flex-1 sm:w-64">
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
      </div>

      {/* Chapters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredChapters.map((ch) => {
          const percent = Math.min(
            100,
            Math.round((ch.practicedCount / ch.questionsCount) * 100)
          );
          return (
            <div
              key={ch.name}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                    Class {ch.classLevel}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    NCERT Aligned
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {ch.name}
                </h4>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-slate-500">
                    {ch.practicedCount > 0
                      ? `${ch.practicedCount} Qs practiced`
                      : "Not started yet"}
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
                  type="button"
                  onClick={() => onStartChapterDrill(activeSubject, ch.name)}
                  className="w-full mt-2 py-2 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <Play className="w-3 h-3 text-blue-600" /> Start Chapter Drill (15 Qs)
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

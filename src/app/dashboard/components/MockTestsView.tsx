"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Filter,
  Play,
  RotateCcw,
  Search,
} from "lucide-react";
import type {
  EntitledWorkspace,
  InProgressTestState,
  StoredTestAttempt,
  WorkspaceKey,
  WorkspaceMockTest,
} from "@/lib/studentEntitlements";

interface MockTestsViewProps {
  workspaces: EntitledWorkspace[];
  activeWorkspace: EntitledWorkspace | null;
  attempts: StoredTestAttempt[];
  inProgressTests: Record<string, InProgressTestState>;
  globalSearch: string;
  onSelectWorkspace: (key: WorkspaceKey) => void;
  onStartTest: (testId: string) => void;
}

export default function MockTestsView({
  workspaces,
  activeWorkspace,
  attempts,
  inProgressTests,
  globalSearch,
  onSelectWorkspace,
  onStartTest,
}: MockTestsViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "not_attempted" | "attempted" | "completed"
  >("all");
  const [localSearch, setLocalSearch] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "duration_asc" | "questions_desc">(
    "default"
  );

  const searchTerm = (localSearch || globalSearch).trim().toLowerCase();

  const availableCategories = useMemo(() => {
    const list = activeWorkspace?.mockTests || [];
    const set = new Set<string>(list.map((m) => m.categoryType));
    return ["all", ...Array.from(set)];
  }, [activeWorkspace]);

  const getTestStatus = (test: WorkspaceMockTest) => {
    if (inProgressTests[test.id]) return "in_progress" as const;
    if (attempts.some((a) => a.testId === test.id)) return "completed" as const;
    return "not_attempted" as const;
  };

  const filteredTests = useMemo(() => {
    const base = activeWorkspace?.mockTests || [];
    const filtered = base.filter((test) => {
      if (categoryFilter !== "all" && test.categoryType !== categoryFilter) {
        return false;
      }
      const st = getTestStatus(test);
      if (statusFilter === "not_attempted" && st !== "not_attempted") return false;
      if (statusFilter === "attempted" && st === "not_attempted") return false;
      if (statusFilter === "completed" && st !== "completed") return false;

      if (searchTerm) {
        const hay = `${test.title} ${test.examLabel} ${test.categoryType} ${test.difficulty || ""}`.toLowerCase();
        if (!hay.includes(searchTerm)) return false;
      }
      return true;
    });

    if (sortBy === "duration_asc") {
      return [...filtered].sort((a, b) => a.durationMinutes - b.durationMinutes);
    }
    if (sortBy === "questions_desc") {
      return [...filtered].sort((a, b) => b.totalQuestions - a.totalQuestions);
    }
    return filtered;
  }, [activeWorkspace, categoryFilter, statusFilter, searchTerm, sortBy, attempts, inProgressTests]);

  if (!activeWorkspace) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-sm font-bold text-[#102C63]">
          Purchase an exam test series to access mock examinations.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Workspace Selector */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full bg-[#EAF4FF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#102C63]">
            {activeWorkspace.examLabel}
          </span>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-[#102C63] dark:text-white">
            Choose Your Next Mock Test
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Showing only mock tests included in your enrolled {activeWorkspace.examLabel} package.
          </p>
        </div>

        {/* Multi-Workspace Quick Switcher (strictly owned exams only) */}
        {workspaces.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {workspaces.map((ws) => (
              <button
                key={ws.workspaceKey}
                type="button"
                onClick={() => {
                  onSelectWorkspace(ws.workspaceKey);
                  setCategoryFilter("all");
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                  ws.workspaceKey === activeWorkspace.workspaceKey
                    ? "border-[#102C63] bg-[#102C63] text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {ws.examLabel}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          {/* Search */}
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder={`Search ${activeWorkspace.examLabel} tests...`}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F6F8FC] dark:bg-slate-800 py-2.5 pr-4 pl-10 text-xs font-medium text-[#102C63] dark:text-white outline-none focus:border-[#102C63]"
            />
          </div>

          {/* Status Filter */}
          <div className="flex flex-wrap items-center gap-1.5 md:col-span-5">
            {(
              [
                { id: "all", label: "All Tests" },
                { id: "not_attempted", label: "Not Attempted" },
                { id: "attempted", label: "Attempted" },
                { id: "completed", label: "Completed" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                  statusFilter === opt.id
                    ? "bg-[#FF6B16] text-white"
                    : "bg-[#F6F8FC] dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              aria-label="Sort mock tests"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F6F8FC] dark:bg-slate-800 px-3 py-2.5 text-xs font-bold text-[#102C63] dark:text-white outline-none"
            >
              <option value="default">Recommended Order</option>
              <option value="duration_asc">Shortest Duration</option>
              <option value="questions_desc">Most Questions</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <Filter className="h-3.5 w-3.5" />
            Category:
          </span>
          {availableCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                categoryFilter === cat
                  ? "bg-[#102C63] text-white"
                  : "bg-[#EAF4FF]/70 text-[#102C63] hover:bg-[#EAF4FF]"
              }`}
            >
              {cat === "all" ? "All Categories" : `${cat} Tests`}
            </button>
          ))}
          <span className="ml-auto text-xs font-semibold text-slate-500">
            {filteredTests.length} test{filteredTests.length === 1 ? "" : "s"}
          </span>
        </div>
      </div>

      {/* Mock Test Cards Grid */}
      {filteredTests.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-extrabold text-[#102C63]">
            No matching mock tests found
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Clear your search or status filter to see all available tests in{" "}
            {activeWorkspace.examLabel}.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter("all");
              setStatusFilter("all");
              setLocalSearch("");
            }}
            className="mt-4 rounded-xl bg-[#102C63] px-4 py-2 text-xs font-bold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredTests.map((test) => {
            const st = getTestStatus(test);
            const latestAttempt = attempts.find((a) => a.testId === test.id);

            return (
              <div
                key={test.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs transition-all hover:border-[#102C63]/35 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#EAF4FF] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#102C63]">
                      {test.categoryType}
                    </span>

                    {st === "in_progress" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                        In Progress
                      </span>
                    ) : st === "completed" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" />
                        Completed
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                        Not Attempted
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-extrabold text-[#102C63] dark:text-white leading-snug">
                    {test.title}
                  </h3>

                  <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[#F6F8FC] dark:bg-slate-800/50 p-3 text-center text-xs">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-400">
                        Questions
                      </p>
                      <p className="mt-0.5 font-extrabold text-[#102C63] dark:text-white">
                        {test.totalQuestions}
                      </p>
                    </div>
                    <div className="border-x border-slate-200/80 dark:border-slate-700">
                      <p className="text-[10px] font-bold uppercase text-slate-400">
                        Marks
                      </p>
                      <p className="mt-0.5 font-extrabold text-[#102C63] dark:text-white">
                        {test.maxMarks}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-400">
                        Duration
                      </p>
                      <p className="mt-0.5 font-extrabold text-[#102C63] dark:text-white">
                        {test.durationMinutes}m
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    {test.difficulty && <span>Level: {test.difficulty}</span>}
                    {latestAttempt && (
                      <span className="text-[#087C72] font-bold">
                        Last Score: {latestAttempt.score}/{latestAttempt.maxMarks} ({latestAttempt.accuracy}%)
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onStartTest(test.id)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition-colors ${
                      st === "in_progress"
                        ? "bg-amber-600 hover:bg-amber-700"
                        : st === "completed"
                          ? "bg-[#102C63] hover:bg-[#193F87]"
                          : "bg-[#FF6B16] hover:bg-[#EA5A08]"
                    }`}
                  >
                    {st === "in_progress" ? (
                      <>
                        <Play className="h-3.5 w-3.5 fill-white" />
                        Resume Test
                      </>
                    ) : st === "completed" ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        Retake Test
                      </>
                    ) : (
                      <>
                        Start Test
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

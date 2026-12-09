"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Clock,
  Eye,
  FileText,
  History,
  Search,
} from "lucide-react";
import type {
  EntitledWorkspace,
  StoredTestAttempt,
} from "@/lib/studentEntitlements";
import { formatDurationCompact, formatShortDate } from "../types";

interface HistoryViewProps {
  attempts: StoredTestAttempt[];
  workspaces: EntitledWorkspace[];
  globalSearch: string;
}

export default function HistoryView({
  attempts,
  workspaces,
  globalSearch,
}: HistoryViewProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [examFilter, setExamFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState<"all" | "7d" | "30d">("all");

  const effectiveSearch = (search || globalSearch).trim().toLowerCase();

  const examOptions = useMemo(() => {
    const names = new Set<string>(workspaces.map((w) => w.examLabel));
    attempts.forEach((a) => names.add(a.examLabel));
    return ["all", ...Array.from(names)];
  }, [workspaces, attempts]);

  const subjectOptions = useMemo(() => {
    const subs = new Set<string>();
    attempts.forEach((a) =>
      (a.subjectBreakdown || []).forEach((s) => subs.add(s.subject))
    );
    return ["all", ...Array.from(subs)];
  }, [attempts]);

  const filteredAttempts = useMemo(() => {
    const now = Date.now();
    return attempts.filter((a) => {
      if (examFilter !== "all" && a.examLabel !== examFilter) return false;
      if (typeFilter !== "all" && a.testType !== typeFilter) return false;
      if (
        subjectFilter !== "all" &&
        !(a.subjectBreakdown || []).some((s) => s.subject === subjectFilter)
      ) {
        return false;
      }
      if (dateFilter !== "all") {
        const diffDays =
          (now - new Date(a.completedAt).getTime()) / (1000 * 60 * 60 * 24);
        if (dateFilter === "7d" && diffDays > 7) return false;
        if (dateFilter === "30d" && diffDays > 30) return false;
      }
      if (effectiveSearch) {
        const hay = `${a.testTitle} ${a.examLabel} ${a.testType}`.toLowerCase();
        if (!hay.includes(effectiveSearch)) return false;
      }
      return true;
    });
  }, [attempts, examFilter, typeFilter, subjectFilter, dateFilter, effectiveSearch]);

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block rounded-full bg-[#EAF4FF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#102C63]">
          Submission Records
        </span>
        <h2 className="mt-2 text-2xl font-black text-[#102C63] dark:text-white">
          Test History
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Review previous mock attempts, custom practice sessions, scores, and full solutions.
        </p>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:grid-cols-5">
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by test name or exam..."
            className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] py-2 pr-3 pl-9 text-xs font-medium text-[#102C63] outline-none"
          />
        </div>

        <select
          value={examFilter}
          onChange={(e) => setExamFilter(e.target.value)}
          aria-label="Filter history by exam"
          className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#102C63]"
        >
          {examOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt === "all" ? "All Examinations" : opt}
            </option>
          ))}
        </select>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          aria-label="Filter history by subject"
          className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#102C63]"
        >
          {subjectOptions.map((s) => (
            <option key={s} value={s}>
              {s === "all" ? "All Subjects" : s}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-2 gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by test type"
            className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-2.5 py-2 text-xs font-bold text-[#102C63]"
          >
            <option value="all">All Types</option>
            <option value="Mock Test">Mock Test</option>
            <option value="Custom Test">Custom</option>
          </select>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value as any)}
            aria-label="Filter by date"
            className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-2.5 py-2 text-xs font-bold text-[#102C63]"
          >
            <option value="all">All Dates</option>
            <option value="7d">Last 7d</option>
            <option value="30d">Last 30d</option>
          </select>
        </div>
      </div>

      {/* History List / Table */}
      {filteredAttempts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <History className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-3 text-sm font-extrabold text-[#102C63]">
            No Test History Found
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Submitted mock exams and custom tests will appear here with scores and
            question-wise review links.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-[#F6F8FC] text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3.5">Test Name</th>
                  <th className="px-4 py-3.5">Exam</th>
                  <th className="px-4 py-3.5">Attempt Date</th>
                  <th className="px-4 py-3.5">Score</th>
                  <th className="px-4 py-3.5">Accuracy</th>
                  <th className="px-4 py-3.5">Time Taken</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAttempts.map((att) => (
                  <tr key={att.attemptId} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#102C63]">{att.testTitle}</p>
                      <span className="text-[10px] font-semibold text-slate-400">
                        {att.testType}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-semibold text-slate-700">
                      {att.examLabel}
                    </td>
                    <td className="px-4 py-4 text-slate-500">
                      {formatShortDate(att.completedAt)}
                    </td>
                    <td className="px-4 py-4 font-black text-[#102C63]">
                      {att.score} / {att.maxMarks}
                    </td>
                    <td className="px-4 py-4 font-bold text-[#087C72]">
                      {att.accuracy}%
                    </td>
                    <td className="px-4 py-4 text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {formatDurationCompact(att.timeTakenSeconds)}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                        Completed
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          router.push(
                            `/test/${att.testId}/analysis?attemptId=${encodeURIComponent(att.attemptId)}&score=${att.score}&correct=${att.correctCount}&incorrect=${att.incorrectCount}&unattempted=${att.unattemptedCount}&timeTaken=${att.timeTakenSeconds}`
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-xl bg-[#102C63] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#193F87]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Review Test
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

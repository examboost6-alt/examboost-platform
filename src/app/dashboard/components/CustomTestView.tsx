"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  Loader2,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { SYLLABUS } from "@/app/test/[testId]/mockData";
import type {
  CustomTestRecord,
  EntitledWorkspace,
  WorkspaceKey,
} from "@/lib/studentEntitlements";

interface CustomTestViewProps {
  workspaces: EntitledWorkspace[];
  activeWorkspace: EntitledWorkspace | null;
  customTests: CustomTestRecord[];
  onSaveCustomTest: (record: CustomTestRecord) => Promise<void>;
}

const BOTANY_CHAPTER_SET = new Set([
  "The Living World",
  "Biological Classification",
  "Plant Kingdom",
  "Morphology of Flowering Plants",
  "Anatomy of Flowering Plants",
  "Cell: The Unit of Life",
  "Cell Cycle and Division",
  "Photosynthesis",
  "Respiration in Plants",
  "Plant Growth",
  "Reproduction in Organisms",
  "Sexual Reproduction in Plants",
  "Principles of Inheritance",
  "Molecular Basis of Inheritance",
  "Organisms & Populations",
  "Ecosystem",
  "Biodiversity & Conservation",
]);

export default function CustomTestView({
  workspaces,
  activeWorkspace,
  customTests,
  onSaveCustomTest,
}: CustomTestViewProps) {
  const router = useRouter();
  const builderWorkspaces = useMemo(
    () => workspaces.filter((w) => w.allowCustomBuilder),
    [workspaces]
  );

  const [selectedWsKey, setSelectedWsKey] = useState<WorkspaceKey>(
    () =>
      (activeWorkspace?.allowCustomBuilder
        ? activeWorkspace.workspaceKey
        : builderWorkspaces[0]?.workspaceKey) || "jee-main"
  );

  const chosenWorkspace = useMemo(
    () =>
      builderWorkspaces.find((w) => w.workspaceKey === selectedWsKey) ||
      builderWorkspaces[0] ||
      null,
    [builderWorkspaces, selectedWsKey]
  );

  const isMedical = chosenWorkspace?.streamType === "Medical";
  const isAdvancedMode = chosenWorkspace?.customBuilderMode === "advanced";

  const subjectsList = useMemo(
    () =>
      isMedical
        ? ["Physics", "Chemistry", "Botany", "Zoology"]
        : ["Physics", "Chemistry", "Mathematics"],
    [isMedical]
  );

  const [selectedSubject, setSelectedSubject] = useState<string>("Physics");
  const [classFilter, setClassFilter] = useState<"All" | "11th" | "12th">("All");
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<string>("Mixed");
  const [questionCount, setQuestionCount] = useState<number>(30);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  const chapterPool = useMemo(() => {
    const streamArr = isMedical ? SYLLABUS.Medical : SYLLABUS.Engineering;
    let rawChapters: { name: string; class: string }[] = [];

    if (isMedical && (selectedSubject === "Botany" || selectedSubject === "Zoology")) {
      const bio = streamArr.find((s: any) => s.subject === "Biology")?.chapters || [];
      rawChapters = bio.filter((ch: any) =>
        selectedSubject === "Botany"
          ? BOTANY_CHAPTER_SET.has(ch.name)
          : !BOTANY_CHAPTER_SET.has(ch.name)
      );
    } else {
      rawChapters =
        streamArr.find((s: any) => s.subject === selectedSubject)?.chapters || [];
    }

    if (classFilter === "All") return rawChapters;
    return rawChapters.filter((ch) => ch.class === classFilter);
  }, [isMedical, selectedSubject, classFilter]);

  const toggleChapter = (name: string) => {
    setSelectedChapters((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const estimatedMinutes = Math.max(15, questionCount);

  const handleGenerateAndStart = async () => {
    setGenError(null);
    if (!chosenWorkspace) return;
    if (selectedChapters.length === 0) {
      setGenError("Please select at least 1 chapter in Step 3 before generating your test.");
      return;
    }

    setIsGenerating(true);
    try {
      const stream: "Engineering" | "Medical" = isMedical ? "Medical" : "Engineering";
      const aiParams = {
        examType: stream,
        subject: selectedSubject,
        selectedChapters,
        difficulty,
        questionCount,
        seriesId: String(chosenWorkspace.primarySeriesId),
      };

      if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem("aiMockParams", JSON.stringify(aiParams));
      }

      const record: CustomTestRecord = {
        id: `custom-${Date.now()}`,
        title: `${chosenWorkspace.examLabel} · ${selectedSubject} (${selectedChapters.length} Ch)`,
        workspaceKey: chosenWorkspace.workspaceKey,
        examType: stream,
        subject: selectedSubject,
        chapters: selectedChapters,
        difficulty,
        questionCount,
        durationMinutes: estimatedMinutes,
        createdAt: new Date().toISOString(),
      };

      await onSaveCustomTest(record);

      const testRouteId = `${chosenWorkspace.primarySeriesId}-${isMedical ? "med-" : ""}ai-mock`;
      router.push(`/test/${testRouteId}/instructions`);
    } catch (err: any) {
      setGenError(err?.message || "Failed to generate custom test. Please retry.");
      setIsGenerating(false);
    }
  };

  if (builderWorkspaces.length === 0 || !chosenWorkspace) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <Sparkles className="mx-auto h-10 w-10 text-slate-400" />
        <h3 className="mt-3 text-base font-extrabold text-[#102C63]">
          AI Custom Test Builder Unavailable
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Custom chapter-wise AI generation is available only for active JEE Main, JEE
          Advanced, and NEET packages.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4FF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#102C63]">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF6B16]" />
          {isAdvancedMode ? "Elite Custom Test Builder" : "Standard Custom Test Builder"}
        </span>
        <h2 className="mt-2 text-2xl font-black text-[#102C63] dark:text-white">
          Build Your Own Practice Test
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Configure custom chapter practice tests strictly for your authorized exams.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Steps 1 to 4 */}
        <div className="space-y-5 lg:col-span-8">
          {/* STEP 1 – SELECT EXAM */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6B16]">
              Step 1 · Select Exam
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {builderWorkspaces.map((ws) => (
                <button
                  key={ws.workspaceKey}
                  type="button"
                  onClick={() => {
                    setSelectedWsKey(ws.workspaceKey);
                    setSelectedSubject("Physics");
                    setSelectedChapters([]);
                  }}
                  className={`rounded-xl border px-4 py-2.5 text-xs font-extrabold transition-colors ${
                    ws.workspaceKey === chosenWorkspace.workspaceKey
                      ? "border-[#102C63] bg-[#102C63] text-white"
                      : "border-slate-200 bg-[#F6F8FC] text-[#102C63] hover:bg-[#EAF4FF]"
                  }`}
                >
                  {ws.examLabel} ({ws.planTier})
                </button>
              ))}
            </div>
          </div>

          {/* STEP 2 – SELECT SUBJECT */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6B16]">
              Step 2 · Select Subject
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {subjectsList.map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => {
                    setSelectedSubject(subj);
                    setSelectedChapters([]);
                  }}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-extrabold transition-colors ${
                    selectedSubject === subj
                      ? isMedical
                        ? "border-[#087C72] bg-[#087C72] text-white"
                        : "border-[#102C63] bg-[#102C63] text-white"
                      : "border-slate-200 bg-[#F6F8FC] text-[#102C63] hover:bg-slate-100"
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 3 – SELECT CHAPTERS */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6B16]">
                Step 3 · Select Chapters ({selectedChapters.length} selected)
              </p>

              <div className="flex items-center gap-1.5">
                {(["All", "11th", "12th"] as const).map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setClassFilter(cls)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                      classFilter === cls
                        ? "bg-[#102C63] text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {cls === "All" ? "All Classes" : `Class ${cls}`}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedChapters(chapterPool.map((c) => c.name))}
                  className="rounded-lg bg-[#EAF4FF] px-2.5 py-1 text-[11px] font-bold text-[#102C63]"
                >
                  Select All
                </button>
              </div>
            </div>

            <div className="mt-4 grid max-h-64 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {chapterPool.map((ch) => {
                const picked = selectedChapters.includes(ch.name);
                return (
                  <button
                    key={ch.name}
                    type="button"
                    onClick={() => toggleChapter(ch.name)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      picked
                        ? "border-[#102C63] bg-[#EAF4FF] text-[#102C63]"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="truncate pr-2">
                      {ch.name}{" "}
                      <span className="text-[10px] text-slate-400">({ch.class})</span>
                    </span>
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        picked ? "text-[#FF6B16]" : "text-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 4 – TEST CONFIGURATION */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs space-y-5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6B16]">
              Step 4 · Test Configuration
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-bold text-slate-600">
                  Difficulty Level{" "}
                  {!isAdvancedMode && (
                    <span className="text-[10px] font-semibold text-slate-400">
                      (Standard presets)
                    </span>
                  )}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(isAdvancedMode
                    ? ["Mixed", "Focus on Easy", "Moderate", "Advanced Hard"]
                    : ["Mixed", "Moderate"]
                  ).map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setDifficulty(diff)}
                      className={`rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                        difficulty === diff
                          ? "border-[#102C63] bg-[#102C63] text-white"
                          : "border-slate-200 bg-[#F6F8FC] text-slate-700"
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[#F6F8FC] p-4">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-600">Question Count</span>
                  <span className="rounded-md bg-[#102C63] px-2 py-0.5 text-white">
                    {questionCount} Questions
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={isAdvancedMode ? 100 : 45}
                  step={5}
                  value={Math.min(questionCount, isAdvancedMode ? 100 : 45)}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  aria-label="Number of questions"
                  className="mt-3 h-2 w-full cursor-pointer accent-[#FF6B16]"
                />
                <div className="mt-1.5 flex justify-between text-[10px] font-bold text-slate-400">
                  <span>10 Qs</span>
                  <span>Duration: {estimatedMinutes} mins</span>
                  <span>{isAdvancedMode ? "100 Qs" : "45 Qs"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 5 – SUMMARY & GENERATE */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-[#CFE2F9] bg-[#102C63] p-6 text-white shadow-md">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFB084]">
              Step 5 · Summary &amp; Launch
            </p>
            <h3 className="mt-2 text-lg font-black">{chosenWorkspace.examLabel} Custom Test</h3>

            <div className="mt-5 space-y-2.5 border-y border-white/15 py-4 text-xs">
              <div className="flex justify-between">
                <span className="text-blue-200">Subject</span>
                <span className="font-bold">{selectedSubject}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Chapters</span>
                <span className="font-bold">{selectedChapters.length} selected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Difficulty</span>
                <span className="font-bold">{difficulty}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Questions / Time</span>
                <span className="font-bold">
                  {questionCount} Qs · {estimatedMinutes} mins
                </span>
              </div>
            </div>

            {genError && (
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-rose-500/20 border border-rose-300/40 p-3 text-xs text-rose-100">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{genError}</span>
              </div>
            )}

            <button
              type="button"
              disabled={isGenerating}
              onClick={handleGenerateAndStart}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B16] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#EA5A08] disabled:opacity-60"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating Practice Test...
                </>
              ) : (
                <>
                  Generate &amp; Start Test
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            {genError && (
              <button
                type="button"
                onClick={handleGenerateAndStart}
                className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/25 py-2 text-xs font-bold text-white hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retry Generation
              </button>
            )}
          </div>

          {/* Custom Test History */}
          {customTests.length > 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Recent Custom Configurations ({customTests.length})
              </h4>
              <div className="mt-3 space-y-2.5 max-h-56 overflow-y-auto">
                {customTests.slice(0, 6).map((ct) => (
                  <div
                    key={ct.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#F6F8FC] p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold text-[#102C63]">{ct.title}</p>
                      <p className="text-[10px] text-slate-500">
                        {ct.questionCount} Qs · {ct.difficulty}
                      </p>
                    </div>
                    <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

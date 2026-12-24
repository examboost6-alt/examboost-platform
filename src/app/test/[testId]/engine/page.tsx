"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Delete,
  Flag,
  Globe,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabaseClient";
import QuestionDiagram from "../components/QuestionDiagram";
import {
  CpaSpreadsheetPane,
  CpaTapeCalculatorModal,
  CpaToolbarButtons,
} from "../components/CpaExamTools";
import {
  calculateCpaScaledScore,
  generateAIMockQuestions,
  getCpaMockQuestions,
  getCpaPaperConfig,
  getCpaSubjectsForTest,
  getJeeMockQuestions,
  getNeetMockQuestions,
  jeeSubjectsList,
  neetSubjectsList,
  QuestionType,
} from "../mockData";

const SUBSCRIPT_DIGITS: Record<string, string> = {
  "0": "₀",
  "1": "₁",
  "2": "₂",
  "3": "₃",
  "4": "₄",
  "5": "₅",
  "6": "₆",
  "7": "₇",
  "8": "₈",
  "9": "₉",
};

function formatFormulaText(input?: string): string {
  if (!input) return "";
  return input.replace(/_(\d+)/g, (_, digits: string) =>
    digits
      .split("")
      .map((d) => SUBSCRIPT_DIGITS[d] || d)
      .join("")
  );
}

export default function NTA_JEETestEngineWrapper() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#142B50] text-white">
          <div className="flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <Sparkles className="h-6 w-6 text-[#FF7014]" />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-sky-100">
              ExamBoost CBT
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Configuring examination environment...
            </p>
          </div>
        </div>
      }
    >
      <UltraModernTestEngine />
    </Suspense>
  );
}

function UltraModernTestEngine() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams();
  const testId = (params?.testId as string) || "";
  const isCpa = testId.includes("cpa");
  const isNeet = !isCpa && testId.includes("med");

  const [showCpaCalc, setShowCpaCalc] = useState(false);
  const [showCpaSpreadsheet, setShowCpaSpreadsheet] = useState(false);
  const [isCpaNavOpen, setIsCpaNavOpen] = useState(false);

  // Open Becker-style Excel Spreadsheet side-by-side by default on desktop CPA sessions
  useEffect(() => {
    if (isCpa && typeof window !== "undefined" && window.innerWidth >= 1024) {
      setShowCpaSpreadsheet(true);
    }
  }, [isCpa]);

  const [isCoreLoading, setIsCoreLoading] = useState(true);
  const [accessError, setAccessError] = useState<string | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [savedBookmarkKeys, setSavedBookmarkKeys] = useState<string[]>([]);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [totalDurationSeconds, setTotalDurationSeconds] = useState(
    isCpa ? 240 * 60 : 180 * 60
  );
  const [mockQuestions, setMockQuestions] = useState<QuestionType[]>([]);
  const [subjectsList, setSubjectsList] = useState<string[]>([]);
  const [examName, setExamName] = useState(
    isCpa ? "US CPA" : isNeet ? "NEET UG" : "JEE MAIN"
  );
  const [examPaperName, setExamPaperName] = useState(
    isCpa
      ? "US CPA Evolution Full Mock"
      : isNeet
        ? "NEET Full Mock Test"
        : "JEE Main Full Mock"
  );

  const defaultLang =
    !isCpa && searchParams.get("lang") === "hindi" ? "hindi" : "english";

  const [timeLeft, setTimeLeft] = useState(180 * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionLang, setQuestionLang] = useState<"english" | "hindi">(
    defaultLang
  );

  const [responses, setResponses] = useState<Record<number, number | string>>(
    {}
  );
  const [status, setStatus] = useState<Record<number, string>>({});
  const [activeSubject, setActiveSubject] = useState("");
  const [paletteSubject, setPaletteSubject] = useState("");

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Initialize Questions, Verify Backend Access & Restore Auto-Saved Progress
  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const supabase = getSupabaseClient();
        let token: string | null = null;
        if (supabase) {
          const { data: authData } = await supabase.auth.getSession();
          token = authData?.session?.access_token || null;
          if (active) setAuthToken(token);
        }

        const accessRes = await fetch(
          `/api/student/test-access?testId=${encodeURIComponent(testId)}`,
          {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            cache: "no-store",
          }
        );
        const accessJson = await accessRes.json().catch(() => ({}));
        if (!active) return;

        if (!accessRes.ok || !accessJson?.authorized) {
          setAccessError(
            accessJson?.error ||
              "You do not have an active purchased entitlement for this test."
          );
          setIsCoreLoading(false);
          return;
        }

        let qs: QuestionType[] = [];
        let subs: string[] = [];
        const isAdvTest = testId.includes("mock-eng-2") || testId.includes("mock-eng-adv");
        const cpaCfg = isCpa ? getCpaPaperConfig(testId) : null;
        const ename = isCpa
          ? `US CPA • ${cpaCfg?.sectionCode}`
          : isNeet
            ? "NEET UG"
            : isAdvTest
              ? "JEE ADVANCED"
              : "JEE MAIN";
        let epaper = cpaCfg
          ? cpaCfg.paperTitle
          : isNeet
            ? "NEET Full Mock Test"
            : isAdvTest
              ? "JEE Advanced Mock (Paper 1 + Paper 2 Session)"
              : testId.startsWith("mock-eng-basic") || testId.startsWith("mock-eng-main-basic")
                ? "JEE Main Basic Mock"
                : testId.startsWith("mock-eng-premium") || testId.startsWith("mock-eng-main-premium")
                  ? "JEE Main Premium Mock"
                  : testId.startsWith("mock-eng-elite") || testId.startsWith("mock-eng-main-elite")
                    ? "JEE Main Elite Mock"
                    : "JEE Main Full Mock";
        let initDuration = cpaCfg
          ? cpaCfg.durationMinutes * 60
          : 180 * 60;

        if (
          (testId.includes("ai-mock") || testId.includes("daily-challenge")) &&
          typeof sessionStorage !== "undefined"
        ) {
          const paramsStr = sessionStorage.getItem("aiMockParams");
          if (paramsStr) {
            const aiParams = JSON.parse(paramsStr);
            const generated = generateAIMockQuestions(aiParams);
            qs = generated.qs;
            subs = generated.subs;
            if (testId.includes("daily-challenge")) {
              epaper = "Today's JEE Daily Challenge (18 Qs)";
              initDuration = 20 * 60;
            } else {
              epaper = "AI Custom Practice Test";
              initDuration = Math.max(15, qs.length) * 60;
            }
          }
        }

        if (qs.length === 0) {
          qs = isCpa
            ? getCpaMockQuestions(testId)
            : isNeet
              ? getNeetMockQuestions(testId)
              : getJeeMockQuestions(testId);
          subs = isCpa
            ? getCpaSubjectsForTest(testId)
            : isNeet
              ? neetSubjectsList
              : jeeSubjectsList;
        }

        setTotalDurationSeconds(initDuration);

        let restored = accessJson?.resumeState || null;
        if (!restored && typeof localStorage !== "undefined") {
          try {
            const rawLocal = localStorage.getItem(`exam_progress_${testId}`);
            if (rawLocal) restored = JSON.parse(rawLocal);
          } catch {}
        }

        setMockQuestions(qs);
        setSubjectsList(subs);
        setExamName(ename);
        setExamPaperName(epaper);

        if (restored && restored.responses) {
          setResponses(restored.responses);
          setStatus(restored.status || { [qs[0]?.id || 1]: "not_answered" });
          if (
            Number(restored.timeLeftSeconds) > 10 &&
            Number(restored.timeLeftSeconds) <= initDuration
          ) {
            setTimeLeft(Number(restored.timeLeftSeconds));
          } else {
            setTimeLeft(initDuration);
          }
          const restoredIdx = Number(restored.currentQuestionIndex || 0);
          const safeIdx = restoredIdx < qs.length ? restoredIdx : 0;
          setCurrentQuestionIndex(safeIdx);
          const sub = qs[safeIdx]?.subject || subs[0] || "Physics";
          setActiveSubject(sub);
          setPaletteSubject(sub);
          setSaveNotice("Previous session resumed");
          setTimeout(() => setSaveNotice(null), 3000);
        } else {
          setTimeLeft(initDuration);
          setStatus({ [qs[0]?.id || 1]: "not_answered" });
          const sub = qs[0]?.subject || subs[0] || "Physics";
          setActiveSubject(sub);
          setPaletteSubject(sub);
        }

        setIsCoreLoading(false);
      } catch {
        if (active) {
          setAccessError(
            "Unable to verify examination session. Check your connection and retry."
          );
          setIsCoreLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [testId, isNeet]);

  // Auto-Save to localStorage immediately & sync checkpoint to backend
  useEffect(() => {
    if (
      isCoreLoading ||
      isSubmitted ||
      accessError ||
      mockQuestions.length === 0
    )
      return;

    const payload = {
      testId,
      testTitle: examPaperName,
      workspaceKey: isNeet
        ? "neet"
        : testId.includes("mock-eng-2") || testId.includes("mock-eng-adv")
          ? "jee-advanced"
          : "jee-main",
      responses,
      status,
      timeLeftSeconds: timeLeft,
      currentQuestionIndex,
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        `exam_progress_${testId}`,
        JSON.stringify(payload)
      );
    } catch {}

    if (!authToken) return;
    const timer = setTimeout(() => {
      fetch("/api/student/attempts", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }, 4500);

    return () => clearTimeout(timer);
  }, [
    responses,
    status,
    currentQuestionIndex,
    isCoreLoading,
    isSubmitted,
    accessError,
    mockQuestions.length,
    testId,
    examPaperName,
    isNeet,
    authToken,
  ]);

  // Sync active subject when navigating
  useEffect(() => {
    if (mockQuestions.length === 0) return;
    const currentQ = mockQuestions[currentQuestionIndex];
    if (currentQ && currentQ.subject !== activeSubject) {
      setActiveSubject(currentQ.subject);
      setPaletteSubject(currentQ.subject);
    }
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentQuestionIndex, mockQuestions, activeSubject]);

  const currentQuestion =
    mockQuestions[currentQuestionIndex] || mockQuestions[0];

  const handleFinalSubmit = useCallback(async () => {
    if (isSubmitting) return;
    setIsConfirmModalOpen(false);
    setIsSubmitting(true);

    let localScore = 0;
    let localCorrect = 0;
    let localIncorrect = 0;
    let localUnattempted = 0;

    mockQuestions.forEach((q) => {
      const ans = responses[q.id];
      if (ans !== undefined && ans !== "") {
        if (q.type === "MCQ") {
          if (ans === q.correctOption) {
            localScore += isCpa ? 1 : 4;
            localCorrect++;
          } else {
            if (!isCpa) localScore -= 1;
            localIncorrect++;
          }
        } else if (q.type === "Numerical") {
          if (
            parseFloat(ans as string) === parseFloat(q.correctAnswer as string)
          ) {
            localScore += isCpa ? 1 : 4;
            localCorrect++;
          } else {
            if (!isCpa) localScore -= 1;
            localIncorrect++;
          }
        }
      } else {
        localUnattempted++;
      }
    });

    if (isCpa) {
      const cpaWeighted = calculateCpaScaledScore(mockQuestions, responses);
      localScore = cpaWeighted.scaledScore;
      localCorrect = cpaWeighted.correctCount;
      localIncorrect = cpaWeighted.incorrectCount;
      localUnattempted = cpaWeighted.unattemptedCount;
    }

    try {
      sessionStorage.setItem("examResponses", JSON.stringify(responses));
      localStorage.removeItem(`exam_progress_${testId}`);
    } catch {}

    const attemptId = String(Date.now());
    const timeTakenSeconds = Math.max(0, totalDurationSeconds - timeLeft);

    try {
      const seriesId = testId.split("-test")[0];
      const historyKey = `exam_history_${seriesId}`;
      const existingHistory = JSON.parse(
        localStorage.getItem(historyKey) || "[]"
      );
      existingHistory.push({
        testId,
        attemptId,
        date: new Date().toISOString(),
        score: localScore,
        correct: localCorrect,
        incorrect: localIncorrect,
        unattempted: localUnattempted,
        isNeet,
        isCpa,
        timeTakenSeconds,
        responses,
      });
      localStorage.setItem(historyKey, JSON.stringify(existingHistory));
    } catch {}

    let finalScore = localScore;
    let finalCorrect = localCorrect;
    let finalIncorrect = localIncorrect;
    let finalUnattempted = localUnattempted;
    let finalAttemptId = attemptId;

    if (authToken) {
      try {
        const res = await fetch("/api/student/attempts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            attemptId,
            testId,
            testTitle: examPaperName,
            responses,
            timeTakenSeconds,
            isNeet,
            isCpa,
            totalQuestions: mockQuestions.length,
            questionSnapshots:
              testId.includes("ai-mock") || testId.includes("daily-challenge")
                ? mockQuestions
                : undefined,
          }),
        });
        const json = await res.json().catch(() => null);
        if (res.ok && json?.success && json.attempt) {
          finalScore = json.attempt.score;
          finalCorrect = json.attempt.correctCount;
          finalIncorrect = json.attempt.incorrectCount;
          finalUnattempted = json.attempt.unattemptedCount;
          finalAttemptId = json.attempt.attemptId;
        }
      } catch {}
    }

    setIsSubmitted(true);
    setTimeout(() => {
      router.push(
        `/test/${testId}/analysis?score=${finalScore}&correct=${finalCorrect}&incorrect=${finalIncorrect}&unattempted=${finalUnattempted}&isNeet=${isNeet}&isCpa=${isCpa}&attemptId=${finalAttemptId}&timeTaken=${timeTakenSeconds}`
      );
    }, 700);
  }, [
    isSubmitting,
    mockQuestions,
    responses,
    testId,
    totalDurationSeconds,
    timeLeft,
    isNeet,
    isCpa,
    authToken,
    examPaperName,
    router,
  ]);

  // Timer Interval
  useEffect(() => {
    if (isSubmitted || isCoreLoading) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted, isCoreLoading, handleFinalSubmit]);

  // Update status to not_answered on first view
  useEffect(() => {
    if (mockQuestions.length === 0) return;
    const currentQ = mockQuestions[currentQuestionIndex];
    if (!currentQ) return;

    setStatus((prev) => {
      if (!prev[currentQ.id] || prev[currentQ.id] === "not_visited") {
        return { ...prev, [currentQ.id]: "not_answered" };
      }
      return prev;
    });
  }, [currentQuestionIndex, mockQuestions]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const isUrgent = timeLeft < 900;

  // Response Handlers
  const handleOptionSelect = useCallback(
    (optId: number) => {
      if (!currentQuestion) return;
      setResponses((prev) => ({ ...prev, [currentQuestion.id]: optId }));
      setStatus((prev) => {
        const currentStatus = prev[currentQuestion.id];
        if (
          currentStatus === "marked" ||
          currentStatus === "answered_marked"
        ) {
          return { ...prev, [currentQuestion.id]: "answered_marked" };
        }
        return { ...prev, [currentQuestion.id]: "answered" };
      });
    },
    [currentQuestion]
  );

  const handleNumericalInput = (val: string) => {
    if (!currentQuestion) return;
    const cleaned = val.replace(/[^0-9.-]/g, "").slice(0, 10);
    setResponses((prev) => ({ ...prev, [currentQuestion.id]: cleaned }));
    setStatus((prev) => {
      const currentStatus = prev[currentQuestion.id];
      if (cleaned.trim() === "") {
        return {
          ...prev,
          [currentQuestion.id]:
            currentStatus === "answered_marked" ? "marked" : "not_answered",
        };
      }
      if (currentStatus === "marked" || currentStatus === "answered_marked") {
        return { ...prev, [currentQuestion.id]: "answered_marked" };
      }
      return { ...prev, [currentQuestion.id]: "answered" };
    });
  };

  const appendNumericalKey = (key: string) => {
    const current = String(responses[currentQuestion?.id] ?? "");
    if (key === "BACKSPACE") {
      handleNumericalInput(current.slice(0, -1));
      return;
    }
    if (key === "CLEAR") {
      handleNumericalInput("");
      return;
    }
    if (key === "." && current.includes(".")) return;
    if (key === "-" && current.length > 0) return;
    handleNumericalInput(current + key);
  };

  const goToNextQuestion = useCallback(() => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  }, [currentQuestionIndex, mockQuestions.length]);

  const goToPrevQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  }, [currentQuestionIndex]);

  const isCurrentAnswered = useCallback(() => {
    const res = responses[currentQuestion?.id];
    return res !== undefined && res !== "";
  }, [responses, currentQuestion]);

  const isCurrentMarked = useMemo(() => {
    const st = status[currentQuestion?.id];
    return st === "marked" || st === "answered_marked";
  }, [status, currentQuestion]);

  const handleToggleMarkReview = useCallback(() => {
    if (!currentQuestion) return;
    const hasAnswer = isCurrentAnswered();
    setStatus((prev) => {
      const currentSt = prev[currentQuestion.id];
      if (currentSt === "marked" || currentSt === "answered_marked") {
        return {
          ...prev,
          [currentQuestion.id]: hasAnswer ? "answered" : "not_answered",
        };
      }
      return {
        ...prev,
        [currentQuestion.id]: hasAnswer ? "answered_marked" : "marked",
      };
    });
  }, [currentQuestion, isCurrentAnswered]);

  const handleSaveNext = useCallback(() => {
    if (!currentQuestion) return;
    if (isCurrentAnswered()) {
      setStatus((prev) => {
        const cur = prev[currentQuestion.id];
        return {
          ...prev,
          [currentQuestion.id]:
            cur === "marked" || cur === "answered_marked"
              ? "answered_marked"
              : "answered",
        };
      });
    } else {
      setStatus((prev) => {
        const cur = prev[currentQuestion.id];
        return {
          ...prev,
          [currentQuestion.id]:
            cur === "marked" || cur === "answered_marked"
              ? "marked"
              : "not_answered",
        };
      });
    }
    goToNextQuestion();
  }, [currentQuestion, isCurrentAnswered, goToNextQuestion]);

  const handleSaveAndClose = useCallback(() => {
    try {
      localStorage.setItem(
        `exam_progress_${testId}`,
        JSON.stringify({
          currentQuestionIndex,
          timeLeft,
          responses,
          status,
        })
      );
    } catch {}
    const backSeries = testId
      .replace(/-(far|aud|reg|bar|disc)-test-\d+$/, "")
      .replace(/-test-\d+$/, "");
    if (isCpa && (backSeries === "mock-cpa-basic" || backSeries === "mock-cpa-premium" || backSeries === "mock-cpa-elite")) {
      router.push(`/series/${backSeries}`);
    } else if (isCpa) {
      router.push("/exams/us-cpa");
    } else {
      router.push("/dashboard");
    }
  }, [testId, currentQuestionIndex, timeLeft, responses, status, isCpa, router]);

  const handleClearResponse = () => {
    if (!currentQuestion) return;
    setResponses((prev) => {
      const newRes = { ...prev };
      delete newRes[currentQuestion.id];
      return newRes;
    });
    setStatus((prev) => {
      const cur = prev[currentQuestion.id];
      return {
        ...prev,
        [currentQuestion.id]:
          cur === "answered_marked" || cur === "marked"
            ? "marked"
            : "not_answered",
      };
    });
  };

  const navToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
    setIsPaletteOpen(false);
  };

  const handleSubjectChange = (subject: string) => {
    setActiveSubject(subject);
    setPaletteSubject(subject);
    const firstQIndex = mockQuestions.findIndex((q) => q.subject === subject);
    if (firstQIndex !== -1) {
      navToQuestion(firstQIndex);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        ["input", "textarea"].includes(
          (e.target as HTMLElement)?.tagName?.toLowerCase()
        )
      )
        return;

      if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        if (currentQuestionIndex === mockQuestions.length - 1) {
          if (isCurrentAnswered()) {
            setStatus((prev) => {
              const cur = prev[currentQuestion.id];
              return {
                ...prev,
                [currentQuestion.id]:
                  cur === "marked" || cur === "answered_marked"
                    ? "answered_marked"
                    : "answered",
              };
            });
          }
          setIsConfirmModalOpen(true);
        } else {
          handleSaveNext();
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevQuestion();
      } else if (
        ["1", "a", "A"].includes(e.key) &&
        currentQuestion?.type === "MCQ" &&
        currentQuestion?.options?.[0]
      ) {
        handleOptionSelect(currentQuestion.options[0].id);
      } else if (
        ["2", "b", "B"].includes(e.key) &&
        currentQuestion?.type === "MCQ" &&
        currentQuestion?.options?.[1]
      ) {
        handleOptionSelect(currentQuestion.options[1].id);
      } else if (
        ["3", "c", "C"].includes(e.key) &&
        currentQuestion?.type === "MCQ" &&
        currentQuestion?.options?.[2]
      ) {
        handleOptionSelect(currentQuestion.options[2].id);
      } else if (
        ["4", "d", "D"].includes(e.key) &&
        currentQuestion?.type === "MCQ" &&
        currentQuestion?.options?.[3]
      ) {
        handleOptionSelect(currentQuestion.options[3].id);
      } else if (e.key === "m" || e.key === "M") {
        handleToggleMarkReview();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    currentQuestion,
    currentQuestionIndex,
    mockQuestions.length,
    goToPrevQuestion,
    handleSaveNext,
    handleOptionSelect,
    handleToggleMarkReview,
    isCurrentAnswered,
  ]);

  const handleSaveQuestionBookmark = async () => {
    if (!currentQuestion) return;
    const qKey = `${testId}::${currentQuestion.id}`;
    if (!authToken) {
      setSaveNotice("Sign in to sync saved bookmarks");
      setTimeout(() => setSaveNotice(null), 2500);
      return;
    }
    try {
      const res = await fetch("/api/student/bookmarks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          bookmark: {
            questionKey: qKey,
            testId,
            workspaceKey: isNeet
              ? "neet"
              : testId.includes("mock-eng-2")
                ? "jee-advanced"
                : "jee-main",
            examLabel: examName,
            subject: currentQuestion.subject,
            chapter: examPaperName,
            questionText: currentQuestion.textEn,
            options: (currentQuestion.options || []).map((o) => ({
              id: o.id,
              text: o.textEn,
            })),
            correctOption: currentQuestion.correctOption,
            correctAnswer: currentQuestion.correctAnswer,
          },
        }),
      });
      const json = await res.json();
      if (json.success) {
        if (json.action === "added") {
          setSavedBookmarkKeys((prev) => Array.from(new Set([...prev, qKey])));
          setSaveNotice("Question saved to Bookmarks");
        } else {
          setSavedBookmarkKeys((prev) => prev.filter((k) => k !== qKey));
          setSaveNotice("Removed from Bookmarks");
        }
        setTimeout(() => setSaveNotice(null), 2500);
      }
    } catch {}
  };

  const counts = useMemo(() => {
    let answered = 0;
    let notAnswered = 0;
    let notVisited = 0;
    let marked = 0;
    let answeredMarked = 0;

    mockQuestions.forEach((q) => {
      const s = status[q.id] || "not_visited";
      if (s === "answered") answered++;
      else if (s === "not_answered") notAnswered++;
      else if (s === "not_visited") notVisited++;
      else if (s === "marked") marked++;
      else if (s === "answered_marked") answeredMarked++;
    });

    return { answered, notAnswered, notVisited, marked, answeredMarked };
  }, [mockQuestions, status]);

  const subjectQuestions = useMemo(() => {
    return mockQuestions.filter((q) => q.subject === activeSubject);
  }, [mockQuestions, activeSubject]);

  const paletteQuestions = useMemo(() => {
    const targetSub = paletteSubject || activeSubject;
    return mockQuestions.filter((q) => q.subject === targetSub);
  }, [mockQuestions, paletteSubject, activeSubject]);

  const currentSubjectIndex = useMemo(() => {
    const idx = subjectQuestions.findIndex(
      (q) => q.id === currentQuestion?.id
    );
    return idx !== -1 ? idx + 1 : 1;
  }, [subjectQuestions, currentQuestion]);

  const totalAttempted = counts.answered + counts.answeredMarked;
  const progressPercent = Math.round(
    (totalAttempted / (mockQuestions.length || 1)) * 100
  );

  if (accessError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F8FD] p-6">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <AlertCircle className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-extrabold text-[#142B50]">
            Access Restricted
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {accessError}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => router.push("/dashboard")}
              className="flex-1 cursor-pointer rounded-xl bg-[#142B50] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#164A83]"
            >
              Go to Dashboard
            </button>
            <button
              onClick={() =>
                router.push(
                  `/login?redirect=${encodeURIComponent(`/test/${testId}/instructions`)}`
                )
              }
              className="flex-1 cursor-pointer rounded-xl bg-[#FF7014] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#E8600A]"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isCoreLoading || mockQuestions.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-3 text-center font-bold text-slate-500">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#164A83] border-t-transparent" />
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#142B50]">
            Loading Exam Workspace...
          </span>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#142B50] p-4">
        <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#0C1B36] p-8 text-center text-white shadow-2xl">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-extrabold">Test Submitted!</h2>
          <p className="mt-1 mb-6 text-xs text-slate-300">
            Calculating your score and detailed solutions...
          </p>

          <div className="mb-6 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div>
              <span className="block text-2xl font-black text-emerald-400">
                {totalAttempted}
              </span>
              <span className="text-[10px] font-bold uppercase text-slate-300">
                Attempted
              </span>
            </div>
            <div className="border-x border-white/10">
              <span className="block text-2xl font-black text-rose-400">
                {counts.notAnswered + counts.notVisited}
              </span>
              <span className="text-[10px] font-bold uppercase text-slate-300">
                Skipped
              </span>
            </div>
            <div>
              <span className="block text-2xl font-black text-amber-400">
                {counts.marked + counts.answeredMarked}
              </span>
              <span className="text-[10px] font-bold uppercase text-slate-300">
                Review
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-wide text-sky-200">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-sky-200 border-t-transparent" />
            <span>Opening score analysis...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#F5F8FC] text-[#142B50] select-none [font-family:var(--font-inter-eng),sans-serif] [&_.font-display]:[font-family:var(--font-jakarta-eng),sans-serif]"
    >
      {/* ================================================================= */}
      {/* TOP BAR: BECKER/PROMETRIC FOR CPA vs CLEAN NTA FOR JEE/NEET       */}
      {/* ================================================================= */}
      {isCpa ? (
        <>
          <header className="relative z-30 shrink-0 border-b border-slate-200 bg-white">
            <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6">
              {/* Left: CPA Exam Paper Identity (Matches Becker Header) */}
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="font-display text-sm font-extrabold tracking-tight text-[#0F294A] sm:text-base">
                  {examPaperName}
                </span>
                <span className="hidden h-4 w-px bg-slate-300 sm:inline-block" />
                <span className="hidden truncate text-xs font-medium text-slate-600 sm:inline">
                  {activeSubject} • {currentQuestion?.topic || "AICPA CPA Evolution"}
                </span>
              </div>

              {/* Center: Prometric Clock */}
              <div
                className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold tabular-nums sm:text-sm ${
                  isUrgent
                    ? "animate-pulse border-rose-300 bg-rose-50 text-rose-700"
                    : "border-slate-200 bg-[#F8FAFC] text-[#0F294A]"
                }`}
              >
                <Clock
                  className={`h-3.5 w-3.5 ${
                    isUrgent ? "text-rose-600" : "text-[#164A83]"
                  }`}
                />
                <span>{formatTime(timeLeft)}</span>
              </div>

              {/* Right: Exam Day Fullscreen + Save & Close + Submit (Matches Becker Header) */}
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="hidden cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-[#0F294A] transition-colors hover:bg-[#EDF7FD] sm:inline-flex"
                  title="Prometric Exam Day Simulator Fullscreen"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5 text-[#FF7014]" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5 text-[#164A83]" />
                  )}
                  <span>{isFullscreen ? "Exit Sim" : "Exam Day Sim"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveAndClose}
                  className="cursor-pointer rounded-lg border-2 border-[#0F294A] bg-white px-3 py-1.5 text-xs font-extrabold text-[#0F294A] transition-colors hover:bg-slate-50 sm:px-4"
                >
                  Save &amp; Close
                </button>
                <button
                  type="button"
                  onClick={() => setIsConfirmModalOpen(true)}
                  className="cursor-pointer rounded-lg bg-[#0F294A] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#164A83] sm:px-5"
                >
                  Submit
                </button>
              </div>
            </div>
          </header>

          {/* Secondary Becker Sub-Bar: < | >  +  Question X of Y ▾  +  Testlets  |  Calc & Sheet */}
          <div className="relative z-20 shrink-0 border-b border-slate-200 bg-[#F7F9FC] px-3 py-2 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="relative flex flex-wrap items-center gap-2">
                {/* Segmented < | > Arrows */}
                <div className="inline-flex items-center divide-x divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={goToPrevQuestion}
                    disabled={currentQuestionIndex === 0}
                    aria-label="Previous Question"
                    className={`flex h-9 w-9 items-center justify-center rounded-l-xl transition-colors ${
                      currentQuestionIndex === 0
                        ? "cursor-not-allowed text-slate-300"
                        : "cursor-pointer text-[#0F294A] hover:bg-slate-50"
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveNext}
                    disabled={currentQuestionIndex >= mockQuestions.length - 1}
                    aria-label="Next Question"
                    className={`flex h-9 w-9 items-center justify-center rounded-r-xl transition-colors ${
                      currentQuestionIndex >= mockQuestions.length - 1
                        ? "cursor-not-allowed text-slate-300"
                        : "cursor-pointer text-[#0F294A] hover:bg-slate-50"
                    }`}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Question X of Y Dropdown */}
                <button
                  type="button"
                  onClick={() => setIsCpaNavOpen((v) => !v)}
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-extrabold text-[#0F294A] shadow-2xs transition-colors hover:border-[#164A83]"
                >
                  <span>
                    Question {currentQuestionIndex + 1} of {mockQuestions.length}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-500 transition-transform ${
                      isCpaNavOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Quick CPA Section Testlet Switchers */}
                <div className="hidden items-center gap-1 md:flex">
                  {subjectsList.map((sub) => {
                    const isActive = activeSubject === sub;
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => handleSubjectChange(sub)}
                        className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                          isActive
                            ? "bg-[#0F294A] text-white"
                            : "border border-slate-200 bg-white text-[#0F294A] hover:border-[#164A83]"
                        }`}
                      >
                        {sub}
                      </button>
                    );
                  })}
                </div>

                {/* Popover Question Navigator Grid */}
                {isCpaNavOpen && (
                  <div className="absolute top-11 left-0 z-50 w-[320px] rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:w-[380px]">
                    <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="text-xs font-extrabold text-[#0F294A]">
                        Testlet Navigator ({totalAttempted}/{mockQuestions.length} Answered)
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsCpaNavOpen(false)}
                        className="cursor-pointer rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0F294A]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mb-2.5 flex flex-wrap gap-1">
                      {subjectsList.map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => {
                            handleSubjectChange(sub);
                            setPaletteSubject(sub);
                          }}
                          className={`cursor-pointer rounded-md px-2 py-1 text-[10px] font-extrabold ${
                            (paletteSubject || activeSubject) === sub
                              ? "bg-[#164A83] text-white"
                              : "bg-slate-100 text-[#0F294A]"
                          }`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                    <div className="grid max-h-[220px] grid-cols-7 gap-1.5 overflow-y-auto pr-1">
                      {mockQuestions.map((q, qIdx) => {
                        const ans = responses[q.id];
                        const isAns = ans !== undefined && ans !== "";
                        const st = status[q.id];
                        const isMarked = st === "marked" || st === "answered_marked";
                        const isCur = qIdx === currentQuestionIndex;
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => {
                              navToQuestion(qIdx);
                              setIsCpaNavOpen(false);
                            }}
                            className={`flex h-8 cursor-pointer items-center justify-center rounded-lg text-[11px] font-extrabold transition ${
                              isCur
                                ? "bg-[#0F294A] text-white ring-2 ring-[#FF7014]"
                                : isMarked
                                  ? "bg-amber-100 text-amber-900 border border-amber-300"
                                  : isAns
                                    ? "bg-emerald-600 text-white"
                                    : "border border-slate-200 bg-slate-50 text-[#0F294A] hover:border-[#164A83]"
                            }`}
                          >
                            {qIdx + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Tool Strip: Calculator + Spreadsheet + Fullscreen */}
              <div className="flex items-center gap-2">
                <CpaToolbarButtons
                  showCalc={showCpaCalc}
                  onToggleCalc={() => setShowCpaCalc((v) => !v)}
                  showSheet={showCpaSpreadsheet}
                  onToggleSheet={() => setShowCpaSpreadsheet((v) => !v)}
                />
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                  className="hidden h-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-2.5 text-[#0F294A] hover:border-[#164A83] lg:flex"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <header className="relative z-30 shrink-0 border-b border-slate-200 bg-white">
            <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-6">
              {/* Left: Test Identity */}
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#142B50] text-xs font-extrabold text-white">
                  EB
                </div>
                <div className="min-w-0">
                  <p className="font-display truncate text-xs font-extrabold text-[#142B50] sm:text-sm">
                    <span className="sm:hidden">{examName}</span>
                    <span className="hidden sm:inline">{examPaperName}</span>
                  </p>
                  <p className="hidden text-[10px] font-semibold text-slate-500 sm:block">
                    {examName} • Q{currentQuestionIndex + 1} of{" "}
                    {mockQuestions.length}
                  </p>
                </div>
              </div>

              {/* Center: Countdown Timer */}
              <div
                className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 font-mono text-xs font-extrabold tabular-nums sm:px-3.5 sm:text-sm ${
                  isUrgent
                    ? "animate-pulse border-rose-300 bg-rose-50 text-rose-700"
                    : "border-[#164A83]/20 bg-[#EDF7FD] text-[#142B50]"
                }`}
              >
                <Clock
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isUrgent ? "text-rose-600" : "text-[#164A83]"
                  }`}
                />
                <span>{formatTime(timeLeft)}</span>
              </div>

              {/* Right: Language, Palette & Clear Submit */}
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setQuestionLang((l) => (l === "english" ? "hindi" : "english"))
                  }
                  title="Switch Question Language"
                  className="flex h-9 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-bold text-[#142B50] hover:border-[#164A83] hover:bg-[#EDF7FD]"
                >
                  <Globe className="h-3.5 w-3.5 text-[#164A83]" />
                  <span className="text-[11px] font-extrabold">
                    {questionLang === "english" ? "EN" : "HI"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPaletteSubject(activeSubject);
                    setIsPaletteOpen(true);
                  }}
                  aria-label="Open Question Palette"
                  className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#142B50] px-2.5 text-xs font-bold text-white hover:bg-[#164A83] lg:hidden"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span className="font-mono text-[11px]">
                    {currentQuestionIndex + 1}/{mockQuestions.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsConfirmModalOpen(true)}
                  className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#FF7014] px-3 text-xs font-extrabold text-white shadow-xs hover:bg-[#E8600A] sm:px-4"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit</span>
                </button>
              </div>
            </div>

            {/* Thin Progress Line */}
            <div className="h-[3px] w-full bg-slate-100">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full bg-[#164A83] transition-all duration-300"
              />
            </div>
          </header>

          {saveNotice && (
            <div className="shrink-0 border-b border-[#CFE2F9] bg-[#E5F3FC] px-4 py-1 text-center text-[11px] font-bold text-[#142B50]">
              {saveNotice}
            </div>
          )}

          {/* SUBJECT TABS BAR (Compact Single Row for JEE/NEET) */}
          <div className="shrink-0 border-b border-slate-200 bg-[#EDF7FD] px-2.5 py-2 sm:px-6">
            <div className="flex items-center justify-between gap-2">
              <div className="no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto sm:w-auto">
                {subjectsList.map((sub) => {
                  const isActive = activeSubject === sub;
                  const subQs = mockQuestions.filter((q) => q.subject === sub);
                  const answeredCount = subQs.filter(
                    (q) => responses[q.id] !== undefined && responses[q.id] !== ""
                  ).length;
                  const mobileName = sub === "Mathematics" ? "Maths" : sub;

                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => handleSubjectChange(sub)}
                      className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs whitespace-nowrap transition-all sm:flex-none sm:px-4 sm:py-1.5 ${
                        isActive
                          ? "bg-[#142B50] font-extrabold text-white shadow-xs"
                          : "border border-[#164A83]/15 bg-white font-bold text-[#142B50] hover:border-[#164A83]"
                      }`}
                    >
                      <span className="sm:hidden">{mobileName}</span>
                      <span className="hidden sm:inline">{sub}</span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold leading-none ${
                          isActive
                            ? "bg-[#FF7014] text-white"
                            : "bg-[#EDF7FD] text-[#164A83]"
                        }`}
                      >
                        {answeredCount}/{subQs.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="hidden shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#164A83]/15 bg-white px-3 py-1.5 text-xs font-bold text-[#142B50] hover:border-[#164A83] lg:flex"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
                <span>{isFullscreen ? "Exit Fullscreen" : "Fullscreen"}</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* ================================================================= */}
      {/* MAIN BODY: LEFT QUESTION CANVAS + RIGHT DOCKED PALETTE            */}
      {/* ================================================================= */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-[#F4F6FA] lg:flex-row">
        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#F4F6FA]">
          {/* Scrollable Question Area */}
          <div
            ref={scrollContainerRef}
            className={`min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-5 ${
              isCpa ? "lg:px-6 lg:py-5" : "sm:px-8 sm:py-6"
            }`}
          >
            {isCpa ? (
              <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col pb-4">
                {/* BECKER / AICPA PROMETRIC SINGLE UNIFIED QUESTION CARD */}
                <div className="flex flex-1 flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
                  {/* Soft Indigo Card Header Strip (Matches Becker Q Header) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-xl border-b border-slate-200/80 bg-[#EAEFFA] px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleToggleMarkReview}
                        title={isCurrentMarked ? "Unflag Question" : "Flag Question"}
                        className="cursor-pointer rounded p-0.5 text-[#0F294A] transition-colors hover:bg-white/70"
                      >
                        <Bookmark
                          className={`h-4 w-4 ${
                            isCurrentMarked
                              ? "fill-[#FF7014] text-[#FF7014]"
                              : "text-[#0F294A]"
                          }`}
                        />
                      </button>
                      <span className="font-display text-base font-extrabold text-[#0F294A]">
                        Question {currentQuestionIndex + 1}
                      </span>
                      <span className="rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-extrabold text-[#164A83]">
                        {activeSubject}
                        {currentQuestion?.diagramId ? " • Exhibit" : ""}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleSaveQuestionBookmark}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-bold transition ${
                          savedBookmarkKeys.includes(
                            `${testId}::${currentQuestion?.id}`
                          )
                            ? "border-amber-300 bg-amber-50 text-amber-800"
                            : "border-slate-300/70 bg-white/80 text-[#0F294A] hover:bg-white"
                        }`}
                      >
                        <span>
                          {savedBookmarkKeys.includes(
                            `${testId}::${currentQuestion?.id}`
                          )
                            ? "Saved"
                            : "Save Item"}
                        </span>
                      </button>
                      <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-extrabold text-emerald-800">
                        No Negative Marking
                      </span>
                    </div>
                  </div>

                  {/* Card Statement, Visual Exhibit & Becker Radio Options */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                    <div>
                      <p className="select-text text-[15px] font-medium leading-relaxed text-[#0F294A] sm:text-[15.5px]">
                        {formatFormulaText(currentQuestion?.textEn)}
                      </p>

                      <QuestionDiagram diagramId={currentQuestion?.diagramId} />

                      {/* Becker Radio-Style A/B/C/D List */}
                      {currentQuestion?.type === "MCQ" && (
                        <div className="mt-6 space-y-3">
                          {currentQuestion.options?.map((opt, idx) => {
                            const letters = ["A", "B", "C", "D"];
                            const letter = letters[idx] || `${idx + 1}`;
                            const isSelected =
                              responses[currentQuestion.id] === opt.id;

                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => handleOptionSelect(opt.id)}
                                className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-all ${
                                  isSelected
                                    ? "border-[#164A83] bg-[#EDF7FD] ring-1 ring-[#164A83]"
                                    : "border-transparent hover:border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                                    isSelected
                                      ? "border-[#0F294A] bg-white"
                                      : "border-slate-400 bg-white"
                                  }`}
                                >
                                  {isSelected && (
                                    <span className="h-2 w-2 rounded-full bg-[#0F294A]" />
                                  )}
                                </span>
                                <span className="w-5 shrink-0 text-sm font-extrabold text-[#0F294A]">
                                  {letter}.
                                </span>
                                <span
                                  className={`flex-1 text-sm leading-snug ${
                                    isSelected
                                      ? "font-bold text-[#0F294A]"
                                      : "font-medium text-slate-800"
                                  }`}
                                >
                                  {formatFormulaText(opt.textEn)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Numerical / TBS Exhibit Entry */}
                      {currentQuestion?.type === "Numerical" && (
                        <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                          <label className="block text-xs font-extrabold uppercase tracking-wider text-[#164A83]">
                            TBS Quantitative Response (Enter Dollar / Value)
                          </label>
                          <div className="mt-2.5 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={
                                (responses[currentQuestion.id] as string) || ""
                              }
                              onChange={(e) =>
                                handleNumericalInput(e.target.value)
                              }
                              className="w-full rounded-lg border-2 border-[#164A83]/35 bg-white px-4 py-2.5 font-mono text-lg font-extrabold text-[#0F294A] outline-none focus:border-[#0F294A] sm:max-w-xs"
                              placeholder="e.g. 190000"
                            />
                            <span className="text-xs font-medium text-slate-500">
                              Use the Excel Spreadsheet or Tape Calculator to verify calculations.
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Exact Becker Bottom Card Arrows: Circular < Left  |  Clear  |  Circular > Right */}
                    <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={goToPrevQuestion}
                          disabled={currentQuestionIndex === 0}
                          aria-label="Previous Question"
                          className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                            currentQuestionIndex === 0
                              ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                              : "cursor-pointer border-slate-200 bg-slate-100 text-[#0F294A] hover:bg-slate-200"
                          }`}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        {isCurrentAnswered() && (
                          <button
                            type="button"
                            onClick={handleClearResponse}
                            className="cursor-pointer rounded-md px-2 py-1 text-xs font-bold text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                          >
                            Clear Answer
                          </button>
                        )}
                      </div>

                      {currentQuestionIndex === mockQuestions.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setIsConfirmModalOpen(true)}
                          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#0F294A] px-4 text-xs font-extrabold text-white hover:bg-[#164A83]"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>Finish &amp; Submit</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleSaveNext}
                          aria-label="Next Question"
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-[#0F294A] transition-colors hover:bg-[#0F294A] hover:text-white"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mx-auto w-full max-w-3xl">
              {/* Question Meta Bar */}
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg font-extrabold text-[#142B50] sm:text-xl">
                    Q{currentSubjectIndex}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    of {subjectQuestions.length} in {activeSubject}
                  </span>
                  <span className="rounded-md bg-[#E5F3FC] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#164A83]">
                    {currentQuestion?.type === "Numerical"
                      ? "Numerical"
                      : "Single Choice"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveQuestionBookmark}
                    title="Save question to Bookmarks"
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                      savedBookmarkKeys.includes(
                        `${testId}::${currentQuestion?.id}`
                      )
                        ? "border-amber-300 bg-amber-50 text-amber-800"
                        : "border-slate-200 bg-white text-[#142B50] hover:border-[#164A83]"
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        savedBookmarkKeys.includes(
                          `${testId}::${currentQuestion?.id}`
                        )
                          ? "fill-amber-500 text-amber-500"
                          : "text-[#164A83]"
                      }`}
                    />
                    <span>Bookmark</span>
                  </button>

                  {isCpa ? (
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                      <span>No Negative Marking</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-extrabold">
                      <span className="text-emerald-700">+4</span>
                      <span className="text-slate-300">/</span>
                      <span className="text-rose-600">-1</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Question Statement Card */}
              <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
                <h2 className="select-text text-[15px] font-semibold leading-relaxed text-[#142B50] sm:text-lg">
                  {formatFormulaText(
                    questionLang === "hindi"
                      ? currentQuestion?.textHi
                      : currentQuestion?.textEn
                  )}
                </h2>
                <QuestionDiagram diagramId={currentQuestion?.diagramId} />
              </div>

              {/* MCQ Options List */}
              {currentQuestion?.type === "MCQ" && (
                <div className="space-y-2.5">
                  {currentQuestion.options?.map((opt, idx) => {
                    const letters = ["A", "B", "C", "D"];
                    const letter = letters[idx] || `${idx + 1}`;
                    const isSelected =
                      responses[currentQuestion.id] === opt.id;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleOptionSelect(opt.id)}
                        className={`flex min-h-[54px] w-full cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
                          isSelected
                            ? "border-[#164A83] bg-[#E5F3FC] ring-1 ring-[#164A83]"
                            : "border-slate-200 bg-white hover:border-[#164A83]/50 hover:bg-[#F8FBFF]"
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${
                            isSelected
                              ? "bg-[#164A83] text-white"
                              : "bg-[#F4F8FD] text-[#142B50]"
                          }`}
                        >
                          {isSelected ? (
                            <Check className="h-4 w-4 stroke-[3]" />
                          ) : (
                            letter
                          )}
                        </span>
                        <span
                          className={`flex-1 text-sm leading-snug sm:text-base ${
                            isSelected
                              ? "font-bold text-[#142B50]"
                              : "font-medium text-slate-800"
                          }`}
                        >
                          {formatFormulaText(
                            questionLang === "hindi" ? opt.textHi : opt.textEn
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Numerical Value Input + Phone-Friendly On-Screen Keypad */}
              {currentQuestion?.type === "Numerical" && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Enter Numerical Answer
                  </label>
                  <div className="mt-2.5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="w-full sm:max-w-xs">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={(responses[currentQuestion.id] as string) || ""}
                        onChange={(e) => handleNumericalInput(e.target.value)}
                        className="w-full rounded-xl border-2 border-[#164A83]/30 bg-[#F8FBFF] px-4 py-3 font-mono text-xl font-black text-[#142B50] outline-none transition-all focus:border-[#164A83] focus:bg-white sm:text-2xl"
                        placeholder="e.g. 24.5"
                      />
                      <p className="mt-2 text-[11px] font-medium text-slate-500">
                        Use decimal point (.) if needed. Tap keypad or type
                        directly.
                      </p>
                    </div>

                    {/* Built-in Tactile Numerical Keypad for Mobile & Desktop */}
                    <div className="grid w-full max-w-[260px] grid-cols-3 gap-2">
                      {[
                        "1",
                        "2",
                        "3",
                        "4",
                        "5",
                        "6",
                        "7",
                        "8",
                        "9",
                        ".",
                        "0",
                        "-",
                      ].map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => appendNumericalKey(k)}
                          className="flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-[#F8FBFF] font-mono text-base font-extrabold text-[#142B50] active:scale-95 hover:border-[#164A83] hover:bg-[#E5F3FC]"
                        >
                          {k}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => appendNumericalKey("BACKSPACE")}
                        className="col-span-2 flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#142B50] hover:border-[#164A83]"
                      >
                        <Delete className="h-4 w-4" />
                        <span>Backspace</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => appendNumericalKey("CLEAR")}
                        className="flex h-10 cursor-pointer items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-xs font-bold text-rose-700 hover:bg-rose-100"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Desktop Keyboard Shortcuts Hint */}
              <div className="mt-8 hidden items-center justify-center gap-4 text-[11px] text-slate-400 md:flex">
                <span>
                  Keys <strong>A–D</strong> select
                </span>
                <span>•</span>
                <span>
                  <strong>Enter / →</strong> Save &amp; Next
                </span>
                <span>•</span>
                <span>
                  <strong>←</strong> Previous
                </span>
                <span>•</span>
                <span>
                  <strong>M</strong> Mark Review
                </span>
              </div>
            </div>
            )}
          </div>

          {/* =============================================================== */}
          {/* THUMB-FRIENDLY BOTTOM NAVIGATION BAR (JEE/NEET Only)            */}
          {/* =============================================================== */}
          {!isCpa && (
            <footer className="z-20 shrink-0 border-t border-slate-200 bg-white px-2.5 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(20,43,80,0.04)] sm:px-6">
              <div className="mx-auto flex max-w-3xl items-center justify-between gap-2">
                {/* Left: Clear & Mark for Review */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleClearResponse}
                    disabled={!isCurrentAnswered()}
                    className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-all sm:px-3.5 ${
                      isCurrentAnswered()
                        ? "cursor-pointer border-slate-200 bg-white text-[#142B50] hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                        : "cursor-not-allowed border-slate-100 text-slate-300"
                    }`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Clear</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMarkReview}
                    className={`flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-all sm:px-3.5 ${
                      isCurrentMarked
                        ? "border-purple-400 bg-purple-50 text-purple-800"
                        : "border-slate-200 bg-white text-[#142B50] hover:border-[#164A83]"
                    }`}
                  >
                    <Flag
                      className={`h-3.5 w-3.5 ${
                        isCurrentMarked
                          ? "fill-purple-600 text-purple-600"
                          : "text-slate-500"
                      }`}
                    />
                    <span className="hidden min-[370px]:inline">
                      {isCurrentMarked ? "Marked" : "Review"}
                    </span>
                  </button>
                </div>

                {/* Right: Prev & Save & Next / Submit */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={goToPrevQuestion}
                    disabled={currentQuestionIndex === 0}
                    className={`flex min-h-[42px] items-center justify-center gap-1 rounded-xl border px-3 text-xs font-bold sm:px-4 sm:text-sm ${
                      currentQuestionIndex === 0
                        ? "cursor-not-allowed border-slate-100 text-slate-300"
                        : "cursor-pointer border-slate-200 bg-white text-[#142B50] hover:border-[#164A83] hover:bg-[#EDF7FD]"
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden min-[380px]:inline">Prev</span>
                  </button>

                  {currentQuestionIndex === mockQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (isCurrentAnswered()) {
                          setStatus((prev) => {
                            const cur = prev[currentQuestion.id];
                            return {
                              ...prev,
                              [currentQuestion.id]:
                                cur === "marked" || cur === "answered_marked"
                                  ? "answered_marked"
                                  : "answered",
                            };
                          });
                        }
                        setIsConfirmModalOpen(true);
                      }}
                      className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs font-extrabold text-white shadow-xs hover:bg-emerald-700 sm:px-6 sm:text-sm"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Submit Test</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSaveNext}
                      className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#142B50] px-4 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#164A83] sm:px-6 sm:text-sm"
                    >
                      <span>Save &amp; Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </footer>
          )}
        </main>

        {isCpa && showCpaSpreadsheet && (
          <div className="h-[400px] w-full shrink-0 border-t border-slate-200 bg-white p-2 sm:p-4 lg:h-auto lg:w-[49%] lg:border-t-0 lg:bg-transparent lg:py-5 lg:pr-6 lg:pl-0">
            <CpaSpreadsheetPane onClose={() => setShowCpaSpreadsheet(false)} />
          </div>
        )}

        {/* =============================================================== */}
        {/* QUESTION PALETTE (Docked on Desktop for JEE/NEET; Hidden/Drawer on CPA) */}
        {/* =============================================================== */}
        <aside
          className={`fixed inset-y-0 right-0 z-50 flex w-[300px] shrink-0 transform flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-200 ease-out sm:w-[320px] ${
            isCpa ? "" : "lg:relative lg:translate-x-0 lg:shadow-none"
          } ${isPaletteOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-[#F8FBFF] px-4 py-3">
            <div className="flex items-center gap-2">
              <LayoutGrid className="h-4 w-4 text-[#164A83]" />
              <span className="font-display text-xs font-extrabold tracking-wide text-[#142B50]">
                Question Palette ({mockQuestions.length})
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsPaletteOpen(false)}
              aria-label="Close Palette"
              className="cursor-pointer rounded-lg p-1 text-slate-500 hover:bg-slate-200/70 hover:text-[#142B50] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 5-State Legend Counters */}
          <div className="grid shrink-0 grid-cols-2 gap-1.5 border-b border-slate-100 p-3 text-[11px] font-bold">
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200/70 bg-emerald-50 px-2 py-1.5 text-emerald-800">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-emerald-600 text-[10px] font-black text-white">
                {counts.answered}
              </span>
              <span className="truncate">Answered</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-rose-200/70 bg-rose-50 px-2 py-1.5 text-rose-800">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-rose-500 text-[10px] font-black text-white">
                {counts.notAnswered}
              </span>
              <span className="truncate">Not Answered</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-purple-200/70 bg-purple-50 px-2 py-1.5 text-purple-800">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-purple-600 text-[10px] font-black text-white">
                {counts.marked}
              </span>
              <span className="truncate">Marked</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-slate-700">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-200 text-[10px] font-black text-slate-700">
                {counts.notVisited}
              </span>
              <span className="truncate">Not Visited</span>
            </div>
            <div className="col-span-2 flex items-center gap-2 rounded-lg border border-[#164A83]/15 bg-[#EDF7FD] px-2.5 py-1.5 text-[#142B50]">
              <span className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded bg-purple-600 text-[10px] font-black text-white">
                {counts.answeredMarked}
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full border border-white bg-emerald-400" />
              </span>
              <span>Answered &amp; Marked for Review</span>
            </div>
          </div>

          {/* Subject Filter Inside Palette (Easy Jump Across All Sections) */}
          <div className="flex shrink-0 items-center gap-1 border-b border-slate-100 bg-[#F8FBFF] px-3 py-2">
            {subjectsList.map((sub) => {
              const active = (paletteSubject || activeSubject) === sub;
              const shortLabel = sub === "Mathematics" ? "Maths" : sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setPaletteSubject(sub)}
                  className={`flex-1 cursor-pointer rounded-lg py-1.5 text-[11px] font-extrabold transition-colors ${
                    active
                      ? "bg-[#164A83] text-white"
                      : "bg-white text-[#142B50] border border-slate-200 hover:border-[#164A83]"
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>

          {/* Question Grid */}
          <div className="hide-scrollbar flex-1 overflow-y-auto p-3.5">
            <div className="grid grid-cols-5 gap-2">
              {paletteQuestions.map((q) => {
                const isCurrent = currentQuestion?.id === q.id;
                const st = status[q.id] || "not_visited";

                let badgeStyle =
                  "border-slate-200 bg-[#F8FBFF] text-[#142B50] hover:border-[#164A83]";
                if (st === "answered") {
                  badgeStyle =
                    "border-emerald-600 bg-emerald-600 text-white shadow-2xs";
                } else if (st === "not_answered") {
                  badgeStyle =
                    "border-rose-500 bg-rose-500 text-white shadow-2xs";
                } else if (st === "marked" || st === "answered_marked") {
                  badgeStyle =
                    "border-purple-600 bg-purple-600 text-white shadow-2xs";
                }

                const globalIdx = mockQuestions.findIndex(
                  (mq) => mq.id === q.id
                );

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => navToQuestion(globalIdx)}
                    className={`relative flex h-10 cursor-pointer items-center justify-center rounded-xl border text-xs font-extrabold transition-all active:scale-95 ${badgeStyle} ${
                      isCurrent
                        ? "z-10 scale-105 ring-2 ring-[#FF7014] ring-offset-2"
                        : ""
                    }`}
                  >
                    {q.id}
                    {st === "answered_marked" && (
                      <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-white bg-emerald-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button in Palette */}
          <div className="shrink-0 border-t border-slate-100 bg-[#F8FBFF] p-3">
            <button
              type="button"
              onClick={() => setIsConfirmModalOpen(true)}
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#FF7014] py-2.5 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#E8600A]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Submit Full Exam</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Mobile Palette Backdrop */}
      {isPaletteOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-2xs lg:hidden"
          onClick={() => setIsPaletteOpen(false)}
        />
      )}

      {/* Floating Accounting Tape Calculator (CPA Mode) */}
      {isCpa && (
        <CpaTapeCalculatorModal
          open={showCpaCalc}
          onClose={() => setShowCpaCalc(false)}
        />
      )}

      {/* Submit Confirmation Modal */}
      {isConfirmModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setIsConfirmModalOpen(false)}
          />
          <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#164A83]/15 bg-[#EDF7FD] text-[#164A83]">
              <AlertCircle className="h-6 w-6" />
            </div>

            <h3 className="font-display text-center text-lg font-extrabold text-[#142B50]">
              Submit Exam Attempt?
            </h3>
            <p className="mt-1 mb-4 text-center text-xs text-slate-500">
              Review your attempt summary before final submission.
            </p>

            <div className="mb-5 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5">
              <div className="mb-2.5 grid grid-cols-2 gap-2 border-b border-slate-200 pb-2.5 text-center">
                <div>
                  <div className="font-display text-2xl font-extrabold text-emerald-600">
                    {totalAttempted}
                  </div>
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    Attempted
                  </div>
                </div>
                <div className="border-l border-slate-200">
                  <div className="font-display text-2xl font-extrabold text-rose-500">
                    {counts.notAnswered + counts.notVisited}
                  </div>
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    Unattempted
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div>
                  <div className="text-base font-extrabold text-purple-600">
                    {counts.marked + counts.answeredMarked}
                  </div>
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    Marked Review
                  </div>
                </div>
                <div className="border-l border-slate-200">
                  <div className="font-mono text-base font-extrabold text-[#142B50]">
                    {formatTime(timeLeft)}
                  </div>
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    Time Left
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setIsConfirmModalOpen(false)}
                className="flex-1 cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-[#142B50] hover:bg-slate-50"
              >
                Resume Test
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="flex-1 cursor-pointer rounded-xl bg-[#FF7014] px-3 py-2.5 text-xs font-extrabold text-white shadow-xs hover:bg-[#E8600A]"
              >
                Submit Exam
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar,
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar,
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

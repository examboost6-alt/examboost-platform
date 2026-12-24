"use client";

import React, { useEffect, useState, Suspense, useMemo } from "react";
import { useSearchParams, useRouter, useParams } from "next/navigation";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  Layers,
  Lightbulb,
  RotateCcw,
  Target,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";
import QuestionDiagram from "../components/QuestionDiagram";
import {
  buildExplainMyAnswer,
  categorizeCpaMistake,
} from "@/lib/cpaFeatures";
import {
  calculateCpaScaledScore,
  getCpaMockQuestions,
  getCpaPaperConfig,
  getCpaSubjectsForTest,
  getJeeMockQuestions,
  getNeetMockQuestions,
  QuestionType,
  jeeSubjectsList,
  neetSubjectsList,
} from "../mockData";
import {
  getQuestionInsight,
  getQuestionTopic,
} from "../data/questionInsights";
import { getSupabaseClient } from "@/lib/supabaseClient";

/**
 * Formats chemical formulas, powers, and inline expressions (e.g. H_2O, MLT^-^2, [Ni(CN)_4]^2^-).
 */
function formatFormulaText(text?: string) {
  if (!text) return null;
  const parts = text.split(
    /(\^[+-]?\d+\^?-?|\^\{[^}]+\}|_[0-9a-zA-Z]+|_\{[^}]+\})/g
  );
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("^{") && part.endsWith("}")) {
      return (
        <sup key={idx} className="text-[0.72em] leading-none">
          {part.slice(2, -1)}
        </sup>
      );
    }
    if (part.startsWith("^")) {
      return (
        <sup key={idx} className="text-[0.72em] leading-none">
          {part.slice(1)}
        </sup>
      );
    }
    if (part.startsWith("_{") && part.endsWith("}")) {
      return (
        <sub key={idx} className="text-[0.72em] leading-none">
          {part.slice(2, -1)}
        </sub>
      );
    }
    if (part.startsWith("_")) {
      return (
        <sub key={idx} className="text-[0.72em] leading-none">
          {part.slice(1)}
        </sub>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

type TopicStat = {
  topic: string;
  subject: string;
  total: number;
  correct: number;
  incorrect: number;
  skipped: number;
  attempted: number;
  marks: number;
  maxMarks: number;
  accuracy: number;
  status: "weak" | "moderate" | "strong" | "unattempted";
};

function interpolateRankAndPercentile(
  value: number,
  anchors: readonly [number, number, number][]
): { percentile: number; rank: number } {
  if (value >= anchors[0][0]) {
    return { percentile: anchors[0][1], rank: anchors[0][2] };
  }
  const last = anchors[anchors.length - 1];
  if (value <= last[0]) {
    return { percentile: last[1], rank: last[2] };
  }
  for (let i = 0; i < anchors.length - 1; i++) {
    const [x1, p1, r1] = anchors[i];
    const [x2, p2, r2] = anchors[i + 1];
    if (value <= x1 && value >= x2) {
      const t = x1 === x2 ? 0 : (x1 - value) / (x1 - x2);
      const percentile = p1 + (p2 - p1) * t;
      const rank = Math.max(1, Math.round(r1 + (r2 - r1) * t));
      return { percentile, rank };
    }
  }
  return { percentile: last[1], rank: last[2] };
}

// Anchors: [normalized score out of 300, percentile, estimated AIR out of ~14,00,000]
const JEE_MAIN_ANCHORS: readonly [number, number, number][] = [
  [300, 100.0, 1],
  [285, 99.99, 140],
  [260, 99.9, 1400],
  [235, 99.7, 4200],
  [205, 99.3, 9800],
  [180, 98.8, 16800],
  [155, 97.8, 30800],
  [130, 96.4, 50400],
  [105, 94.5, 77000],
  [93, 93.2, 95200],
  [75, 89.5, 147000],
  [60, 84.0, 224000],
  [45, 75.0, 350000],
  [30, 62.0, 532000],
  [19, 46.5, 749000],
  [10, 30.0, 980000],
  [0, 12.0, 1232000],
  [-75, 0.5, 1393000],
];

// Anchors: [percentage of max marks, percentile, estimated CRL rank out of ~1,85,000]
const JEE_ADV_ANCHORS: readonly [number, number, number][] = [
  [95, 99.99, 18],
  [85, 99.9, 185],
  [72, 99.45, 1000],
  [60, 98.4, 3000],
  [48, 95.7, 8000],
  [38, 90.8, 17000],
  [31, 84.8, 28000],
  [24, 73.0, 50000],
  [16, 54.0, 85000],
  [10, 35.0, 120000],
  [6, 21.0, 146000],
  [0, 8.0, 170000],
  [-25, 1.0, 183000],
];

// Anchors: [score out of 720, percentile, estimated AIR out of ~22,00,000]
const NEET_ANCHORS: readonly [number, number, number][] = [
  [720, 100.0, 1],
  [685, 99.95, 1100],
  [650, 99.5, 11000],
  [615, 98.5, 33000],
  [560, 95.5, 99000],
  [500, 91.0, 198000],
  [400, 82.0, 396000],
  [280, 66.0, 748000],
  [164, 50.0, 1100000],
  [90, 30.0, 1540000],
  [0, 10.0, 1980000],
  [-180, 0.5, 2189000],
];

function isAnswerCorrect(q: QuestionType, userAns: number | string | undefined) {
  if (userAns === undefined || userAns === "") return false;
  if (q.type === "MCQ") {
    return Number(userAns) === Number(q.correctOption);
  }
  const u = parseFloat(String(userAns));
  const c = parseFloat(String(q.correctAnswer));
  return !Number.isNaN(u) && !Number.isNaN(c) && Math.abs(u - c) < 1e-4;
}

function AnalysisContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const params = useParams();
  const testId = (params?.testId as string) || "";

  const [stats, setStats] = useState({
    score: 0,
    correct: 0,
    incorrect: 0,
    unattempted: 0,
    isNeet: false,
    isCpa: false,
    timeTaken: 0,
  });

  const [responses, setResponses] = useState<Record<number, number | string>>(
    {}
  );
  const [questions, setQuestions] = useState<QuestionType[]>([]);
  const [language, setLanguage] = useState<"english" | "hindi">("english");

  // Filter states for topic breakdown & solution review
  const [topicSubjectFilter, setTopicSubjectFilter] = useState<string>("all");
  const [topicStrengthFilter, setTopicStrengthFilter] = useState<
    "all" | "weak" | "strong" | "unattempted"
  >("all");
  const [filterStatus, setFilterStatus] = useState<
    "all" | "correct" | "incorrect" | "skipped"
  >("all");
  const [filterSubject, setFilterSubject] = useState<string>("all");
  const [filterTopic, setFilterTopic] = useState<string>("all");
  const [bookmarkedKeys, setBookmarkedKeys] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "topics" | "solutions">("overview");
  const [solutionPage, setSolutionPage] = useState(1);
  const [compactSolutions, setCompactSolutions] = useState(false);

  useEffect(() => {
    const queryAttemptId = searchParams.get("attemptId");
    let useFallback = true;

    let loadedScore = parseInt(searchParams.get("score") || "0", 10);
    let loadedCorrect = parseInt(searchParams.get("correct") || "0", 10);
    let loadedIncorrect = parseInt(searchParams.get("incorrect") || "0", 10);
    let loadedUnattempted = parseInt(
      searchParams.get("unattempted") || "0",
      10
    );
    let loadedIsCpa =
      searchParams.get("isCpa") === "true" || testId.includes("cpa");
    let loadedIsNeet =
      !loadedIsCpa &&
      (searchParams.get("isNeet") === "true" || testId.includes("med"));
    let loadedTime = parseInt(searchParams.get("timeTaken") || "0", 10);
    let loadedResponses: Record<number, number | string> = {};

    if (queryAttemptId && testId) {
      try {
        const seriesId = testId.split("-test")[0];
        const historyStr = localStorage.getItem(`exam_history_${seriesId}`);
        if (historyStr) {
          const existingHistory = JSON.parse(historyStr);
          const foundAttempt = existingHistory.find(
            (a: any) => a.attemptId.toString() === queryAttemptId
          );
          if (foundAttempt) {
            loadedScore = foundAttempt.score;
            loadedCorrect = foundAttempt.correct;
            loadedIncorrect = foundAttempt.incorrect;
            loadedUnattempted = foundAttempt.unattempted;
            loadedIsNeet = foundAttempt.isNeet;
            loadedTime = foundAttempt.timeTakenSeconds || loadedTime;
            loadedResponses = foundAttempt.responses || {};
            useFallback = false;
          }
        }
      } catch (e) {
        console.error("Could not load from history");
      }
    }

    if (useFallback && queryAttemptId) {
      (async () => {
        try {
          const sb = getSupabaseClient();
          const sessionRes = sb ? await sb.auth.getSession() : null;
          const token = sessionRes?.data?.session?.access_token;
          if (!token) return;
          const res = await fetch(
            `/api/student/attempts?attemptId=${encodeURIComponent(
              queryAttemptId
            )}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          const json = await res.json();
          if (res.ok && json?.success && json.attempt) {
            const att = json.attempt;
            const attIsCpa = att.workspaceKey === "finance-accounting";
            setStats({
              score: att.score,
              correct: att.correctCount,
              incorrect: att.incorrectCount,
              unattempted: att.unattemptedCount,
              isNeet: !attIsCpa && att.workspaceKey === "neet",
              isCpa: attIsCpa,
              timeTaken: att.timeTakenSeconds || 0,
            });
            setResponses(att.responses || {});
            setQuestions(
              attIsCpa
                ? getCpaMockQuestions(testId)
                : att.workspaceKey === "neet"
                  ? getNeetMockQuestions(testId)
                  : getJeeMockQuestions(testId)
            );
          }
        } catch {}
      })();
    }

    if (useFallback) {
      const storedResponses = sessionStorage.getItem("examResponses");
      if (storedResponses) {
        try {
          loadedResponses = JSON.parse(storedResponses);
        } catch (e) {}
      }
    }

    const loadedQuestions = loadedIsCpa
      ? getCpaMockQuestions(testId)
      : loadedIsNeet
        ? getNeetMockQuestions(testId)
        : getJeeMockQuestions(testId);

    // If URL had no query summary counts, recompute accurately from responses + loadedQuestions
    const hasQueryCounts =
      searchParams.has("correct") ||
      searchParams.has("incorrect") ||
      searchParams.has("score") ||
      !useFallback;
    if (!hasQueryCounts && loadedQuestions.length > 0) {
      let c = 0;
      let w = 0;
      let s = 0;
      loadedQuestions.forEach((q) => {
        const r = loadedResponses[q.id];
        if (r === undefined || r === "") {
          s++;
        } else if (isAnswerCorrect(q, r)) {
          c++;
        } else {
          w++;
        }
      });
      loadedCorrect = c;
      loadedIncorrect = w;
      loadedUnattempted = s;
      loadedScore = loadedIsCpa
        ? calculateCpaScaledScore(loadedQuestions, loadedResponses).scaledScore
        : c * 4 - w;
    }

    setStats({
      score: loadedScore,
      correct: loadedCorrect,
      incorrect: loadedIncorrect,
      unattempted: loadedUnattempted,
      isNeet: loadedIsNeet,
      isCpa: loadedIsCpa,
      timeTaken: loadedTime,
    });
    setResponses(loadedResponses);
    setQuestions(loadedQuestions);
  }, [searchParams, testId]);

  const maxScore = stats.isCpa ? 99 : stats.isNeet ? 720 : 300;
  const isJeeAdvanced =
    !stats.isCpa &&
    !stats.isNeet &&
    (testId.includes("mock-eng-2") || testId.includes("mock-eng-adv"));
  const totalQuestions =
    questions.length ||
    (stats.isCpa ? getCpaPaperConfig(testId).totalQuestions : 75);
  const attemptedCount = stats.correct + stats.incorrect;
  const accuracy =
    attemptedCount > 0 ? Math.round((stats.correct / attemptedCount) * 100) : 0;
  const avgTimePerAttempted =
    attemptedCount > 0 && stats.timeTaken > 0
      ? Math.round(stats.timeTaken / attemptedCount)
      : 0;

  const formatSeconds = (totalSec: number) => {
    if (!totalSec || totalSec <= 0) return "0m";
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m ${secs}s`;
  };

  const subjects = stats.isCpa
    ? getCpaSubjectsForTest(testId)
    : stats.isNeet
      ? neetSubjectsList
      : jeeSubjectsList;

  // Subject-wise stats
  const subjectWiseStats = useMemo(() => {
    const res: Record<
      string,
      {
        total: number;
        correct: number;
        incorrect: number;
        unattempted: number;
        score: number;
      }
    > = {};
    subjects.forEach((s) => {
      res[s] = { total: 0, correct: 0, incorrect: 0, unattempted: 0, score: 0 };
    });

    questions.forEach((q) => {
      const sub = q.subject || "Physics";
      if (!res[sub]) {
        res[sub] = {
          total: 0,
          correct: 0,
          incorrect: 0,
          unattempted: 0,
          score: 0,
        };
      }
      res[sub].total++;

      const ans = responses[q.id];
      if (ans !== undefined && ans !== "") {
        if (isAnswerCorrect(q, ans)) {
          res[sub].correct++;
          res[sub].score += stats.isCpa ? 1 : 4;
        } else {
          res[sub].incorrect++;
          if (!stats.isCpa) res[sub].score -= 1;
        }
      } else {
        res[sub].unattempted++;
      }
    });

    return res;
  }, [questions, responses, subjects, stats.isCpa]);

  // Weighted MCQ vs TBS diagnostic split for US CPA
  const cpaSplit = useMemo(() => {
    if (!stats.isCpa) return null;
    let mcqTotal = 0;
    let mcqCorrect = 0;
    let tbsTotal = 0;
    let tbsCorrect = 0;
    questions.forEach((q) => {
      const isTbs =
        q.type === "Numerical" || String(q.subject || "").toUpperCase().includes("TBS");
      const ok = isAnswerCorrect(q, responses[q.id]);
      if (isTbs) {
        tbsTotal++;
        if (ok) tbsCorrect++;
      } else {
        mcqTotal++;
        if (ok) mcqCorrect++;
      }
    });
    const mcqPct = mcqTotal > 0 ? Math.round((mcqCorrect / mcqTotal) * 100) : 0;
    const tbsPct = tbsTotal > 0 ? Math.round((tbsCorrect / tbsTotal) * 100) : 0;
    return { mcqTotal, mcqCorrect, tbsTotal, tbsCorrect, mcqPct, tbsPct };
  }, [stats.isCpa, questions, responses]);

  // Realistic Exam Standing (AICPA Bands & Weighted Split for US CPA; AIR & Percentile for JEE / NEET)
  const examStanding = useMemo(() => {
    const scorePct = Math.round((stats.score / maxScore) * 100);

    if (stats.isCpa) {
      const scaled = Math.min(99, Math.max(0, stats.score));
      const qualified = scaled >= 75;
      const bandLabel = scaled >= 75 ? "Stronger" : scaled >= 65 ? "Comparable" : "Weaker";
      return {
        examTitle: "US CPA",
        poolLabel: "AICPA Scaled Score (0–99)",
        percentile: bandLabel,
        rank: scaled,
        qualified,
        cutoffTargetLabel: "75 / 99 Scaled (Credit Passing Standard)",
        cutoffProgressPct: Math.min(100, Math.max(0, (scaled / 99) * 100)),
        statusText: qualified
          ? "Passing Credit Standard Earned (75+ Scaled Score)"
          : `${Math.max(1, 75 - scaled)} scaled points below the 75 AICPA passing standard`,
        categoryBenchmarks: [
          { label: "Passing Standard", value: "75 / 99 Scaled", dot: "bg-emerald-600" },
          { label: "Safe Zone Target", value: "82+ / 99 Scaled", dot: "bg-[#164A83]" },
        ],
      };
    }

    if (stats.isNeet) {
      const normNeet = (stats.score / maxScore) * 720;
      const { percentile, rank } = interpolateRankAndPercentile(
        normNeet,
        NEET_ANCHORS
      );
      const qualified = normNeet >= 164;
      return {
        examTitle: "NEET UG",
        poolLabel: "Out of ~22 Lakh candidates",
        percentile: percentile.toFixed(2),
        rank,
        qualified,
        cutoffTargetLabel: "164 / 720 (50th %ile)",
        cutoffProgressPct: Math.min(100, Math.max(0, (normNeet / 164) * 100)),
        statusText: qualified
          ? "Qualified General Cutoff (50th %ile+)"
          : `Below General Cutoff (${Math.max(0, Math.round(164 - normNeet))} marks short)`,
        categoryBenchmarks: [
          { label: "UR / EWS", value: "~164 / 720 (50%ile)" },
          { label: "OBC / SC / ST", value: "~129 / 720 (40%ile)" },
          { label: "Govt. MBBS Target", value: "615+ / 720" },
        ],
      };
    }

    if (isJeeAdvanced) {
      const pctVal = (stats.score / maxScore) * 100;
      const { percentile, rank } = interpolateRankAndPercentile(
        pctVal,
        JEE_ADV_ANCHORS
      );
      const subjectCutoffsMet = subjects.every((s) => {
        const sub = subjectWiseStats[s];
        const subMax = Math.max(1, (sub?.total || 25) * 4);
        return ((sub?.score || 0) / subMax) * 100 >= 10;
      });
      const aggregateMet = pctVal >= 31;
      const qualified = aggregateMet && subjectCutoffsMet;
      const crlCutoffMarks = Math.round(maxScore * 0.31);

      return {
        examTitle: "JEE Advanced",
        poolLabel: "Out of ~1.85 Lakh appeared",
        percentile: percentile.toFixed(2),
        rank,
        qualified,
        cutoffTargetLabel: `~${crlCutoffMarks} / ${maxScore} (~31% + 10%/sub)`,
        cutoffProgressPct: Math.min(100, Math.max(0, (pctVal / 31) * 100)),
        statusText: qualified
          ? "Qualified CRL Cutoff (IIT Rank Eligible)"
          : !aggregateMet
            ? `Below CRL Qualifying Cutoff (${Math.max(0, crlCutoffMarks - stats.score)} marks short)`
            : "Aggregate met, check 10% per-subject cutoff",
        categoryBenchmarks: [
          { label: "CRL (General)", value: "~31% agg + 10%/sub" },
          { label: "OBC-NCL / EWS", value: "~27.9% agg + 9%/sub" },
          { label: "SC / ST", value: "~15.5% agg + 5%/sub" },
        ],
      };
    }

    // JEE Main
    const normMain = (stats.score / maxScore) * 300;
    const { percentile, rank } = interpolateRankAndPercentile(
      normMain,
      JEE_MAIN_ANCHORS
    );
    const qualified = percentile >= 93.2;
    const cutoffMarks = 93;

    return {
      examTitle: "JEE Main",
      poolLabel: "Out of ~14 Lakh candidates",
      percentile: percentile.toFixed(2),
      rank,
      qualified,
      cutoffTargetLabel: `~${cutoffMarks} / 300 (~93.2 %ile)`,
      cutoffProgressPct: Math.min(100, Math.max(0, (normMain / cutoffMarks) * 100)),
      statusText: qualified
        ? "Qualified JEE Advanced Cutoff (93.2+ %ile)"
        : `Below General Cutoff (${Math.max(0, Math.round(cutoffMarks - normMain))} marks short)`,
      categoryBenchmarks: [
        { label: "General (UR)", value: "~93 Marks (93.2%ile)" },
        { label: "EWS / OBC-NCL", value: "~60 Marks (81%ile)" },
        { label: "SC / ST", value: "~35 / ~24 Marks" },
      ],
      scorePct,
    };
  }, [stats.score, stats.isNeet, maxScore, isJeeAdvanced, subjects, subjectWiseStats]);

  // Topic-wise Weak / Moderate / Strong computation
  const topicStatsList = useMemo<TopicStat[]>(() => {
    const map = new Map<
      string,
      {
        topic: string;
        subject: string;
        total: number;
        correct: number;
        incorrect: number;
        skipped: number;
      }
    >();

    questions.forEach((q) => {
      const topic = getQuestionTopic(q);
      const subject = q.subject || "Physics";
      const key = `${subject}::${topic}`;
      if (!map.has(key)) {
        map.set(key, {
          topic,
          subject,
          total: 0,
          correct: 0,
          incorrect: 0,
          skipped: 0,
        });
      }
      const entry = map.get(key)!;
      entry.total++;
      const ans = responses[q.id];
      if (ans === undefined || ans === "") {
        entry.skipped++;
      } else if (isAnswerCorrect(q, ans)) {
        entry.correct++;
      } else {
        entry.incorrect++;
      }
    });

    const list: TopicStat[] = Array.from(map.values()).map((item) => {
      const attempted = item.correct + item.incorrect;
      const marks = stats.isCpa
        ? item.correct
        : item.correct * 4 - item.incorrect;
      const maxMarks = stats.isCpa ? item.total : item.total * 4;
      const acc =
        attempted > 0 ? Math.round((item.correct / attempted) * 100) : 0;

      let status: TopicStat["status"] = "unattempted";
      if (attempted === 0) {
        status = "unattempted";
      } else if (marks < 0 || acc < 50 || (item.incorrect > 0 && item.correct === 0)) {
        status = "weak";
      } else if (acc < 80) {
        status = "moderate";
      } else {
        status = "strong";
      }

      return {
        ...item,
        attempted,
        marks,
        maxMarks,
        accuracy: acc,
        status,
      };
    });

    // Sort: Weak topics with most negative/wrong first, then moderate, then unattempted, then strong
    const rankOrder: Record<TopicStat["status"], number> = {
      weak: 0,
      moderate: 1,
      unattempted: 2,
      strong: 3,
    };

    return list.sort((a, b) => {
      if (rankOrder[a.status] !== rankOrder[b.status]) {
        return rankOrder[a.status] - rankOrder[b.status];
      }
      if (a.incorrect !== b.incorrect) return b.incorrect - a.incorrect;
      return a.accuracy - b.accuracy;
    });
  }, [questions, responses, stats.isCpa]);

  const weakTopics = useMemo(
    () => topicStatsList.filter((t) => t.status === "weak" || t.status === "moderate"),
    [topicStatsList]
  );
  const strongTopics = useMemo(
    () => topicStatsList.filter((t) => t.status === "strong"),
    [topicStatsList]
  );
  const unattemptedTopics = useMemo(
    () => topicStatsList.filter((t) => t.status === "unattempted"),
    [topicStatsList]
  );

  const visibleTopics = useMemo(() => {
    return topicStatsList.filter((t) => {
      if (topicSubjectFilter !== "all" && t.subject !== topicSubjectFilter) {
        return false;
      }
      if (topicStrengthFilter === "weak") {
        return t.status === "weak" || t.status === "moderate";
      }
      if (topicStrengthFilter === "strong") return t.status === "strong";
      if (topicStrengthFilter === "unattempted") {
        return t.status === "unattempted";
      }
      return true;
    });
  }, [topicStatsList, topicSubjectFilter, topicStrengthFilter]);

  const uniqueTopicNames = useMemo(
    () => Array.from(new Set(topicStatsList.map((t) => t.topic))),
    [topicStatsList]
  );

  // Filtered questions for solution review
  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (filterSubject !== "all" && q.subject !== filterSubject) return false;
      if (filterTopic !== "all" && getQuestionTopic(q) !== filterTopic) {
        return false;
      }

      const userAns = responses[q.id];
      const isAttempted = userAns !== undefined && userAns !== "";
      const isCorrect = isAttempted && isAnswerCorrect(q, userAns);

      if (filterStatus === "correct") return isAttempted && isCorrect;
      if (filterStatus === "incorrect") return isAttempted && !isCorrect;
      if (filterStatus === "skipped") return !isAttempted;
      return true;
    });
  }, [questions, responses, filterStatus, filterSubject, filterTopic]);

  const scrollToSolutions = (opts?: {
    status?: "all" | "correct" | "incorrect" | "skipped";
    subject?: string;
    topic?: string;
  }) => {
    if (opts?.status) setFilterStatus(opts.status);
    if (opts?.subject) setFilterSubject(opts.subject);
    if (opts?.topic) setFilterTopic(opts.topic);
    setSolutionPage(1);
    setActiveTab("solutions");
    setTimeout(() => {
      const el = document.getElementById("report-tabs-anchor");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  const solPageSize = 10;
  const totalSolPages = Math.max(1, Math.ceil(filteredQuestions.length / solPageSize));
  const safeSolPage = Math.min(solutionPage, totalSolPages);
  const paginatedQuestions = useMemo(
    () =>
      filteredQuestions.slice(
        (safeSolPage - 1) * solPageSize,
        safeSolPage * solPageSize
      ),
    [filteredQuestions, safeSolPage]
  );

  const handleRetake = () => {
    router.push(`/test/${testId}/instructions`);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#E6EFF9] pt-5 pb-16 font-sans text-[#142B50] select-none">
      <main className="mx-auto max-w-6xl space-y-5 px-3.5 sm:px-8">
        {/* Clean Non-Clipped Action Bar Below Site Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#EEF4FB] px-3 py-2 text-xs font-extrabold text-[#142B50] transition-colors hover:bg-[#142B50] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Dashboard</span>
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-sm font-extrabold text-[#142B50] sm:text-base">
                  {stats.isCpa
                    ? "AICPA Candidate Performance Report"
                    : "Scorecard & Performance Report"}
                </h1>
                <span className="hidden rounded-md bg-[#142B50] px-2 py-0.5 text-[10px] font-extrabold uppercase text-white sm:inline-block">
                  {examStanding.examTitle}
                </span>
              </div>
              <p className="truncate text-[11px] font-medium text-slate-500">
                {stats.isCpa
                  ? "Weighted 50% MCQ + 50% TBS • Scaled Score 0–99 (Passing Standard: 75)"
                  : "Score diagnosis, weak chapters & step-by-step explanations"}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {!stats.isCpa && (
              <button
                onClick={() =>
                  setLanguage((l) => (l === "english" ? "hindi" : "english"))
                }
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-2.5 py-2 text-xs font-extrabold text-[#142B50] hover:bg-[#E5F3FC]"
              >
                <Globe className="h-3.5 w-3.5 text-[#164A83]" />
                <span>{language === "english" ? "EN" : "हिंदी"}</span>
              </button>
            )}
            <button
              onClick={handleRetake}
              className="flex items-center gap-1.5 rounded-xl bg-[#FF7014] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#E8600A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retake Test</span>
            </button>
          </div>
        </div>

        {/* 1. CLEAN 2-PANEL SCORE HERO & 2x2 TELEMETRY SCORECARD */}
        <section className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#1E3A66] bg-[#142B50] text-white lg:grid-cols-12">
          {/* Left Navy Score, Section Split & Primary Actions */}
          <div className="flex flex-col justify-between gap-5 p-6 sm:p-7 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-sky-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  {examStanding.examTitle} Evaluated
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                    examStanding.qualified
                      ? "bg-emerald-500 text-white"
                      : "bg-[#FF7014] text-white"
                  }`}
                >
                  {stats.isCpa
                    ? examStanding.qualified
                      ? "Passed (75+ Credit)"
                      : "Below 75 Pass Target"
                    : examStanding.qualified
                      ? "Cutoff Qualified"
                      : "Below Cutoff"}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <div className="tabular-nums">
                  <span className="text-5xl font-black tracking-tight text-white">
                    {stats.score}
                  </span>
                  <span className="ml-1.5 text-lg font-bold text-sky-200">
                    /{maxScore}
                  </span>
                </div>
                <div className="border-l border-white/15 pl-4 text-xs font-semibold text-sky-100/90">
                  <p className="text-sm font-extrabold text-white">
                    {stats.isCpa
                      ? `AICPA Band: ${examStanding.percentile}`
                      : `Estimated AIR: #${examStanding.rank.toLocaleString("en-IN")}`}
                  </p>
                  <p className="mt-0.5 text-sky-200">{examStanding.statusText}</p>
                </div>
              </div>

              {/* Integrated Scaled Target Meter */}
              <div className="space-y-1.5">
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className={`h-full rounded-full ${
                      examStanding.qualified ? "bg-emerald-400" : "bg-[#FF7014]"
                    }`}
                    style={{ width: `${Math.max(4, examStanding.cutoffProgressPct)}%` }}
                  />
                  {stats.isCpa && (
                    <div
                      className="absolute inset-y-0 w-0.5 bg-white"
                      style={{ left: "75.7%" }}
                    />
                  )}
                </div>
                <div className="flex justify-between text-[11px] font-bold text-sky-200">
                  <span>
                    {stats.isCpa
                      ? "Current Scaled Progress"
                      : `Percentile: ${examStanding.percentile}%ile`}
                  </span>
                  <span>
                    {stats.isCpa ? "Target: 75 / 99 Pass" : examStanding.cutoffTargetLabel}
                  </span>
                </div>
              </div>

              {stats.isCpa && cpaSplit && (
                <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                  <div className="rounded-xl border border-white/12 bg-white/8 px-3.5 py-2.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-sky-200">
                      <span>MCQs (50% Weight)</span>
                      <span className="text-white">{cpaSplit.mcqPct}%</span>
                    </div>
                    <p className="mt-0.5 text-xs font-extrabold text-white">
                      {cpaSplit.mcqCorrect} / {cpaSplit.mcqTotal} Correct
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/12 bg-white/8 px-3.5 py-2.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-sky-200">
                      <span>TBS Exhibits (50% Weight)</span>
                      <span className="text-white">{cpaSplit.tbsPct}%</span>
                    </div>
                    <p className="mt-0.5 text-xs font-extrabold text-white">
                      {cpaSplit.tbsCorrect} / {cpaSplit.tbsTotal} Correct
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {stats.incorrect > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    scrollToSolutions({ status: "incorrect", topic: "all" })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-rose-700"
                >
                  <AlertTriangle className="h-4 w-4" />
                  Review {stats.incorrect} Mistakes
                </button>
              )}
              <button
                type="button"
                onClick={() => scrollToSolutions({ status: "all", topic: "all" })}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF7014] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#E8600A]"
              >
                <BookOpen className="h-4 w-4" />
                View All {totalQuestions} Solutions
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("topics")}
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-white/25"
              >
                <Target className="h-4 w-4 text-[#FF9B57]" />
                {weakTopics.length > 0
                  ? `${weakTopics.length} Priority Topics`
                  : `All ${topicStatsList.length} Topics`}
              </button>
            </div>
          </div>

          {/* Right Clean 2x2 KPI Telemetry Grid & Benchmarks */}
          <div className="flex flex-col justify-between gap-4 border-t border-white/15 bg-[#EAF3FD] p-5 text-[#142B50] sm:p-6 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#164A83]">
                  Scorecard Summary
                </span>
                <p className="text-[11px] font-semibold text-slate-600">
                  {stats.correct + stats.incorrect} of {totalQuestions} questions attempted
                </p>
              </div>
              <span className="rounded-full border border-[#164A83]/15 bg-white px-3 py-1 text-xs font-extrabold text-[#142B50]">
                {accuracy}% Accuracy
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => scrollToSolutions({ status: "correct", topic: "all" })}
                className="rounded-xl border border-emerald-200/80 bg-white p-3 text-left transition-colors hover:border-emerald-400"
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>Correct</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </div>
                <p className="mt-1 text-xl font-black tabular-nums text-emerald-700">
                  {stats.correct}
                </p>
              </button>

              <button
                type="button"
                onClick={() => scrollToSolutions({ status: "incorrect", topic: "all" })}
                className="rounded-xl border border-rose-200/80 bg-white p-3 text-left transition-colors hover:border-rose-400"
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>Incorrect</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                </div>
                <p className="mt-1 text-xl font-black tabular-nums text-rose-700">
                  {stats.incorrect}
                </p>
              </button>

              <button
                type="button"
                onClick={() => scrollToSolutions({ status: "skipped", topic: "all" })}
                className="rounded-xl border border-slate-200 bg-white p-3 text-left transition-colors hover:border-slate-400"
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>Skipped</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                </div>
                <p className="mt-1 text-xl font-black tabular-nums text-slate-700">
                  {stats.unattempted}
                </p>
              </button>

              <div className="rounded-xl border border-slate-200 bg-white p-3 text-left">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>Time &amp; Pace</span>
                  <Clock className="h-3.5 w-3.5 text-[#164A83]" />
                </div>
                <p className="mt-1 text-base font-black tabular-nums text-[#142B50]">
                  {formatSeconds(stats.timeTaken)}
                </p>
                {avgTimePerAttempted > 0 && (
                  <p className="text-[10px] font-bold text-slate-500">
                    {avgTimePerAttempted}s per attempted Q
                  </p>
                )}
              </div>
            </div>

            <div
              className={`grid gap-2 ${
                examStanding.categoryBenchmarks.length === 2 ? "grid-cols-2" : "grid-cols-3"
              }`}
            >
              {examStanding.categoryBenchmarks.map((cb: { label: string; value: string }) => (
                <div
                  key={cb.label}
                  className="rounded-xl border border-[#164A83]/10 bg-white/85 px-3 py-2 text-[11px]"
                >
                  <p className="font-bold text-slate-500">{cb.label}</p>
                  <p className="mt-0.5 font-black text-[#142B50]">{cb.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. CLEAN 3-TAB SECTION SWITCHER */}
        <div
          id="report-tabs-anchor"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-2"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "overview" as const, label: `Overview & Scorecard` },
              { id: "topics" as const, label: `Topics Breakdown (${topicStatsList.length})` },
              { id: "solutions" as const, label: `Step-by-Step Solutions (${filteredQuestions.length})` },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-extrabold transition-colors sm:text-[13px] ${
                    active
                      ? "bg-[#142B50] text-white"
                      : "text-slate-600 hover:bg-[#EEF4FB] hover:text-[#142B50]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="hidden px-3 text-[11px] font-bold text-slate-400 md:inline">
            Click any row or topic below to inspect detailed solutions
          </span>
        </div>

        {/* ── TAB 1: OVERVIEW & STRUCTURED SCORECARD ────────────────────────────── */}
        {activeTab === "overview" && (
          <div className="space-y-5">
            {/* Horizontal Progress Bars + Clean Aligned Scorecard Table */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Left Section / Testlet Attempt Progress Bars */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-black text-[#142B50] sm:text-base">
                        {stats.isCpa ? "Testlet Attempt Progress" : "Subject Progress"}
                      </h3>
                      <p className="text-[11px] font-medium text-slate-500">
                        {stats.isCpa
                          ? "Right, Wrong & Remaining items across Testlets 1–5"
                          : "Correct, Wrong & Remaining items per subject"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    {subjects.map((sub) => {
                      const s = subjectWiseStats[sub] || {
                        total: 0,
                        correct: 0,
                        incorrect: 0,
                        unattempted: 0,
                        score: 0,
                      };
                      const denom = Math.max(1, s.total);
                      const rightPct = (s.correct / denom) * 100;
                      const wrongPct = (s.incorrect / denom) * 100;

                      return (
                        <div key={sub} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-[#142B50]">{sub}</span>
                            <span className="text-[11px] font-semibold tabular-nums text-slate-500">
                              <strong className="text-emerald-700">{s.correct}R</strong>
                              {" • "}
                              <strong className="text-rose-600">{s.incorrect}W</strong>
                              {" • "}
                              <span>{s.unattempted} Skip</span>
                            </span>
                          </div>
                          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#EEF3F8]">
                            {rightPct > 0 && (
                              <div
                                className="h-full bg-emerald-500"
                                style={{ width: `${rightPct}%` }}
                              />
                            )}
                            {wrongPct > 0 && (
                              <div
                                className="h-full bg-rose-500"
                                style={{ width: `${wrongPct}%` }}
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3.5 text-[11px] font-bold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    Correct
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                    Wrong
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#DCE4EE]" />
                    Remaining / Skipped
                  </span>
                </div>
              </div>

              {/* Right Structured Clean Table With Explicit Column Headers */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-7">
                <div className="flex items-center justify-between border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5">
                  <h3 className="text-sm font-black text-[#142B50]">
                    {stats.isCpa ? "Testlet Score & Band Breakdown" : "Subject Score & Accuracy Table"}
                  </h3>
                  <span className="text-[11px] font-bold text-slate-500">
                    Click row to inspect
                  </span>
                </div>

                {/* Column Header Row */}
                <div className="grid grid-cols-12 items-center border-b border-slate-100 bg-slate-50/70 px-5 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  <div className="col-span-5">{stats.isCpa ? "Testlet" : "Subject"}</div>
                  <div className="col-span-3 text-right">Items (R / W / S)</div>
                  <div className="col-span-2 text-right">Score</div>
                  <div className="col-span-2 text-right">
                    {stats.isCpa ? "Band" : "Acc"}
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  {subjects.map((sub) => {
                    const subStat = subjectWiseStats[sub] || {
                      total: 0,
                      correct: 0,
                      incorrect: 0,
                      unattempted: 0,
                      score: 0,
                    };
                    const subAttempted = subStat.correct + subStat.incorrect;
                    const subAcc =
                      subAttempted > 0
                        ? Math.round((subStat.correct / subAttempted) * 100)
                        : 0;
                    const maxSub = stats.isCpa ? subStat.total : subStat.total * 4;
                    const band =
                      subAcc >= 75 ? "Stronger" : subAcc >= 55 ? "Comparable" : "Weaker";

                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() =>
                          scrollToSolutions({
                            subject: sub,
                            topic: "all",
                            status: "all",
                          })
                        }
                        className="grid w-full grid-cols-12 items-center gap-2 px-5 py-3.5 text-left transition-colors hover:bg-[#F4F8FD]"
                      >
                        <div className="col-span-5 min-w-0">
                          <p className="truncate text-xs font-extrabold text-[#142B50] sm:text-sm">
                            {sub}
                          </p>
                          <p className="text-[11px] font-semibold text-slate-400">
                            {subAttempted}/{subStat.total} Attempted
                          </p>
                        </div>

                        <div className="col-span-3 text-right text-[11px] font-bold tabular-nums text-slate-600">
                          {subStat.correct} / {subStat.incorrect} / {subStat.unattempted}
                        </div>

                        <div className="col-span-2 text-right text-xs font-black tabular-nums text-[#142B50]">
                          {subStat.score}/{maxSub}
                        </div>

                        <div className="col-span-2 flex items-center justify-end gap-1.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                              band === "Stronger"
                                ? "bg-[#DCFCE7] text-emerald-800"
                                : band === "Comparable"
                                  ? "bg-[#FEF3C7] text-amber-900"
                                  : "bg-[#FFE4E6] text-rose-800"
                            }`}
                          >
                            {stats.isCpa ? band : `${subAcc}%`}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Clean Color-Tinted Priority Action Strip */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-rose-200 bg-[#FFF4F4] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-black text-rose-900">
                    <TrendingDown className="h-4 w-4 text-rose-600" />
                    <span>Priority Topics to Fix First</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("topics")}
                    className="text-xs font-extrabold text-rose-700 hover:underline"
                  >
                    See All {topicStatsList.length} Topics &rarr;
                  </button>
                </div>
                {weakTopics.length === 0 ? (
                  <p className="text-xs font-semibold text-slate-600">
                    No attempted weak topics yet. Open Step-by-Step Solutions or Topics Breakdown to practice skipped items.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {weakTopics.slice(0, 6).map((wt) => (
                      <button
                        key={`${wt.subject}-${wt.topic}`}
                        type="button"
                        onClick={() =>
                          scrollToSolutions({
                            topic: wt.topic,
                            subject: wt.subject,
                            status: wt.incorrect > 0 ? "incorrect" : "all",
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-900 hover:bg-rose-50"
                      >
                        <span className="h-2 w-2 rounded-full bg-rose-500" />
                        <span>{wt.topic}</span>
                        <span className="text-[10px] font-black text-rose-600">
                          {wt.incorrect}W
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-[#ECFDF5] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-black text-emerald-950">
                    <TrendingUp className="h-4 w-4 text-emerald-600" />
                    <span>Strong Areas &amp; Next Step</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToSolutions({ status: "all", topic: "all" })}
                    className="text-xs font-extrabold text-emerald-800 hover:underline"
                  >
                    Review Solutions &rarr;
                  </button>
                </div>
                {strongTopics.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {strongTopics.slice(0, 6).map((st) => (
                      <button
                        key={`${st.subject}-${st.topic}`}
                        type="button"
                        onClick={() =>
                          scrollToSolutions({
                            topic: st.topic,
                            subject: st.subject,
                            status: "all",
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-xs font-bold text-emerald-900"
                      >
                        <span className="h-2 w-2 rounded-full bg-emerald-600" />
                        <span>{st.topic}</span>
                        <span className="text-[10px] font-black text-emerald-700">
                          {st.accuracy}%
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs font-semibold leading-relaxed text-emerald-900">
                    Solve your remaining skipped items ({stats.unattempted}) and review wrong answers in Step-by-Step Solutions to raise your scaled score toward <strong>{stats.isCpa ? "75 / 99" : examStanding.cutoffTargetLabel}</strong>.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: TOPICS BREAKDOWN (Clean Structured Table, Zero 35-Box Dump!) ── */}
        {activeTab === "topics" && (
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col gap-3 border-b border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                <button
                  onClick={() => setTopicSubjectFilter("all")}
                  className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    topicSubjectFilter === "all"
                      ? "bg-[#142B50] text-white"
                      : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  All Sections
                </button>
                {subjects.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setTopicSubjectFilter(sub)}
                    className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                      topicSubjectFilter === sub
                        ? "bg-[#142B50] text-white"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto">
                {(
                  [
                    { id: "all", label: `All (${topicStatsList.length})` },
                    { id: "weak", label: `Weak (${weakTopics.length})` },
                    { id: "strong", label: `Strong (${strongTopics.length})` },
                    { id: "unattempted", label: `Untested (${unattemptedTopics.length})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setTopicStrengthFilter(tab.id)}
                    className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-bold ${
                      topicStrengthFilter === tab.id
                        ? "bg-[#FF7014] text-white"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {visibleTopics.length === 0 ? (
                <div className="p-8 text-center text-xs font-bold text-slate-500">
                  No topics match this filter.
                </div>
              ) : (
                visibleTopics.map((t) => (
                  <div
                    key={`${t.subject}::${t.topic}`}
                    className="flex flex-col justify-between gap-3 px-5 py-3.5 hover:bg-[#F4F8FD] sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#E5F3FC] px-2 py-0.5 text-[10px] font-extrabold text-[#164A83]">
                          {t.subject}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            t.status === "weak" || t.status === "moderate"
                              ? "bg-[#FFE4E6] text-rose-800"
                              : t.status === "strong"
                                ? "bg-[#DCFCE7] text-emerald-800"
                                : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {t.status === "weak"
                            ? "Needs Work"
                            : t.status === "moderate"
                              ? "Moderate"
                              : t.status === "strong"
                                ? "Strong"
                                : "Untested"}
                        </span>
                      </div>
                      <p className="text-xs font-extrabold text-[#142B50] sm:text-sm">
                        {t.topic}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="w-28 space-y-1">
                        <div className="flex justify-between text-[10px] font-bold text-slate-500">
                          <span>{t.correct}C / {t.incorrect}W / {t.skipped}S</span>
                          <span>{t.accuracy}%</span>
                        </div>
                        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full bg-emerald-500" style={{ width: `${(t.correct / t.total) * 100}%` }} />
                          <div className="h-full bg-rose-500" style={{ width: `${(t.incorrect / t.total) * 100}%` }} />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          scrollToSolutions({
                            topic: t.topic,
                            subject: t.subject,
                            status: "all",
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-xl bg-[#EEF4FB] px-3 py-1.5 text-xs font-extrabold text-[#142B50] hover:bg-[#142B50] hover:text-white"
                      >
                        {t.total} Qs <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* ── TAB 3: STEP-BY-STEP SOLUTIONS (Structured Card + 2x2 Walkthrough) ── */}
        {activeTab === "solutions" && (
        <section id="solutions-section" className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                <button
                  onClick={() => { setFilterStatus("all"); setSolutionPage(1); }}
                  className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    filterStatus === "all"
                      ? "bg-[#142B50] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  All ({questions.length})
                </button>
                <button
                  onClick={() => { setFilterStatus("incorrect"); setSolutionPage(1); }}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    filterStatus === "incorrect"
                      ? "bg-rose-600 text-white"
                      : "bg-rose-50 text-rose-700 hover:bg-rose-100"
                  }`}
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Wrong ({stats.incorrect})</span>
                </button>
                <button
                  onClick={() => { setFilterStatus("correct"); setSolutionPage(1); }}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    filterStatus === "correct"
                      ? "bg-emerald-600 text-white"
                      : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Correct ({stats.correct})</span>
                </button>
                <button
                  onClick={() => { setFilterStatus("skipped"); setSolutionPage(1); }}
                  className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    filterStatus === "skipped"
                      ? "bg-slate-700 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Skipped ({stats.unattempted})
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={filterSubject}
                  onChange={(e) => {
                    setFilterSubject(e.target.value);
                    setFilterTopic("all");
                    setSolutionPage(1);
                  }}
                  aria-label="Filter by subject"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-[#142B50] outline-none"
                >
                  <option value="all">All Sections</option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <select
                  value={filterTopic}
                  onChange={(e) => {
                    setFilterTopic(e.target.value);
                    setSolutionPage(1);
                  }}
                  aria-label="Filter by topic"
                  className="max-w-[190px] truncate rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-[#142B50] outline-none"
                >
                  <option value="all">All Topics ({uniqueTopicNames.length})</option>
                  {uniqueTopicNames.map((tName) => (
                    <option key={tName} value={tName}>
                      {tName}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setCompactSolutions((prev) => !prev)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors ${
                    compactSolutions
                      ? "border-[#142B50] bg-[#142B50] text-white"
                      : "border-slate-200 bg-slate-50 text-[#142B50] hover:bg-[#E5F3FC]"
                  }`}
                >
                  {compactSolutions ? "Show Walkthroughs" : "Compact View"}
                </button>

                {!stats.isCpa && (
                  <button
                    onClick={() =>
                      setLanguage((l) => (l === "english" ? "hindi" : "english"))
                    }
                    className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-extrabold text-[#142B50] hover:bg-[#E5F3FC]"
                  >
                    <Globe className="h-3.5 w-3.5 text-[#164A83]" />
                    <span>{language === "english" ? "EN" : "हिंदी"}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] font-bold text-slate-500">
              <span>
                Showing{" "}
                <strong className="text-[#142B50]">
                  {filteredQuestions.length === 0
                    ? 0
                    : (safeSolPage - 1) * solPageSize + 1}
                  –{Math.min(safeSolPage * solPageSize, filteredQuestions.length)}
                </strong>{" "}
                of <strong className="text-[#142B50]">{filteredQuestions.length}</strong>{" "}
                questions
                {filterTopic !== "all" && (
                  <>
                    {" • "}Topic: <strong className="text-[#164A83]">{filterTopic}</strong>
                  </>
                )}
              </span>
              {(filterStatus !== "all" || filterSubject !== "all" || filterTopic !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setFilterStatus("all");
                    setFilterSubject("all");
                    setFilterTopic("all");
                    setSolutionPage(1);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-extrabold text-[#142B50] hover:bg-slate-100"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {paginatedQuestions.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                <p className="text-sm font-bold text-slate-500">
                  No questions match the selected filters.
                </p>
                <button
                  onClick={() => {
                    setFilterStatus("all");
                    setFilterSubject("all");
                    setFilterTopic("all");
                    setSolutionPage(1);
                  }}
                  className="mt-3 rounded-xl bg-[#E5F3FC] px-4 py-2 text-xs font-extrabold text-[#142B50] hover:bg-[#142B50] hover:text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              paginatedQuestions.map((q) => {
                const userAns = responses[q.id];
                const isAttempted = userAns !== undefined && userAns !== "";
                const isCorrect = isAttempted && isAnswerCorrect(q, userAns);
                const insight = getQuestionInsight(
                  q,
                  userAns,
                  isAttempted,
                  isCorrect
                );
                const mistakeCategory =
                  stats.isCpa && isAttempted && !isCorrect
                    ? categorizeCpaMistake(
                        q.textEn,
                        insight.topic,
                        q.type,
                        String(userAns || "")
                      )
                    : null;

                return (
                  <article
                    key={q.id}
                    className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs"
                  >
                    {/* Zone 1: Clean Card Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#F8FAFD] px-5 py-3">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg bg-[#142B50] px-2 text-xs font-black text-white">
                          Q{q.id}
                        </span>
                        <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-extrabold text-[#142B50]">
                          {q.subject}
                        </span>
                        <span className="truncate rounded-md bg-[#E5F3FC] px-2.5 py-0.5 text-[11px] font-bold text-[#164A83]">
                          {insight.topic}
                        </span>
                        <span className="text-[11px] font-bold text-slate-400">
                          {q.type === "MCQ" ? "MCQ" : stats.isCpa ? "TBS Numerical" : "Numerical"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {mistakeCategory && (
                          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-900">
                            {mistakeCategory}
                          </span>
                        )}

                        {!isAttempted ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                            <AlertCircle className="h-3 w-3" />
                            Skipped
                          </span>
                        ) : isCorrect ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                            <Check className="h-3 w-3 stroke-[3]" />
                            {stats.isCpa ? "Correct (+1)" : "Correct (+4)"}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-bold text-rose-700">
                            <X className="h-3 w-3 stroke-[3]" />
                            {stats.isCpa ? "Incorrect (0)" : "Incorrect (-1)"}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={async () => {
                            const sb = getSupabaseClient();
                            const sRes = sb ? await sb.auth.getSession() : null;
                            const tok = sRes?.data?.session?.access_token;
                            if (!tok) return;
                            const qKey = `${testId}::${q.id}`;
                            const r = await fetch("/api/student/bookmarks", {
                              method: "POST",
                              headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${tok}`,
                              },
                              body: JSON.stringify({
                                bookmark: {
                                  questionKey: qKey,
                                  testId,
                                  workspaceKey: stats.isCpa
                                    ? "us-cpa"
                                    : stats.isNeet
                                    ? "neet"
                                    : testId.includes("mock-eng-2")
                                    ? "jee-advanced"
                                    : "jee-main",
                                  examLabel: stats.isCpa ? "US CPA" : stats.isNeet ? "NEET UG" : "JEE",
                                  subject: q.subject,
                                  chapter: insight.topic,
                                  questionText: q.textEn,
                                  options: (q.options || []).map((o) => ({
                                    id: o.id,
                                    text: o.textEn,
                                  })),
                                  correctOption: q.correctOption,
                                  correctAnswer: q.correctAnswer,
                                },
                              }),
                            });
                            const j = await r.json().catch(() => null);
                            if (j?.success) {
                              setBookmarkedKeys((prev) =>
                                j.action === "added"
                                  ? [...prev, qKey]
                                  : prev.filter((k) => k !== qKey)
                              );
                            }
                          }}
                          className={`rounded-lg border p-1.5 text-xs transition-colors ${
                            bookmarkedKeys.includes(`${testId}::${q.id}`)
                              ? "border-amber-300 bg-amber-50 text-amber-600"
                              : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                          }`}
                          title="Bookmark question"
                        >
                          <Bookmark
                            className={`h-3.5 w-3.5 ${
                              bookmarkedKeys.includes(`${testId}::${q.id}`)
                                ? "fill-amber-500"
                                : ""
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Zone 2: Prompt, Exhibit & Options / Answer Strip */}
                    <div className="space-y-4 p-5 sm:p-6">
                      <div className="select-text text-sm font-semibold leading-relaxed text-[#142B50] sm:text-[15px]">
                        {formatFormulaText(
                          language === "hindi" ? q.textHi : q.textEn
                        )}
                      </div>

                      {q.diagramId && <QuestionDiagram diagramId={q.diagramId} />}

                      {/* MCQ Options Grid (Directly highlights Your Pick vs Correct Key) */}
                      {q.type === "MCQ" && q.options ? (
                        <div className="space-y-2">
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {q.options.map((opt, oIdx) => {
                              const letter = ["A", "B", "C", "D"][oIdx] || "";
                              const isUserPick =
                                isAttempted && Number(userAns) === opt.id;
                              const isAnswerKey = q.correctOption === opt.id;

                              let cardStyle =
                                "bg-[#F8FAFC] border-slate-200/80 text-slate-700";
                              let badgeStyle = "bg-slate-200 text-slate-700";

                              if (isAnswerKey) {
                                cardStyle =
                                  "bg-emerald-50/80 border-emerald-500 text-emerald-950";
                                badgeStyle = "bg-emerald-600 text-white";
                              } else if (isUserPick && !isCorrect) {
                                cardStyle =
                                  "bg-rose-50/80 border-rose-500 text-rose-950";
                                badgeStyle = "bg-rose-600 text-white";
                              }

                              return (
                                <div
                                  key={opt.id}
                                  className={`flex items-center gap-3 rounded-xl border p-3 text-xs font-medium sm:text-sm ${cardStyle}`}
                                >
                                  <div
                                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${badgeStyle}`}
                                  >
                                    {letter}
                                  </div>
                                  <div className="min-w-0 flex-1 break-words">
                                    {formatFormulaText(
                                      language === "hindi" ? opt.textHi : opt.textEn
                                    )}
                                  </div>
                                  {isAnswerKey && (
                                    <span className="shrink-0 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                                      Correct Key
                                    </span>
                                  )}
                                  {isUserPick && !isCorrect && (
                                    <span className="shrink-0 rounded bg-rose-100 px-2 py-0.5 text-[10px] font-black uppercase text-rose-800">
                                      Your Pick
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        /* Numerical / TBS Side-by-Side Comparison */
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-xs">
                            <span className="font-bold uppercase tracking-wider text-slate-500">
                              {language === "hindi" ? "आपका उत्तर" : "Your Answer"}
                            </span>
                            <span
                              className={`font-black tabular-nums ${
                                !isAttempted
                                  ? "text-slate-500"
                                  : isCorrect
                                  ? "text-emerald-700"
                                  : "text-rose-600"
                              }`}
                            >
                              {formatFormulaText(
                                language === "hindi"
                                  ? insight.userAnswerLabelHi
                                  : insight.userAnswerLabelEn
                              )}
                            </span>
                          </div>

                          <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs">
                            <span className="font-bold uppercase tracking-wider text-emerald-800">
                              {language === "hindi" ? "सही उत्तर" : "Correct Answer"}
                            </span>
                            <span className="font-black tabular-nums text-emerald-800">
                              {formatFormulaText(
                                language === "hindi"
                                  ? insight.correctAnswerLabelHi
                                  : insight.correctAnswerLabelEn
                              )}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Zone 3: Organized Walkthrough Grid (Zero Redundant Boxes) */}
                      {!compactSolutions && (
                        <div className="border-t border-slate-100 pt-4">
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#142B50]">
                              <Lightbulb className="h-3.5 w-3.5 text-[#FF7014]" />
                              {language === "hindi"
                                ? "सही उत्तर और विस्तृत हल"
                                : stats.isCpa
                                  ? "Explain My Answer"
                                  : "Step-by-Step Solution"}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                !isAttempted
                                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                                  : isCorrect
                                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                  : "bg-rose-50 text-rose-800 border border-rose-200"
                              }`}
                            >
                              {language === "hindi"
                                ? insight.mistakeHeadlineHi
                                : insight.mistakeHeadlineEn}
                            </span>
                          </div>

                          {stats.isCpa ? (
                            (() => {
                              const exp = buildExplainMyAnswer(q);
                              const steps = [
                                {
                                  key: "correct",
                                  title: "Why Correct Answer Is Right",
                                  tone: "border-emerald-200/90 bg-emerald-50/45 text-emerald-950",
                                  titleTone: "text-emerald-800",
                                  content: <p className="font-medium">{exp.whyCorrectRight}</p>,
                                },
                                ...(exp.otherOptionsWrong.length > 0
                                  ? [
                                      {
                                        key: "distractors",
                                        title: "Why Other Options Are Wrong",
                                        tone: "border-slate-200 bg-[#F8FAFC] text-slate-700",
                                        titleTone: "text-[#142B50]",
                                        content: (
                                          <ul className="space-y-1">
                                            {exp.otherOptionsWrong.map((o) => (
                                              <li key={o.label}>
                                                <strong className="text-rose-700">
                                                  {o.label}:
                                                </strong>{" "}
                                                {o.reason}
                                              </li>
                                            ))}
                                          </ul>
                                        ),
                                      },
                                    ]
                                  : []),
                                {
                                  key: "rule",
                                  title: "Authoritative Rule (ASC / AU-C / IRC)",
                                  tone: "border-[#164A83]/20 bg-[#EDF7FD]/70 text-[#142B50]",
                                  titleTone: "text-[#164A83]",
                                  content: <p className="font-bold">{exp.accountingRule}</p>,
                                },
                                {
                                  key: "trap",
                                  title: "CPA Exam Trap Alert",
                                  tone: "border-amber-200/90 bg-amber-50/55 text-amber-950",
                                  titleTone: "text-amber-900",
                                  content: <p className="font-medium">{exp.examTrap}</p>,
                                },
                              ];

                              return (
                                <div
                                  className={`grid grid-cols-1 gap-3 text-xs leading-relaxed ${
                                    steps.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"
                                  }`}
                                >
                                  {steps.map((step, sIdx) => (
                                    <div
                                      key={step.key}
                                      className={`rounded-xl border p-3.5 ${step.tone}`}
                                    >
                                      <p className={`mb-1.5 font-extrabold ${step.titleTone}`}>
                                        {sIdx + 1}. {step.title}
                                      </p>
                                      {step.content}
                                    </div>
                                  ))}
                                </div>
                              );
                            })()
                          ) : (
                            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 md:col-span-2">
                                <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wider text-[#164A83]">
                                  Solution Walkthrough
                                </p>
                                <p className="select-text text-xs font-medium leading-relaxed text-slate-700 sm:text-sm">
                                  {formatFormulaText(
                                    language === "hindi"
                                      ? insight.solutionHi
                                      : insight.solutionEn
                                  )}
                                </p>
                              </div>
                              <div className="rounded-xl border border-[#164A83]/15 bg-[#EDF7FD]/70 p-3.5">
                                <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wider text-[#164A83]">
                                  Rule / Formula &amp; Tip
                                </p>
                                <p className="text-xs font-bold text-[#142B50]">
                                  {formatFormulaText(insight.formula)}
                                </p>
                                <p className="mt-2 text-xs font-medium leading-relaxed text-slate-600">
                                  {formatFormulaText(
                                    language === "hindi"
                                      ? insight.mistakeDetailHi
                                      : insight.mistakeDetailEn
                                  )}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {totalSolPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-[#142B50]">
              <span className="text-slate-500">
                Showing {(safeSolPage - 1) * solPageSize + 1}–
                {Math.min(safeSolPage * solPageSize, filteredQuestions.length)} of{" "}
                {filteredQuestions.length} solutions
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safeSolPage <= 1}
                  onClick={() => setSolutionPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 px-3 py-1 disabled:opacity-40 hover:bg-slate-50"
                >
                  Prev
                </button>
                <span className="px-2">
                  Page {safeSolPage} / {totalSolPages}
                </span>
                <button
                  type="button"
                  disabled={safeSolPage >= totalSolPages}
                  onClick={() => setSolutionPage((p) => Math.min(totalSolPages, p + 1))}
                  className="rounded-lg border border-slate-200 px-3 py-1 disabled:opacity-40 hover:bg-slate-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </section>
        )}
      </main>
    </div>
  );
}

export default function ExamAnalysis() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#F5F8FC] font-bold text-slate-600">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#164A83] border-t-transparent" />
          <span className="text-xs uppercase tracking-wider text-slate-500">
            Loading Analysis...
          </span>
        </div>
      }
    >
      <AnalysisContent />
    </Suspense>
  );
}

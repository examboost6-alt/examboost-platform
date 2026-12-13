"use client";

import { useEffect, useState } from "react";
import {
  UploadCloud,
  FileJson,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Database,
  Upload,
  Sparkles,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";
import { adminFetch } from "@/lib/adminFetch";

const SAMPLE_JSON = {
  title: "US CPA FAR Full Simulation Mock",
  type: "Full Mock",
  durationMinutes: 240,
  isFree: false,
  totalMarks: 99,
  subjects: [
    {
      name: "FAR - Financial Accounting & Reporting",
      sections: [
        {
          name: "Testlet 1 (MCQ)",
          questions: [
            {
              id: 1,
              question: "Under ASC 606, when should an entity recognize revenue from a performance obligation satisfied over time?",
              options: [
                "Only upon final cash collection",
                "Progressively as control transfers to the customer",
                "At contract signing",
                "At fiscal year-end",
              ],
              correctOption: 1,
            },
          ],
        },
      ],
    },
  ],
};

export default function AdminUploadTest() {
  const [seriesList, setSeriesList] = useState<any[]>([]);
  const [selectedSeriesId, setSelectedSeriesId] = useState<string>("");
  const [jsonInput, setJsonInput] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [parsedPayload, setParsedPayload] = useState<any>(null);
  const [validationResult, setValidationResult] = useState<{
    status: "idle" | "success" | "error" | "uploaded";
    message: string;
    stats?: { questions: number; subjects: number; marks: number | string };
  }>({ status: "idle", message: "" });

  useEffect(() => {
    adminFetch(`/api/admin/access-data?t=${Date.now()}`)
      .then((json) => {
        const list = json.series || [];
        setSeriesList(list);
        if (list.length > 0) setSelectedSeriesId(String(list[0].id));
      })
      .catch(() => {});
  }, []);

  const handleValidate = () => {
    setIsValidating(true);
    setParsedPayload(null);
    setValidationResult({ status: "idle", message: "" });

    setTimeout(() => {
      try {
        if (!jsonInput.trim()) throw new Error("JSON payload cannot be empty.");
        const parsed = JSON.parse(jsonInput);

        if (!parsed.title || !Array.isArray(parsed.subjects)) {
          throw new Error("Missing required root keys: 'title' and 'subjects' array.");
        }

        let qCount = 0;
        parsed.subjects.forEach((s: any) => {
          s.sections?.forEach((sec: any) => {
            qCount += sec.questions?.length || 0;
          });
        });

        setParsedPayload(parsed);
        setValidationResult({
          status: "success",
          message: "JSON structure validated and ready to publish.",
          stats: {
            questions: qCount,
            subjects: parsed.subjects.length,
            marks: parsed.totalMarks ?? "Auto",
          },
        });
      } catch (err: any) {
        setValidationResult({
          status: "error",
          message: err.message || "Failed to parse JSON.",
        });
      } finally {
        setIsValidating(false);
      }
    }, 250);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setJsonInput((ev.target?.result as string) || "");
        setParsedPayload(null);
        setValidationResult({ status: "idle", message: "" });
      };
      reader.readAsText(file);
    }
  };

  const handleUploadToDB = async () => {
    if (!parsedPayload) {
      handleValidate();
      return;
    }
    if (!selectedSeriesId) {
      setValidationResult({ status: "error", message: "Please select a target test series first." });
      return;
    }

    setIsUploading(true);
    try {
      const res = await adminFetch("/api/admin/upload-test", {
        method: "POST",
        body: JSON.stringify({
          seriesId: Number(selectedSeriesId),
          payload: parsedPayload,
        }),
      });
      setJsonInput("");
      setParsedPayload(null);
      setValidationResult({
        status: "uploaded",
        message: `Test "${res.test?.title}" (#${res.test?.id}) saved to database and linked to series #${selectedSeriesId}!`,
      });
    } catch (err: any) {
      setValidationResult({
        status: "error",
        message: err.message || "Failed to push test to database.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 pb-10 max-w-6xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2 flex items-center gap-3">
            <Database className="w-8 h-8 text-primary" />
            Bulk Question Uploader
          </h1>
          <p className="text-slate-500 font-medium">
            Import Mock Tests or Previous Year Papers via JSON directly into a live Test Series.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setJsonInput(JSON.stringify(SAMPLE_JSON, null, 2));
            setParsedPayload(null);
            setValidationResult({ status: "idle", message: "" });
          }}
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-sm transition-all whitespace-nowrap"
        >
          <Sparkles className="w-4 h-4 text-accent" /> Load Sample Template
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
            <div className="mb-5 space-y-1.5">
              <label className="text-xs font-black uppercase tracking-wider text-slate-500">
                Target Test Series
              </label>
              <select
                value={selectedSeriesId}
                onChange={(e) => setSelectedSeriesId(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold outline-none"
              >
                {seriesList.length === 0 ? (
                  <option value="">Loading test series...</option>
                ) : (
                  seriesList.map((s) => (
                    <option key={s.id} value={s.id}>
                      #{s.id} — {s.title} ({s.exam || s.category || "Exam"})
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 mb-5">
              <h3 className="font-bold text-base text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <FileJson className="w-5 h-5 text-primary" /> Raw JSON Payload
              </h3>
              <label className="text-xs font-bold text-primary cursor-pointer hover:underline">
                Browse .json file
                <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            <div className="relative mb-5">
              {jsonInput.length === 0 && (
                <label className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/80 dark:bg-slate-900/40 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl cursor-pointer z-10">
                  <UploadCloud className="w-10 h-10 text-primary mb-2" />
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    Click to browse local .json file
                  </span>
                  <span className="text-xs font-medium text-slate-500 mt-1">
                    Or click &quot;Load Sample Template&quot; above
                  </span>
                  <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
                </label>
              )}
              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder="Paste your JSON text here..."
                className="w-full h-[360px] p-5 bg-slate-50 dark:bg-[#020617] text-slate-800 dark:text-slate-300 font-mono text-xs sm:text-sm border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:border-primary resize-none"
                spellCheck="false"
              />
            </div>

            <button
              type="button"
              onClick={handleValidate}
              disabled={isValidating || jsonInput.length === 0}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary hover:bg-primary/90 text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-md transition-all disabled:opacity-50"
            >
              {isValidating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Validating Schema...
                </>
              ) : (
                <>
                  Validate JSON Schema <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-7 shadow-xl h-full flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-black text-white mb-6">Validation &amp; Sync</h3>

              {validationResult.status === "idle" && (
                <div className="py-16 text-center text-slate-400">
                  <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm font-semibold">
                    Insert or load a JSON test payload and click Validate.
                  </p>
                </div>
              )}

              {validationResult.status === "error" && (
                <div className="bg-rose-500/10 border border-rose-500/30 p-5 rounded-2xl">
                  <h4 className="flex items-center gap-2 font-bold text-rose-400 mb-2">
                    <AlertCircle className="w-5 h-5" /> Error
                  </h4>
                  <p className="text-sm font-medium text-rose-200">{validationResult.message}</p>
                </div>
              )}

              {validationResult.status === "uploaded" && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-5 rounded-2xl">
                  <h4 className="flex items-center gap-2 font-bold text-emerald-400 mb-2">
                    <CheckCircle2 className="w-5 h-5" /> Published to Database
                  </h4>
                  <p className="text-sm font-medium text-emerald-200">{validationResult.message}</p>
                </div>
              )}

              {validationResult.status === "success" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <div className="bg-emerald-500/10 border border-emerald-500/30 p-5 rounded-2xl">
                    <h4 className="flex items-center gap-2 font-bold text-emerald-400 mb-1">
                      <CheckCircle2 className="w-5 h-5" /> Valid Payload
                    </h4>
                    <p className="text-xs text-emerald-200">{validationResult.message}</p>
                  </div>

                  {validationResult.stats && (
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                        <div className="text-xl font-black text-white">{validationResult.stats.questions}</div>
                        <div className="text-[10px] uppercase text-slate-400 font-bold">Questions</div>
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                        <div className="text-xl font-black text-white">{validationResult.stats.subjects}</div>
                        <div className="text-[10px] uppercase text-slate-400 font-bold">Subjects</div>
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                        <div className="text-xl font-black text-white">{validationResult.stats.marks}</div>
                        <div className="text-[10px] uppercase text-slate-400 font-bold">Marks</div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            <button
              type="button"
              onClick={handleUploadToDB}
              disabled={!parsedPayload || isUploading}
              className="mt-6 w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white font-black text-sm uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {isUploading ? "Pushing to Supabase..." : "Publish Test to Database"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

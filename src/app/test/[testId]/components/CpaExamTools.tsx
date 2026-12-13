"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Calculator as CalcIcon,
  Delete,
  Eraser,
  GripHorizontal,
  Italic,
  Plus,
  Table2,
  Underline,
  X,
} from "lucide-react";

/* ========================================================================= */
/* 1. ACCOUNTING TAPE CALCULATOR (Becker / Prometric Style Floating Window)   */
/* ========================================================================= */
interface CpaTapeCalculatorProps {
  open: boolean;
  onClose: () => void;
}

export function CpaTapeCalculatorModal({
  open,
  onClose,
}: CpaTapeCalculatorProps) {
  const [display, setDisplay] = useState<string>("0");
  const [storedValue, setStoredValue] = useState<number | null>(null);
  const [pendingOp, setPendingOp] = useState<string | null>(null);
  const [overwriteNext, setOverwriteNext] = useState<boolean>(true);
  const [memory, setMemory] = useState<number>(0);
  const [showTape, setShowTape] = useState<boolean>(true);
  const [tapeLines, setTapeLines] = useState<string[]>([]);
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
  }>({ dragging: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });
  const tapeEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    tapeEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [tapeLines]);

  const appendTape = useCallback((line: string) => {
    setTapeLines((prev) => [...prev.slice(-120), line]);
  }, []);

  const formatNum = (val: number): string => {
    if (!Number.isFinite(val)) return "Error";
    const rounded = Math.round(val * 1e10) / 1e10;
    return String(rounded);
  };

  const formatTapeNum = (val: number): string => {
    if (!Number.isFinite(val)) return "Error";
    return val.toLocaleString("en-US", { maximumFractionDigits: 6 });
  };

  const compute = (a: number, b: number, op: string): number => {
    switch (op) {
      case "+":
        return a + b;
      case "−":
      case "-":
        return a - b;
      case "×":
      case "*":
        return a * b;
      case "÷":
      case "/":
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  };

  const inputDigit = useCallback(
    (d: string) => {
      setDisplay((prev) => {
        if (overwriteNext || prev === "0" || prev === "Error") {
          setOverwriteNext(false);
          return d === "." ? "0." : d;
        }
        if (d === "." && prev.includes(".")) return prev;
        if (prev.length >= 15) return prev;
        return prev + d;
      });
    },
    [overwriteNext]
  );

  const handleOperator = useCallback(
    (op: string) => {
      const current = parseFloat(display);
      if (Number.isNaN(current)) return;

      if (storedValue !== null && pendingOp && !overwriteNext) {
        const res = compute(storedValue, current, pendingOp);
        appendTape(`${formatTapeNum(current)} ${pendingOp}`);
        setStoredValue(res);
        setDisplay(formatNum(res));
      } else {
        appendTape(`${formatTapeNum(current)} ${op}`);
        setStoredValue(current);
      }
      setPendingOp(op);
      setOverwriteNext(true);
    },
    [appendTape, display, overwriteNext, pendingOp, storedValue]
  );

  const handleEquals = useCallback(() => {
    const current = parseFloat(display);
    if (Number.isNaN(current)) return;
    if (storedValue !== null && pendingOp) {
      const res = compute(storedValue, current, pendingOp);
      appendTape(`${formatTapeNum(current)} =`);
      appendTape(`= ${formatTapeNum(res)}`);
      appendTape("──────────────");
      setDisplay(formatNum(res));
      setStoredValue(null);
      setPendingOp(null);
      setOverwriteNext(true);
    }
  }, [appendTape, display, pendingOp, storedValue]);

  const handlePercent = () => {
    const cur = parseFloat(display);
    if (Number.isNaN(cur)) return;
    const val =
      storedValue !== null && (pendingOp === "+" || pendingOp === "−" || pendingOp === "-")
        ? (storedValue * cur) / 100
        : cur / 100;
    setDisplay(formatNum(val));
    setOverwriteNext(true);
  };

  const handleSqrt = () => {
    const cur = parseFloat(display);
    if (Number.isNaN(cur) || cur < 0) {
      setDisplay("Error");
      setOverwriteNext(true);
      return;
    }
    const val = Math.sqrt(cur);
    appendTape(`√(${formatTapeNum(cur)}) = ${formatTapeNum(val)}`);
    setDisplay(formatNum(val));
    setOverwriteNext(true);
  };

  const handleReciprocal = () => {
    const cur = parseFloat(display);
    if (Number.isNaN(cur) || cur === 0) {
      setDisplay("Error");
      setOverwriteNext(true);
      return;
    }
    const val = 1 / cur;
    setDisplay(formatNum(val));
    setOverwriteNext(true);
  };

  const handleToggleSign = () => {
    const cur = parseFloat(display);
    if (Number.isNaN(cur) || cur === 0) return;
    setDisplay(formatNum(-cur));
  };

  const handleClearAll = () => {
    setDisplay("0");
    setStoredValue(null);
    setPendingOp(null);
    setOverwriteNext(true);
  };

  const handleClearEntry = () => {
    setDisplay("0");
    setOverwriteNext(true);
  };

  const handleBackspace = useCallback(() => {
    if (overwriteNext || display === "Error") {
      setDisplay("0");
      setOverwriteNext(true);
      return;
    }
    setDisplay((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
  }, [display, overwriteNext]);

  // Dragging handlers
  useEffect(() => {
    if (!open) return;
    const onMove = (e: PointerEvent) => {
      if (!dragRef.current.dragging) return;
      setPos({
        x: dragRef.current.baseX + (e.clientX - dragRef.current.startX),
        y: dragRef.current.baseY + (e.clientY - dragRef.current.startY),
      });
    };
    const onUp = () => {
      dragRef.current.dragging = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      className="fixed top-20 right-4 z-[70] overflow-hidden rounded-xl border border-[#142B50]/30 bg-[#F1F5F9] shadow-[0_22px_55px_-12px_rgba(15,23,42,0.45)] sm:right-10"
    >
      {/* Draggable Navy Title Bar */}
      <div
        onPointerDown={(e) => {
          dragRef.current = {
            dragging: true,
            startX: e.clientX,
            startY: e.clientY,
            baseX: pos.x,
            baseY: pos.y,
          };
        }}
        className="flex cursor-move items-center justify-between bg-[#142B50] px-3.5 py-2.5 text-white select-none"
      >
        <div className="flex items-center gap-2">
          <GripHorizontal className="h-3.5 w-3.5 text-sky-300" />
          <span className="text-xs font-extrabold tracking-wide">Calculator</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded p-0.5 text-slate-300 hover:bg-white/10 hover:text-white"
          aria-label="Close Calculator"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col sm:flex-row">
        {/* Left: Keypad */}
        <div className="w-[262px] p-3">
          {/* Tape Controls */}
          <div className="mb-2 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setShowTape((v) => !v)}
              className={`cursor-pointer rounded border py-1 text-[10px] font-extrabold uppercase tracking-wider transition ${
                showTape
                  ? "border-[#142B50] bg-[#142B50] text-white"
                  : "border-slate-300 bg-white text-[#142B50]"
              }`}
            >
              TAPE
            </button>
            <button
              type="button"
              onClick={() => setTapeLines([])}
              className="cursor-pointer rounded border border-slate-300 bg-white py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#142B50] hover:bg-slate-50"
            >
              CLEAR TAPE
            </button>
          </div>

          {/* LCD Display */}
          <div className="mb-2.5 rounded border border-slate-300 bg-white px-3 py-2 text-right shadow-inner">
            <div className="h-3.5 text-[10px] font-semibold text-slate-400">
              {storedValue !== null && pendingOp
                ? `${formatTapeNum(storedValue)} ${pendingOp}`
                : ""}
            </div>
            <div className="truncate font-mono text-2xl font-bold text-[#142B50]">
              {display}
            </div>
          </div>

          {/* Keypad Grid (5 Columns) */}
          <div className="grid grid-cols-5 gap-1.5 text-xs font-bold">
            {[
              { label: "MC", onClick: () => setMemory(0), cls: "bg-slate-200 text-[#142B50]" },
              {
                label: "MR",
                onClick: () => {
                  setDisplay(formatNum(memory));
                  setOverwriteNext(true);
                },
                cls: "bg-slate-200 text-[#142B50]",
              },
              {
                label: "MS",
                onClick: () => setMemory(parseFloat(display) || 0),
                cls: "bg-slate-200 text-[#142B50]",
              },
              {
                label: "M+",
                onClick: () => setMemory((m) => m + (parseFloat(display) || 0)),
                cls: "bg-slate-200 text-[#142B50]",
              },
              {
                label: "M-",
                onClick: () => setMemory((m) => m - (parseFloat(display) || 0)),
                cls: "bg-slate-200 text-[#142B50]",
              },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={b.onClick}
                className={`h-8 cursor-pointer rounded border border-slate-300 transition hover:brightness-95 ${b.cls}`}
              >
                {b.label}
              </button>
            ))}

            <button
              type="button"
              onClick={handleBackspace}
              className="flex h-8 cursor-pointer items-center justify-center rounded border border-slate-300 bg-white text-[#142B50] hover:bg-slate-50"
              aria-label="Backspace"
            >
              <Delete className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleClearEntry}
              className="h-8 cursor-pointer rounded border border-slate-300 bg-white text-[#142B50] hover:bg-slate-50"
            >
              CE
            </button>
            <button
              type="button"
              onClick={handleClearAll}
              className="h-8 cursor-pointer rounded border border-slate-300 bg-white text-rose-600 hover:bg-rose-50"
            >
              C
            </button>
            <button
              type="button"
              onClick={handleToggleSign}
              className="h-8 cursor-pointer rounded border border-slate-300 bg-white text-[#142B50] hover:bg-slate-50"
            >
              ±
            </button>
            <button
              type="button"
              onClick={handleSqrt}
              className="h-8 cursor-pointer rounded border border-slate-300 bg-white text-[#142B50] hover:bg-slate-50"
            >
              √
            </button>

            {["7", "8", "9"].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => inputDigit(d)}
                className="h-9 cursor-pointer rounded border border-slate-300 bg-white text-sm font-extrabold text-[#142B50] hover:bg-[#EDF7FD]"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleOperator("÷")}
              className="h-9 cursor-pointer rounded border border-slate-300 bg-[#E5F3FC] text-sm font-extrabold text-[#142B50] hover:bg-sky-200"
            >
              ÷
            </button>
            <button
              type="button"
              onClick={handlePercent}
              className="h-9 cursor-pointer rounded border border-slate-300 bg-white text-xs font-extrabold text-[#142B50] hover:bg-slate-50"
            >
              %
            </button>

            {["4", "5", "6"].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => inputDigit(d)}
                className="h-9 cursor-pointer rounded border border-slate-300 bg-white text-sm font-extrabold text-[#142B50] hover:bg-[#EDF7FD]"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleOperator("×")}
              className="h-9 cursor-pointer rounded border border-slate-300 bg-[#E5F3FC] text-sm font-extrabold text-[#142B50] hover:bg-sky-200"
            >
              ×
            </button>
            <button
              type="button"
              onClick={handleReciprocal}
              className="h-9 cursor-pointer rounded border border-slate-300 bg-white text-[11px] font-extrabold text-[#142B50] hover:bg-slate-50"
            >
              1/x
            </button>

            {["1", "2", "3"].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => inputDigit(d)}
                className="h-9 cursor-pointer rounded border border-slate-300 bg-white text-sm font-extrabold text-[#142B50] hover:bg-[#EDF7FD]"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleOperator("−")}
              className="h-9 cursor-pointer rounded border border-slate-300 bg-[#E5F3FC] text-sm font-extrabold text-[#142B50] hover:bg-sky-200"
            >
              −
            </button>
            <button
              type="button"
              onClick={handleEquals}
              className="row-span-2 cursor-pointer rounded bg-[#142B50] text-base font-black text-white shadow-xs hover:bg-[#164A83]"
            >
              =
            </button>

            <button
              type="button"
              onClick={() => inputDigit("0")}
              className="col-span-2 h-9 cursor-pointer rounded border border-slate-300 bg-white text-sm font-extrabold text-[#142B50] hover:bg-[#EDF7FD]"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => inputDigit(".")}
              className="h-9 cursor-pointer rounded border border-slate-300 bg-white text-sm font-extrabold text-[#142B50] hover:bg-[#EDF7FD]"
            >
              .
            </button>
            <button
              type="button"
              onClick={() => handleOperator("+")}
              className="h-9 cursor-pointer rounded border border-slate-300 bg-[#E5F3FC] text-sm font-extrabold text-[#142B50] hover:bg-sky-200"
            >
              +
            </button>
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[10px] font-bold text-slate-500">
            <span>MEM: {formatNum(memory)}</span>
            <span className="text-[#164A83]">CPA Tape Calc</span>
          </div>
        </div>

        {/* Right: Audit Tape Roll */}
        {showTape && (
          <div className="w-full border-t border-slate-300 bg-white p-2.5 sm:w-[165px] sm:border-t-0 sm:border-l">
            <p className="mb-1.5 border-b border-slate-100 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Audit Tape
            </p>
            <div className="h-[245px] overflow-y-auto pr-1 font-mono text-[11px] leading-relaxed text-slate-700">
              {tapeLines.length === 0 ? (
                <p className="pt-8 text-center text-[10px] font-sans text-slate-400">
                  Calculations log here...
                </p>
              ) : (
                tapeLines.map((line, i) => (
                  <div
                    key={i}
                    className={`text-right ${
                      line.startsWith("=")
                        ? "font-extrabold text-[#142B50]"
                        : "text-slate-600"
                    }`}
                  >
                    {line}
                  </div>
                ))
              )}
              <div ref={tapeEndRef} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 2. BUILT-IN EXCEL-LIKE FORMULA SPREADSHEET (Becker Split-Pane Replica)   */
/* ========================================================================= */
const COLS = ["A", "B", "C", "D", "E", "F", "G", "H"];
const ROW_COUNT = 22;

interface CellFormat {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  align?: "left" | "center" | "right";
  numFormat?: "general" | "currency" | "percent" | "comma";
}

interface SheetState {
  name: string;
  raw: Record<string, string>;
  formats: Record<string, CellFormat>;
}

function parseCellRef(ref: string): { col: number; row: number } | null {
  const m = ref.trim().toUpperCase().match(/^([A-H])(\d{1,2})$/);
  if (!m) return null;
  const col = COLS.indexOf(m[1]);
  const row = parseInt(m[2], 10);
  if (col < 0 || row < 1 || row > ROW_COUNT) return null;
  return { col, row };
}

function expandRange(startRef: string, endRef: string): string[] {
  const s = parseCellRef(startRef);
  const e = parseCellRef(endRef);
  if (!s || !e) return [];
  const rMin = Math.min(s.row, e.row);
  const rMax = Math.max(s.row, e.row);
  const cMin = Math.min(s.col, e.col);
  const cMax = Math.max(s.col, e.col);
  const refs: string[] = [];
  for (let r = rMin; r <= rMax; r++) {
    for (let c = cMin; c <= cMax; c++) {
      refs.push(`${COLS[c]}${r}`);
    }
  }
  return refs;
}

function evaluateSheetCell(
  cellId: string,
  rawMap: Record<string, string>,
  visited = new Set<string>()
): string {
  const val = rawMap[cellId];
  if (val === undefined || val === "") return "";
  if (!val.startsWith("=")) return val;
  if (visited.has(cellId)) return "#CYCLE!";

  const nextVisited = new Set(visited);
  nextVisited.add(cellId);

  let expr = val.slice(1).trim();

  const numericValueOf = (token: string): number => {
    const trimmed = token.trim();
    if (/^[A-Za-z]\d{1,2}$/.test(trimmed)) {
      const resolved = evaluateSheetCell(
        trimmed.toUpperCase(),
        rawMap,
        nextVisited
      );
      const n = parseFloat(String(resolved).replace(/[$,%]/g, "").replace(/,/g, ""));
      return Number.isNaN(n) ? 0 : n;
    }
    const direct = parseFloat(trimmed.replace(/[$,%]/g, "").replace(/,/g, ""));
    return Number.isNaN(direct) ? 0 : direct;
  };

  const collectArgs = (argStr: string): number[] => {
    const nums: number[] = [];
    for (const part of argStr.split(",")) {
      const p = part.trim();
      if (p.includes(":")) {
        const [a, b] = p.split(":");
        for (const r of expandRange(a, b)) {
          const ev = evaluateSheetCell(r, rawMap, nextVisited);
          if (ev !== "") {
            const n = parseFloat(String(ev).replace(/[$,]/g, ""));
            if (!Number.isNaN(n)) nums.push(n);
          }
        }
      } else if (p) {
        nums.push(numericValueOf(p));
      }
    }
    return nums;
  };

  try {
    // Support Excel functions: SUM, AVERAGE, AVG, MIN, MAX, COUNT, ROUND, PV, FV
    expr = expr.replace(
      /\b(SUM|AVERAGE|AVG|MIN|MAX|COUNT)\s*\(([^()]*)\)/gi,
      (_, fn: string, args: string) => {
        const vals = collectArgs(args);
        const f = fn.toUpperCase();
        if (vals.length === 0) return "0";
        if (f === "SUM") return String(vals.reduce((a, b) => a + b, 0));
        if (f === "AVERAGE" || f === "AVG")
          return String(vals.reduce((a, b) => a + b, 0) / vals.length);
        if (f === "MIN") return String(Math.min(...vals));
        if (f === "MAX") return String(Math.max(...vals));
        if (f === "COUNT") return String(vals.length);
        return "0";
      }
    );

    expr = expr.replace(
      /\bPV\s*\(([^()]*)\)/gi,
      (_, args: string) => {
        const parts = args.split(",").map(numericValueOf);
        const [rate = 0, nper = 0, pmt = 0, fv = 0] = parts;
        if (rate === 0) return String(-(pmt * nper + fv));
        const pv =
          (-pmt * (1 - Math.pow(1 + rate, -nper))) / rate -
          fv / Math.pow(1 + rate, nper);
        return String(pv);
      }
    );

    expr = expr.replace(
      /\bFV\s*\(([^()]*)\)/gi,
      (_, args: string) => {
        const parts = args.split(",").map(numericValueOf);
        const [rate = 0, nper = 0, pmt = 0, pv = 0] = parts;
        if (rate === 0) return String(-(pv + pmt * nper));
        const fv =
          -pv * Math.pow(1 + rate, nper) -
          pmt * ((Math.pow(1 + rate, nper) - 1) / rate);
        return String(fv);
      }
    );

    expr = expr.replace(
      /\bROUND\s*\(([^,()]+),([^()]+)\)/gi,
      (_, valArg: string, decArg: string) => {
        const v = numericValueOf(valArg);
        const d = Math.max(0, Math.min(8, Math.round(numericValueOf(decArg))));
        const factor = Math.pow(10, d);
        return String(Math.round(v * factor) / factor);
      }
    );

    // Replace individual cell refs (A1, B12...)
    expr = expr.replace(/\b([A-H]\d{1,2})\b/gi, (_, ref: string) =>
      String(numericValueOf(ref))
    );

    if (!/^[0-9+\-*/().\sE]+$/i.test(expr)) {
      return "#ERR!";
    }
    const result = Function(`"use strict"; return (${expr});`)();
    if (typeof result !== "number" || !Number.isFinite(result)) return "#ERR!";
    return String(Math.round(result * 1e8) / 1e8);
  } catch {
    return "#ERR!";
  }
}

function formatDisplayCell(val: string, fmt?: CellFormat): string {
  if (!val) return "";
  if (val.startsWith("#")) return val;
  const num = Number(val);
  if (Number.isNaN(num) || val.trim() === "") return val;
  if (fmt?.numFormat === "currency") {
    return num.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    });
  }
  if (fmt?.numFormat === "percent") {
    return `${(num * 100).toFixed(1)}%`;
  }
  if (fmt?.numFormat === "comma") {
    return num.toLocaleString("en-US", { maximumFractionDigits: 4 });
  }
  return val;
}

interface CpaSpreadsheetPaneProps {
  onClose: () => void;
}

export function CpaSpreadsheetPane({ onClose }: CpaSpreadsheetPaneProps) {
  const [sheets, setSheets] = useState<SheetState[]>([
    { name: "Sheet1", raw: {}, formats: {} },
  ]);
  const [activeSheetIdx, setActiveSheetIdx] = useState(0);
  const [activeCell, setActiveCell] = useState<string>("A1");
  const [editingCell, setEditingCell] = useState<string | null>(null);
  const [ribbonTab, setRibbonTab] = useState<"HOME" | "FORMULAS" | "DATA">(
    "HOME"
  );

  const sheet = sheets[activeSheetIdx] || sheets[0];

  const updateCellRaw = (cellId: string, value: string) => {
    setSheets((prev) =>
      prev.map((s, idx) =>
        idx === activeSheetIdx
          ? { ...s, raw: { ...s.raw, [cellId]: value } }
          : s
      )
    );
  };

  const toggleFormat = (patch: Partial<CellFormat>) => {
    setSheets((prev) =>
      prev.map((s, idx) => {
        if (idx !== activeSheetIdx) return s;
        const cur = s.formats[activeCell] || {};
        return {
          ...s,
          formats: {
            ...s.formats,
            [activeCell]: { ...cur, ...patch },
          },
        };
      })
    );
  };

  const resetActiveSheet = () => {
    setSheets((prev) =>
      prev.map((s, idx) =>
        idx === activeSheetIdx ? { ...s, raw: {}, formats: {} } : s
      )
    );
  };

  const addSheet = () => {
    const nextNum = sheets.length + 1;
    setSheets((prev) => [
      ...prev,
      { name: `Sheet${nextNum}`, raw: {}, formats: {} },
    ]);
    setActiveSheetIdx(sheets.length);
  };

  const activeFormat = sheet.formats[activeCell] || {};

  const evaluatedMap = useMemo(() => {
    const out: Record<string, string> = {};
    for (const k of Object.keys(sheet.raw)) {
      out[k] = evaluateSheetCell(k, sheet.raw);
    }
    return out;
  }, [sheet.raw]);

  const moveSelection = (colDelta: number, rowDelta: number) => {
    const cur = parseCellRef(activeCell);
    if (!cur) return;
    const nc = Math.max(0, Math.min(COLS.length - 1, cur.col + colDelta));
    const nr = Math.max(1, Math.min(ROW_COUNT, cur.row + rowDelta));
    setActiveCell(`${COLS[nc]}${nr}`);
  };

  return (
    <div className="flex h-full flex-col border-l border-slate-300 bg-white select-none">
      {/* Spreadsheet Header Bar */}
      <div className="flex shrink-0 items-center justify-between bg-[#142B50] px-3.5 py-2 text-white">
        <div className="flex items-center gap-2">
          <Table2 className="h-4 w-4 text-[#FF7014]" />
          <span className="text-xs font-extrabold tracking-wide">
            Spreadsheet
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetActiveSheet}
            title="Clear current sheet"
            className="inline-flex cursor-pointer items-center gap-1 rounded bg-white/10 px-2 py-1 text-[10px] font-bold text-sky-100 hover:bg-white/20"
          >
            <Eraser className="h-3 w-3" />
            <span>Clear</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded p-0.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close Spreadsheet"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Excel-Style Ribbon Tabs */}
      <div className="flex shrink-0 items-center gap-4 border-b border-slate-200 bg-slate-50 px-3 pt-1.5 text-[11px] font-bold text-slate-600">
        {(["HOME", "FORMULAS", "DATA"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setRibbonTab(tab)}
            className={`cursor-pointer border-b-2 pb-1.5 transition-colors ${
              ribbonTab === tab
                ? "border-[#164A83] text-[#142B50]"
                : "border-transparent hover:text-[#142B50]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Formatting / Formula Ribbon */}
      {ribbonTab === "HOME" && (
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700">
          <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium">
            Calibri 11
          </span>
          <div className="mx-1 h-4 w-px bg-slate-200" />
          <button
            type="button"
            onClick={() => toggleFormat({ bold: !activeFormat.bold })}
            className={`cursor-pointer rounded p-1 ${
              activeFormat.bold
                ? "bg-[#E5F3FC] text-[#142B50]"
                : "hover:bg-slate-100"
            }`}
            title="Bold"
          >
            <Bold className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleFormat({ italic: !activeFormat.italic })}
            className={`cursor-pointer rounded p-1 ${
              activeFormat.italic
                ? "bg-[#E5F3FC] text-[#142B50]"
                : "hover:bg-slate-100"
            }`}
            title="Italic"
          >
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleFormat({ underline: !activeFormat.underline })}
            className={`cursor-pointer rounded p-1 ${
              activeFormat.underline
                ? "bg-[#E5F3FC] text-[#142B50]"
                : "hover:bg-slate-100"
            }`}
            title="Underline"
          >
            <Underline className="h-3.5 w-3.5" />
          </button>
          <div className="mx-1 h-4 w-px bg-slate-200" />
          <button
            type="button"
            onClick={() => toggleFormat({ align: "left" })}
            className={`cursor-pointer rounded p-1 ${
              activeFormat.align === "left" ? "bg-[#E5F3FC]" : "hover:bg-slate-100"
            }`}
            title="Align Left"
          >
            <AlignLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleFormat({ align: "center" })}
            className={`cursor-pointer rounded p-1 ${
              activeFormat.align === "center"
                ? "bg-[#E5F3FC]"
                : "hover:bg-slate-100"
            }`}
            title="Align Center"
          >
            <AlignCenter className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleFormat({ align: "right" })}
            className={`cursor-pointer rounded p-1 ${
              activeFormat.align === "right" ? "bg-[#E5F3FC]" : "hover:bg-slate-100"
            }`}
            title="Align Right"
          >
            <AlignRight className="h-3.5 w-3.5" />
          </button>
          <div className="mx-1 h-4 w-px bg-slate-200" />
          <button
            type="button"
            onClick={() =>
              toggleFormat({
                numFormat:
                  activeFormat.numFormat === "currency" ? "general" : "currency",
              })
            }
            className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-bold ${
              activeFormat.numFormat === "currency"
                ? "bg-[#E5F3FC] text-[#142B50]"
                : "hover:bg-slate-100"
            }`}
            title="USD Currency Format"
          >
            $
          </button>
          <button
            type="button"
            onClick={() =>
              toggleFormat({
                numFormat:
                  activeFormat.numFormat === "percent" ? "general" : "percent",
              })
            }
            className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-bold ${
              activeFormat.numFormat === "percent"
                ? "bg-[#E5F3FC] text-[#142B50]"
                : "hover:bg-slate-100"
            }`}
            title="Percentage Format"
          >
            %
          </button>
          <button
            type="button"
            onClick={() =>
              toggleFormat({
                numFormat:
                  activeFormat.numFormat === "comma" ? "general" : "comma",
              })
            }
            className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-bold ${
              activeFormat.numFormat === "comma"
                ? "bg-[#E5F3FC] text-[#142B50]"
                : "hover:bg-slate-100"
            }`}
            title="Comma Style"
          >
            ,
          </button>
        </div>
      )}

      {ribbonTab === "FORMULAS" && (
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-[#142B50]">
          <span className="text-slate-400">Insert Formula:</span>
          {[
            { label: "=SUM()", template: "=SUM(A1:A5)" },
            { label: "=AVERAGE()", template: "=AVERAGE(A1:A5)" },
            { label: "=PV()", template: "=PV(0.06,5,-20000,0)" },
            { label: "=FV()", template: "=FV(0.06,5,-10000,0)" },
            { label: "=ROUND()", template: "=ROUND(A1,2)" },
          ].map((fn) => (
            <button
              key={fn.label}
              type="button"
              onClick={() => updateCellRaw(activeCell, fn.template)}
              className="cursor-pointer rounded border border-[#164A83]/20 bg-[#EDF7FD] px-2 py-0.5 hover:bg-[#E5F3FC]"
            >
              {fn.label}
            </button>
          ))}
        </div>
      )}

      {ribbonTab === "DATA" && (
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600">
          <span>
            Supports arithmetic (`=A1+B1`), ranges (`=SUM(A1:B4)`), `=PV()`, `=FV()`
          </span>
        </div>
      )}

      {/* Formula Bar */}
      <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-2.5 py-1.5">
        <div className="w-12 rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-center font-mono text-xs font-extrabold text-[#142B50]">
          {activeCell}
        </div>
        <span className="font-serif text-xs font-bold italic text-[#164A83]">
          fx
        </span>
        <input
          type="text"
          value={sheet.raw[activeCell] ?? ""}
          onChange={(e) => updateCellRaw(activeCell, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              moveSelection(0, 1);
            }
          }}
          placeholder="Type value or formula (e.g. =800000-400000-250000)"
          className="flex-1 rounded border border-slate-200 px-2.5 py-1 font-mono text-xs text-[#142B50] focus:border-[#164A83] focus:outline-none"
        />
      </div>

      {/* Scrollable Grid */}
      <div className="flex-1 overflow-auto bg-white">
        <table className="w-full border-collapse table-fixed font-mono text-xs">
          <thead className="sticky top-0 z-10 bg-slate-100">
            <tr>
              <th className="w-9 border border-slate-300 bg-slate-100 py-1 text-center text-[10px] font-bold text-slate-500" />
              {COLS.map((c) => {
                const isActiveCol = activeCell.startsWith(c);
                return (
                  <th
                    key={c}
                    className={`w-24 border border-slate-300 py-1 text-center text-[11px] font-bold ${
                      isActiveCol
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {c}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: ROW_COUNT }).map((_, rIdx) => {
              const r = rIdx + 1;
              return (
                <tr key={r}>
                  <td className="border border-slate-300 bg-slate-100 px-1 py-1 text-center text-[10px] font-bold text-slate-500">
                    {r}
                  </td>
                  {COLS.map((c) => {
                    const cellId = `${c}${r}`;
                    const isSelected = activeCell === cellId;
                    const isEditing = editingCell === cellId;
                    const fmt = sheet.formats[cellId] || {};
                    const rawVal = sheet.raw[cellId] ?? "";
                    const evalVal = evaluatedMap[cellId] ?? rawVal;
                    const displayStr = formatDisplayCell(evalVal, fmt);

                    const textAlign =
                      fmt.align ||
                      (!Number.isNaN(Number(evalVal)) && evalVal !== ""
                        ? "right"
                        : "left");

                    return (
                      <td
                        key={cellId}
                        onClick={() => {
                          setActiveCell(cellId);
                          if (editingCell && editingCell !== cellId) {
                            setEditingCell(null);
                          }
                        }}
                        onDoubleClick={() => {
                          setActiveCell(cellId);
                          setEditingCell(cellId);
                        }}
                        className={`relative h-7 border border-slate-200 p-0 ${
                          isSelected
                            ? "ring-2 ring-inset ring-emerald-700 bg-emerald-50/20"
                            : ""
                        }`}
                      >
                        {isEditing || isSelected ? (
                          <input
                            type="text"
                            value={isEditing ? rawVal : displayStr}
                            onFocus={() => setEditingCell(cellId)}
                            onChange={(e) => {
                              setEditingCell(cellId);
                              updateCellRaw(cellId, e.target.value);
                            }}
                            onBlur={() => setEditingCell(null)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                setEditingCell(null);
                                moveSelection(0, 1);
                              } else if (e.key === "Tab") {
                                e.preventDefault();
                                setEditingCell(null);
                                moveSelection(e.shiftKey ? -1 : 1, 0);
                              } else if (e.key === "ArrowDown") {
                                e.preventDefault();
                                setEditingCell(null);
                                moveSelection(0, 1);
                              } else if (e.key === "ArrowUp") {
                                e.preventDefault();
                                setEditingCell(null);
                                moveSelection(0, -1);
                              }
                            }}
                            style={{ textAlign }}
                            className={`h-full w-full bg-transparent px-1.5 text-xs text-[#142B50] focus:outline-none ${
                              fmt.bold ? "font-bold" : ""
                            } ${fmt.italic ? "italic" : ""} ${
                              fmt.underline ? "underline" : ""
                            }`}
                          />
                        ) : (
                          <div
                            style={{ textAlign }}
                            className={`h-full w-full truncate px-1.5 leading-7 text-[#142B50] ${
                              fmt.bold ? "font-bold" : ""
                            } ${fmt.italic ? "italic" : ""} ${
                              fmt.underline ? "underline" : ""
                            }`}
                          >
                            {displayStr}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Excel Sheet Tabs & Status Footer */}
      <div className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px]">
        <div className="flex items-center gap-1">
          {sheets.map((s, idx) => (
            <button
              key={s.name}
              type="button"
              onClick={() => setActiveSheetIdx(idx)}
              className={`cursor-pointer rounded-t border px-2.5 py-0.5 font-bold ${
                idx === activeSheetIdx
                  ? "border-slate-300 border-b-white bg-white text-emerald-700"
                  : "border-transparent text-slate-600 hover:bg-slate-200"
              }`}
            >
              {s.name}
            </button>
          ))}
          <button
            type="button"
            onClick={addSheet}
            className="cursor-pointer rounded p-1 text-slate-500 hover:bg-slate-200"
            title="Add new sheet"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
        <span className="text-[10px] font-semibold text-slate-500">
          Excel-Compatible Formulas
        </span>
      </div>

      <div className="flex shrink-0 items-center justify-between bg-[#166534] px-3 py-0.5 text-[10px] font-semibold text-white">
        <span>Ready</span>
        <span>100%</span>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* TOP BAR QUICK BUTTONS HELPER                                              */
/* ========================================================================= */
export function CpaToolbarButtons({
  showCalc,
  onToggleCalc,
  showSheet,
  onToggleSheet,
}: {
  showCalc: boolean;
  onToggleCalc: () => void;
  showSheet: boolean;
  onToggleSheet: () => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
      <button
        type="button"
        onClick={onToggleCalc}
        title="Accounting Tape Calculator"
        aria-label="Toggle Accounting Tape Calculator"
        className={`flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-xs font-bold transition-colors ${
          showCalc
            ? "border border-amber-300 bg-[#FEF3C7] text-[#B45309]"
            : "text-[#0F294A] hover:bg-slate-100"
        }`}
      >
        <CalcIcon className="h-4 w-4" />
        <span className="hidden xl:inline">Calculator</span>
      </button>

      <button
        type="button"
        onClick={onToggleSheet}
        title="Excel Formula Spreadsheet"
        aria-label="Toggle Excel Spreadsheet"
        className={`flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-xs font-bold transition-colors ${
          showSheet
            ? "border border-amber-300 bg-[#FEF3C7] text-[#B45309]"
            : "text-[#0F294A] hover:bg-slate-100"
        }`}
      >
        <Table2 className="h-4 w-4" />
        <span className="hidden xl:inline">Spreadsheet</span>
      </button>
    </div>
  );
}

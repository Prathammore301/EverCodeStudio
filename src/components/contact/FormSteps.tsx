"use client";

import { useState, useRef, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Check, ChevronRight, ChevronLeft, Upload, X,
  Calendar, DollarSign, Zap, MessageCircle, Loader2, AlertCircle,
} from "lucide-react";
import {
  INQUIRY_TYPES, SERVICE_CHIPS, PRIORITY_OPTIONS, TIMELINE_OPTIONS,
  BUDGET_MARKS, COMM_OPTIONS,
} from "@/data/contact";
import { POLISH } from "@/constants/polish";

/* ─── Brand tokens ─────────────────────────── */
const GRAD = "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)";

/* ─── Input with animated gradient focus border ─── */
function GradInput({
  id,
  label,
  type = "text",
  placeholder,
  required,
  value,
  onChange,
  error,
  autoComplete,
}: {
  id?: string;
  label: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
}) {
  const [focused, setFocused] = useState(false);
  const uid = useId();
  const fieldId = id ?? uid;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-[11px] font-semibold uppercase tracking-[0.1em] flex items-center gap-1"
        style={{ color: error ? "#EC4899" : "rgba(13,14,21,0.52)" }}
      >
        {label}
        {required && <span style={{ color: "#EC4899" }}>*</span>}
      </label>
      {/* Gradient border wrapper */}
      <div
        className="rounded-[13px] transition-all duration-200"
        style={{
          padding: focused ? "1.5px" : "1.5px",
          background: focused
            ? GRAD
            : error
            ? "rgba(236,72,153,0.5)"
            : "rgba(0,0,0,0.12)",
          boxShadow: focused ? "0 0 0 3px rgba(124,58,237,0.12)" : "none",
        }}
      >
        <input
          id={fieldId}
          type={type}
          value={value}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-err` : undefined}
          className="w-full rounded-[11px] px-4 py-3.5 text-sm text-[#0D0E15] placeholder:text-[#0D0E15]/32 focus:outline-none"
          style={{
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            lineHeight: "1.5",
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      {error && (
        <p id={`${fieldId}-err`} className="flex items-center gap-1 text-[11px]" style={{ color: "#EC4899" }}>
          <AlertCircle size={11} />
          {error}
        </p>
      )}
    </div>
  );
}

function GradTextarea({
  id,
  label,
  placeholder,
  required,
  value,
  onChange,
  error,
}: {
  id?: string;
  label: string;
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  const [focused, setFocused] = useState(false);
  const uid = useId();
  const fieldId = id ?? uid;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-[11px] font-semibold uppercase tracking-[0.1em] flex items-center gap-1"
        style={{ color: error ? "#EC4899" : "rgba(13,14,21,0.52)" }}
      >
        {label}
        {required && <span style={{ color: "#EC4899" }}>*</span>}
      </label>
      <div
        className="rounded-[13px] transition-all duration-200"
        style={{
          padding: "1.5px",
          background: focused ? GRAD : error ? "rgba(236,72,153,0.5)" : "rgba(0,0,0,0.12)",
          boxShadow: focused ? "0 0 0 3px rgba(124,58,237,0.12)" : "none",
        }}
      >
        <textarea
          id={fieldId}
          value={value}
          placeholder={placeholder}
          required={required}
          rows={4}
          aria-invalid={!!error}
          className="w-full rounded-[11px] px-4 py-3.5 text-sm text-[#0D0E15] placeholder:text-[#0D0E15]/32 focus:outline-none resize-none"
          style={{
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            lineHeight: "1.65",
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <div className="flex justify-between items-center">
        {error && (
          <p className="flex items-center gap-1 text-[11px]" style={{ color: "#EC4899" }}>
            <AlertCircle size={11} /> {error}
          </p>
        )}
        <p className="text-[11px] ml-auto" style={{ color: "rgba(13,14,21,0.3)" }}>
          {value.length} / 600
        </p>
      </div>
    </div>
  );
}

/* ─── Budget slider ─────────────────────────── */
function BudgetSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const current = BUDGET_MARKS.reduce((p, c) =>
    Math.abs(c.value - value) < Math.abs(p.value - value) ? c : p
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-semibold uppercase tracking-[0.1em] flex items-center gap-1.5" style={{ color: "rgba(13,14,21,0.52)" }}>
          <DollarSign size={11} /> Project Budget
        </label>
        <motion.span
          key={current.label}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-bold px-3 py-1 rounded-full"
          style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.1))", border: "1px solid rgba(124,58,237,0.22)", color: "#7C3AED" }}
        >
          {current.label}
        </motion.span>
      </div>

      <div className="relative" style={{ paddingBottom: 20, paddingTop: 6 }}>
        {/* Track */}
        <div className="relative h-1.5 rounded-full" style={{ background: "rgba(0,0,0,0.08)" }}>
          <motion.div
            className="absolute left-0 top-0 h-full rounded-full"
            animate={{ width: `${value}%` }}
            transition={{ duration: 0.15 }}
            style={{ background: GRAD }}
          />
        </div>

        {/* Invisible range input */}
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-x-0 opacity-0 cursor-pointer h-6 -top-2"
          aria-label="Project budget"
          style={{ zIndex: 10 }}
        />

        {/* Custom thumb */}
        <motion.div
          className="absolute top-0 -translate-y-1/4 -translate-x-1/2 w-5 h-5 rounded-full pointer-events-none"
          animate={{ left: `${value}%` }}
          transition={{ duration: 0.15 }}
          style={{
            background: "#ffffff",
            border: "2.5px solid #7C3AED",
            boxShadow: "0 2px 10px rgba(124,58,237,0.35)",
            zIndex: 5,
          }}
        />

        {/* Marks */}
        <div className="flex justify-between" style={{ marginTop: 4 }}>
          {BUDGET_MARKS.map((m) => (
            <span key={m.value} className="text-[10px]" style={{ color: "rgba(13,14,21,0.32)" }}>
              {m.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Timeline chips ────────────────────────── */
function TimelineChips({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <div className="flex flex-col gap-2.5">
      <label className="text-[11px] font-semibold uppercase tracking-[0.1em] flex items-center gap-1.5" style={{ color: "rgba(13,14,21,0.52)" }}>
        <Calendar size={11} /> Ideal Timeline
      </label>
      <div className="grid grid-cols-5 gap-1.5">
        {TIMELINE_OPTIONS.map((opt) => {
          const active = selected === opt.id;
          return (
            <motion.button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="flex flex-col items-center gap-0.5 py-3 px-1 rounded-xl text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 transition-all duration-200"
              aria-pressed={active}
              style={{
                background: active ? "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.12))" : "rgba(0,0,0,0.025)",
                border: active ? "1.5px solid rgba(124,58,237,0.38)" : "1.5px solid rgba(0,0,0,0.07)",
                boxShadow: active ? "0 2px 12px rgba(124,58,237,0.14)" : "none",
              }}
            >
              <span className="text-[11px] font-semibold leading-tight" style={{ color: active ? "#7C3AED" : "rgba(13,14,21,0.65)" }}>
                {opt.label}
              </span>
              <span className="text-[9px] leading-tight" style={{ color: active ? "rgba(124,58,237,0.65)" : "rgba(13,14,21,0.32)" }}>
                {opt.sub}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Priority selector ─────────────────────── */
function PrioritySelector({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <div className="flex flex-col gap-2.5">
      <label className="text-[11px] font-semibold uppercase tracking-[0.1em] flex items-center gap-1.5" style={{ color: "rgba(13,14,21,0.52)" }}>
        <Zap size={11} /> Project Priority
      </label>
      <div className="grid grid-cols-2 gap-2">
        {PRIORITY_OPTIONS.map((opt) => {
          const active = selected === opt.id;
          return (
            <motion.button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              aria-pressed={active}
              className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 transition-all duration-200"
              style={{
                background: active ? "linear-gradient(135deg, rgba(0,212,255,0.09), rgba(124,58,237,0.09))" : "rgba(0,0,0,0.025)",
                border: active ? "1.5px solid rgba(124,58,237,0.35)" : "1.5px solid rgba(0,0,0,0.07)",
                boxShadow: active ? "0 2px 10px rgba(124,58,237,0.12)" : "none",
              }}
            >
              <span style={{ fontSize: 16 }}>{opt.icon}</span>
              <div>
                <p className="text-xs font-semibold leading-tight" style={{ color: active ? "#7C3AED" : "#0D0E15" }}>
                  {opt.label}
                </p>
                <p className="text-[10px] leading-tight" style={{ color: "rgba(13,14,21,0.42)" }}>
                  {opt.sub}
                </p>
              </div>
              {active && (
                <div className="ml-auto w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: GRAD }}>
                  <Check size={9} color="white" strokeWidth={3} />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Communication preference ──────────────── */
function CommSelector({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <div className="flex flex-col gap-2.5">
      <label className="text-[11px] font-semibold uppercase tracking-[0.1em] flex items-center gap-1.5" style={{ color: "rgba(13,14,21,0.52)" }}>
        <MessageCircle size={11} /> Preferred Communication
      </label>
      <div className="grid grid-cols-4 gap-1.5">
        {COMM_OPTIONS.map((opt) => {
          const active = selected === opt.id;
          return (
            <motion.button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              aria-pressed={active}
              className="flex flex-col items-center gap-1.5 py-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 transition-all duration-200"
              style={{
                background: active ? "linear-gradient(135deg, rgba(0,212,255,0.09), rgba(124,58,237,0.09))" : "rgba(0,0,0,0.025)",
                border: active ? "1.5px solid rgba(124,58,237,0.38)" : "1.5px solid rgba(0,0,0,0.07)",
              }}
            >
              <span style={{ fontSize: 18 }}>{opt.icon}</span>
              <span className="text-[10px] font-medium leading-tight" style={{ color: active ? "#7C3AED" : "rgba(13,14,21,0.6)" }}>
                {opt.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── File upload ─────────────────────────────── */
function FileUpload({ files, onAdd, onRemove }: { files: File[]; onAdd: (f: FileList) => void; onRemove: (i: number) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <div className="flex flex-col gap-2.5">
      <label className="text-[11px] font-semibold uppercase tracking-[0.1em] flex items-center gap-1.5" style={{ color: "rgba(13,14,21,0.52)" }}>
        <Upload size={11} /> Project Brief / References
        <span className="font-normal normal-case tracking-normal opacity-60">(optional)</span>
      </label>

      <motion.div
        onHoverStart={() => {}}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); if (e.dataTransfer.files) onAdd(e.dataTransfer.files); }}
        animate={{ borderColor: dragging ? "rgba(124,58,237,0.6)" : "rgba(0,0,0,0.1)" }}
        className="relative rounded-2xl flex flex-col items-center justify-center gap-3 py-7 px-6 cursor-pointer transition-all duration-250"
        style={{
          border: `2px dashed ${dragging ? "rgba(124,58,237,0.6)" : "rgba(0,0,0,0.1)"}`,
          background: dragging ? "rgba(124,58,237,0.04)" : "rgba(0,0,0,0.01)",
        }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200"
          style={{
            background: "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.08))",
            border: "1px solid rgba(124,58,237,0.2)",
            transform: dragging ? "scale(1.1)" : "scale(1)",
          }}
        >
          <Upload size={17} style={{ color: "#7C3AED" }} />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-[#0D0E15]/65">
            Drop files or{" "}
            <span
              className="font-semibold"
              style={{ background: "linear-gradient(90deg, #2563EB, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              browse
            </span>
          </p>
          <p className="text-[11px] text-[#0D0E15]/35 mt-0.5">PDF, DOCX, PNG, JPG, ZIP — max 20 MB</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip"
          onChange={(e) => e.target.files && onAdd(e.target.files)}
          aria-label="Upload project files"
        />
      </motion.div>

      {files.length > 0 && (
        <div className="flex flex-col gap-1.5">
          {files.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              className="flex items-center justify-between px-3 py-2.5 rounded-xl"
              style={{ background: "rgba(124,58,237,0.05)", border: "1px solid rgba(124,58,237,0.12)" }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(124,58,237,0.12)" }}>
                  <Upload size={10} style={{ color: "#7C3AED" }} />
                </div>
                <span className="text-xs text-[#0D0E15]/65 truncate">{f.name}</span>
                <span className="text-[10px] text-[#0D0E15]/30 flex-shrink-0">{(f.size / 1024).toFixed(0)} KB</span>
              </div>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onRemove(i); }}
                className="ml-2 p-1 rounded-lg hover:bg-red-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                aria-label={`Remove ${f.name}`}
              >
                <X size={12} style={{ color: "rgba(13,14,21,0.38)" }} />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Step progress indicator ───────────────── */
function StepProgress({ step, total }: { step: number; total: number }) {
  const labels = ["Services", "Project", "Details"];
  const pct = ((step) / (total - 1)) * 100;

  return (
    <div className="flex flex-col gap-3">
      {/* Label row */}
      <div className="grid grid-cols-3 gap-0">
        {labels.map((label, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <motion.div
                animate={{
                  background: done ? GRAD : active ? "rgba(124,58,237,0.12)" : "rgba(0,0,0,0.06)",
                  border: active ? "1.5px solid rgba(124,58,237,0.4)" : done ? "none" : "1.5px solid rgba(0,0,0,0.1)",
                  scale: active ? 1.1 : 1,
                }}
                transition={{ duration: 0.35 }}
                className="w-7 h-7 rounded-full flex items-center justify-center"
              >
                {done ? (
                  <Check size={13} color="white" strokeWidth={2.5} />
                ) : (
                  <span className="text-xs font-bold" style={{ color: active ? "#7C3AED" : "rgba(13,14,21,0.3)" }}>
                    {i + 1}
                  </span>
                )}
              </motion.div>
              <span
                className="text-[10px] font-semibold text-center leading-tight"
                style={{ color: active ? "#7C3AED" : done ? "rgba(13,14,21,0.5)" : "rgba(13,14,21,0.28)" }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="relative h-1 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.07)" }}>
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ background: GRAD }}
        />
      </div>
    </div>
  );
}

/* ─── STEP 1 ─ Services + Priority ─────────── */
function Step1({
  inquiryType, setInquiryType, services, onToggle, priority, setPriority,
}: {
  inquiryType: string; setInquiryType: (v: string) => void;
  services: Set<string>; onToggle: (id: string) => void;
  priority: string; setPriority: (v: string) => void;
}) {
  const needsServices = ["new-project", "partnership"].includes(inquiryType);
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-5"
    >
      <div>
        <h3 className="text-[1.1rem] font-bold text-[#0D0E15] mb-1">What can we help you with?</h3>
        <p className="text-sm text-[#0D0E15]/48">Select the option that best describes your need.</p>
      </div>

      {/* Inquiry type grid */}
      <div className="grid grid-cols-2 gap-2">
        {INQUIRY_TYPES.map((opt) => {
          const active = inquiryType === opt.id;
          return (
            <motion.button
              key={opt.id}
              type="button"
              onClick={() => setInquiryType(opt.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              aria-pressed={active}
              className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 transition-all duration-200"
              style={{
                background: active ? "linear-gradient(135deg, rgba(0,212,255,0.09), rgba(124,58,237,0.09))" : "rgba(0,0,0,0.025)",
                border: active ? "1.5px solid rgba(124,58,237,0.38)" : "1.5px solid rgba(0,0,0,0.07)",
                boxShadow: active ? "0 2px 12px rgba(124,58,237,0.14)" : "none",
              }}
            >
              <span style={{ fontSize: 16, lineHeight: 1 }}>{opt.emoji}</span>
              <div className="min-w-0">
                <p className="text-xs font-semibold leading-tight truncate" style={{ color: active ? "#7C3AED" : "#0D0E15" }}>
                  {opt.label}
                </p>
                <p className="text-[10px] leading-tight" style={{ color: "rgba(13,14,21,0.42)" }}>{opt.desc}</p>
              </div>
              {active && (
                <div className="ml-auto w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: GRAD }}>
                  <Check size={9} color="white" strokeWidth={3} />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Only show service chips + priority for relevant inquiry types */}
      {needsServices && inquiryType && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4 pt-1"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] mb-2.5" style={{ color: "rgba(13,14,21,0.52)" }}>
              Which services are you interested in?
            </p>
            <div className="flex flex-wrap gap-2">
              {SERVICE_CHIPS.map((chip) => {
                const active = services.has(chip.id);
                return (
                  <motion.button
                    key={chip.id}
                    type="button"
                    onClick={() => onToggle(chip.id)}
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    aria-pressed={active}
                    className="relative px-3 py-1.5 rounded-full text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 overflow-hidden transition-all duration-200"
                    style={{
                      background: active ? `linear-gradient(135deg, ${chip.accent}, ${chip.accent2})` : "rgba(255,255,255,0.9)",
                      color: active ? "#ffffff" : "rgba(13,14,21,0.6)",
                      border: active ? "1.5px solid transparent" : "1.5px solid rgba(0,0,0,0.08)",
                      boxShadow: active ? `0 4px 14px ${chip.accent}35` : "0 1px 3px rgba(0,0,0,0.04)",
                    }}
                  >
                    <span className="relative z-10 flex items-center gap-1">
                      {active && <Check size={10} strokeWidth={2.8} />}
                      {chip.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
          <PrioritySelector selected={priority} onSelect={setPriority} />
        </motion.div>
      )}
    </motion.div>
  );
}

/* ─── STEP 2 ─ Project scope ────────────────── */
function Step2({
  projectName, setProjectName, description, setDescription,
  budget, setBudget, timeline, setTimeline, errors,
}: {
  projectName: string; setProjectName: (v: string) => void;
  description: string; setDescription: (v: string) => void;
  budget: number; setBudget: (v: number) => void;
  timeline: string; setTimeline: (v: string) => void;
  errors: Record<string, string>;
}) {
  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-5"
    >
      <div>
        <h3 className="text-[1.1rem] font-bold text-[#0D0E15] mb-1">Tell us about your project</h3>
        <p className="text-sm text-[#0D0E15]/48">The more detail you share, the better we can prepare.</p>
      </div>
      <GradInput
        label="Project Name" placeholder="e.g. Construction ERP, EverPOS rollout, company website"
        required value={projectName} onChange={setProjectName} error={errors.projectName}
      />
      <GradTextarea
        label="Project Description" placeholder="Describe your goals, target audience, key features, and any specific requirements or challenges…"
        required value={description} onChange={setDescription} error={errors.description}
      />
      <BudgetSlider value={budget} onChange={setBudget} />
      <TimelineChips selected={timeline} onSelect={setTimeline} />
    </motion.div>
  );
}

/* ─── STEP 3 ─ Contact + preferences ────────── */
function Step3({
  name, setName, email, setEmail, phone, setPhone, company, setCompany,
  commPref, setCommPref, files, setFiles, errors,
}: {
  name: string; setName: (v: string) => void;
  email: string; setEmail: (v: string) => void;
  phone: string; setPhone: (v: string) => void;
  company: string; setCompany: (v: string) => void;
  commPref: string; setCommPref: (v: string) => void;
  files: File[]; setFiles: (f: File[]) => void;
  errors: Record<string, string>;
}) {
  function addFiles(list: FileList) {
    setFiles([...files, ...Array.from(list)]);
  }

  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-5"
    >
      <div>
        <h3 className="text-[1.1rem] font-bold text-[#0D0E15] mb-1">Your details</h3>
        <p className="text-sm text-[#0D0E15]/48">We'll use this to schedule your discovery call.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <GradInput label="Full Name" placeholder="Your full name" required value={name} onChange={setName} error={errors.name} autoComplete="name" />
        <GradInput label="Company" placeholder="Your company name" value={company} onChange={setCompany} autoComplete="organization" />
      </div>
      <GradInput label="Email Address" type="email" placeholder="you@company.com" required value={email} onChange={setEmail} error={errors.email} autoComplete="email" />
      <GradInput label="Phone / WhatsApp" type="tel" placeholder="+91 90169 56789" value={phone} onChange={setPhone} autoComplete="tel" />
      <CommSelector selected={commPref} onSelect={setCommPref} />
      <FileUpload files={files} onAdd={addFiles} onRemove={(i) => setFiles(files.filter((_, idx) => idx !== i))} />

      <p className="text-[11px] text-[#0D0E15]/35 leading-relaxed">
        By submitting you agree to our{" "}
        <span className="underline cursor-pointer" style={{ background: "linear-gradient(90deg,#7C3AED,#EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Privacy Policy
        </span>
        . We never share your data with third parties.
      </p>
    </motion.div>
  );
}

/* ─── Loading screen ────────────────────────── */
function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-16 gap-5"
    >
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          className="w-14 h-14 rounded-full"
          style={{ border: "2px solid rgba(124,58,237,0.12)" }}
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          className="absolute inset-1 rounded-full"
          style={{ border: `2px solid transparent`, borderTopColor: "#7C3AED", borderRightColor: "#00D4FF" }}
        />
        <Loader2
          size={18}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ color: "#EC4899" }}
        />
      </div>
      <div className="text-center">
        <p className="font-semibold text-[#0D0E15] mb-1">Sending your brief…</p>
        <p className="text-sm text-[#0D0E15]/45">Just a moment</p>
      </div>
    </motion.div>
  );
}

/* ─── Success screen ────────────────────────── */
function SuccessScreen({ name }: { name: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center py-14 gap-6 text-center"
    >
      {/* Animated check */}
      <div className="relative">
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute -inset-6 rounded-full"
          style={{ border: "1px solid rgba(0,212,255,0.35)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.6, 1], opacity: [0.25, 0.06, 0.25] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          className="absolute -inset-10 rounded-full"
          style={{ border: "1px solid rgba(124,58,237,0.2)" }}
        />
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-16 h-16 rounded-full flex items-center justify-center"
          style={{
            background: GRAD,
            boxShadow: "0 0 32px rgba(124,58,237,0.35), 0 8px 24px rgba(0,212,255,0.25)",
          }}
        >
          <Check size={28} color="white" strokeWidth={2.5} />
        </motion.div>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-[#0D0E15] mb-2">
          {name ? `You're all set, ${name.split(" ")[0]}!` : "Brief received!"}
        </h3>
        <p className="text-sm text-[#0D0E15]/55 max-w-xs leading-relaxed">
          Your project brief has been sent to our team. We&apos;ll review it and respond within{" "}
          <strong className="text-[#0D0E15]/75">one business day</strong> with next steps.
        </p>
      </div>

      <div
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm"
        style={{ background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.22)", color: "#2563EB" }}
      >
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#00D4FF" }} />
        Questions? Email hello@evercodestudio.com
      </div>
    </motion.div>
  );
}

/* ─── Error state ────────────────────────────── */
function ErrorScreen({ onRetry }: { onRetry: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-12 gap-5 text-center"
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{ background: "rgba(236,72,153,0.1)", border: "1px solid rgba(236,72,153,0.25)" }}
      >
        <AlertCircle size={26} style={{ color: "#EC4899" }} />
      </div>
      <div>
        <h3 className="text-lg font-bold text-[#0D0E15] mb-1">Something went wrong</h3>
        <p className="text-sm text-[#0D0E15]/50 max-w-xs leading-relaxed">
          We couldn't send your brief. Please try again or email us directly at{" "}
          <a href="mailto:hello@evercodestudio.com" className="underline" style={{ color: "#7C3AED" }}>
            hello@evercodestudio.com
          </a>
        </p>
      </div>
      <motion.button
        onClick={onRetry}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white focus:outline-none"
        style={{ background: GRAD, boxShadow: "0 4px 16px rgba(124,58,237,0.3)" }}
      >
        Try Again
      </motion.button>
    </motion.div>
  );
}

/* ─── Validate helpers ─────────────────────── */
function validateStep2(projectName: string, description: string) {
  const err: Record<string, string> = {};
  if (!projectName.trim()) err.projectName = "Project name is required";
  if (!description.trim()) err.description = "Please describe your project";
  else if (description.trim().length < 20) err.description = "Please add a bit more detail (20+ characters)";
  return err;
}

function validateStep3(name: string, email: string) {
  const err: Record<string, string> = {};
  if (!name.trim()) err.name = "Your name is required";
  if (!email.trim()) err.email = "Email address is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.email = "Please enter a valid email";
  return err;
}

/* ─── MAIN FORM ─────────────────────────────── */
export function MultiStepForm() {
  const TOTAL = 3;
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Step 1
  const [inquiryType, setInquiryType] = useState("");
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());
  const [priority, setPriority] = useState("planning");

  // Step 2
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState(25);
  const [timeline, setTimeline] = useState("month");

  // Step 3
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [commPref, setCommPref] = useState("email");
  const [files, setFiles] = useState<File[]>([]);

  function toggleService(id: string) {
    setSelectedServices((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function canProceed() {
    if (step === 0) return inquiryType !== "";
    if (step === 1) return projectName.trim().length > 0 && description.trim().length >= 20;
    if (step === 2) return name.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    return true;
  }

  function handleNext() {
    if (step === 1) {
      const err = validateStep2(projectName, description);
      if (Object.keys(err).length) { setErrors(err); return; }
    }
    if (step === 2) {
      const err = validateStep3(name, email);
      if (Object.keys(err).length) { setErrors(err); return; }
    }
    setErrors({});
    setStep((s) => Math.min(s + 1, TOTAL - 1));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validateStep3(name, email);
    if (Object.keys(err).length) { setErrors(err); return; }

    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          services: Array.from(selectedServices),
          priority,
          projectName,
          description,
          budget,
          timeline,
          name,
          email,
          phone,
          company,
          commPref,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Submission failed");
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  // Special screens
  if (status === "loading") return <LoadingScreen />;
  if (status === "success") return <SuccessScreen name={name} />;
  if (status === "error") return <ErrorScreen onRetry={() => setStatus("idle")} />;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <StepProgress step={step} total={TOTAL} />

      <AnimatePresence mode="wait">
        {step === 0 && (
          <Step1
            key="s1"
            inquiryType={inquiryType}
            setInquiryType={setInquiryType}
            services={selectedServices}
            onToggle={toggleService}
            priority={priority}
            setPriority={setPriority}
          />
        )}
        {step === 1 && (
          <Step2
            key="s2"
            projectName={projectName} setProjectName={setProjectName}
            description={description} setDescription={setDescription}
            budget={budget} setBudget={setBudget}
            timeline={timeline} setTimeline={setTimeline}
            errors={errors}
          />
        )}
        {step === 2 && (
          <Step3
            key="s3"
            name={name} setName={setName}
            email={email} setEmail={setEmail}
            phone={phone} setPhone={setPhone}
            company={company} setCompany={setCompany}
            commPref={commPref} setCommPref={setCommPref}
            files={files} setFiles={setFiles}
            errors={errors}
          />
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3 pt-1">
        {step > 0 ? (
          <motion.button
            type="button"
            onClick={() => { setErrors({}); setStep((s) => s - 1); }}
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.96 }}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-[#0D0E15]/55 hover:text-[#0D0E15] hover:bg-black/5 transition-all duration-200 ${POLISH.focusRing}`}
            style={{ border: "1px solid rgba(0,0,0,0.08)" }}
          >
            <ChevronLeft size={15} /> Back
          </motion.button>
        ) : (
          <div />
        )}

        {step < TOTAL - 1 ? (
          <motion.button
            type="button"
            onClick={handleNext}
            disabled={!canProceed()}
            whileHover={canProceed() ? { scale: 1.03 } : {}}
            whileTap={canProceed() ? { scale: 0.97 } : {}}
            className={`relative flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold text-white overflow-hidden transition-all duration-300 ${POLISH.focusRing}`}
            style={{
              background: canProceed() ? GRAD : "rgba(0,0,0,0.08)",
              color: canProceed() ? "#fff" : "rgba(13,14,21,0.3)",
              boxShadow: canProceed() ? "0 6px 22px rgba(124,58,237,0.38), 0 1px 0 rgba(255,255,255,0.15) inset" : "none",
              cursor: canProceed() ? "pointer" : "not-allowed",
              minWidth: 130,
            }}
          >
            {/* Shimmer */}
            {canProceed() && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ x: "-100%", opacity: 0 }}
                whileHover={{ x: "100%", opacity: 1 }}
                transition={{ duration: 0.4 }}
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)", width: "55%" }}
              />
            )}
            <span className="relative z-10">Continue</span>
            <ChevronRight size={15} className="relative z-10" />
          </motion.button>
        ) : (
          <motion.button
            type="submit"
            disabled={!canProceed()}
            whileHover={canProceed() ? { scale: 1.03 } : {}}
            whileTap={canProceed() ? { scale: 0.97 } : {}}
            className={`relative flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold text-white overflow-hidden transition-all duration-300 ${POLISH.focusRing}`}
            style={{
              background: canProceed() ? GRAD : "rgba(0,0,0,0.08)",
              color: canProceed() ? "#fff" : "rgba(13,14,21,0.3)",
              boxShadow: canProceed() ? "0 6px 22px rgba(124,58,237,0.38), 0 1px 0 rgba(255,255,255,0.15) inset" : "none",
              cursor: canProceed() ? "pointer" : "not-allowed",
              minWidth: 160,
            }}
          >
            {canProceed() && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ x: "-100%", opacity: 0 }}
                whileHover={{ x: "100%", opacity: 1 }}
                transition={{ duration: 0.4 }}
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)", width: "55%" }}
              />
            )}
            <span className="relative z-10">Start Your Project</span>
            <ChevronRight size={15} className="relative z-10" />
          </motion.button>
        )}
      </div>
    </form>
  );
}

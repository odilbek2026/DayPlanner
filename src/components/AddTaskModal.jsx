import { useState, useEffect } from "react";

const EMPTY = { title: "", desc: "", start: "", end: "", priority: "medium", cat: "work" };

export default function AddTaskModal({ isOpen, onClose, onSave, editTask }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (editTask) {
      setForm({ title: editTask.title||"", desc: editTask.desc||"", start: editTask.start||"",
                end: editTask.end||"", priority: editTask.priority||"medium", cat: editTask.cat||"work" });
    } else {
      setForm(EMPTY);
    }
    setError(false);
  }, [editTask, isOpen]);

  if (!isOpen) return null;

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSave = () => {
    if (!form.title.trim()) { setError(true); return; }
    onSave(form);
    onClose();
  };

  return (
    /* Overlay */
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Sheet on mobile, modal on desktop */}
      <div className="
        w-full sm:max-w-md
        bg-white
        rounded-t-3xl sm:rounded-2xl
        border-t border-slate-100 sm:border
        p-5 sm:p-6
        pb-8 sm:pb-6
        max-h-[92vh] overflow-y-auto
      ">
        {/* Handle bar — mobile only */}
        <div className="sm:hidden w-10 h-1 bg-slate-200 rounded-full mx-auto mb-5" />

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-slate-800">
            {editTask ? "Tahrirlash" : "Yangi vazifa"}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 active:bg-slate-200 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Title */}
        <div className="mb-4">
          <label className="text-xs text-slate-500 font-medium block mb-1.5">Vazifa nomi *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => { set("title", e.target.value); setError(false); }}
            placeholder="Masalan: Hisobot yozish..."
            className={`w-full px-3.5 py-3 rounded-xl border text-sm outline-none transition-colors ${
              error ? "border-rose-300 bg-rose-50" : "border-slate-200 focus:border-violet-400 bg-slate-50 focus:bg-white"
            }`}
            autoFocus
          />
          {error && <p className="text-xs text-rose-500 mt-1">Vazifa nomini kiriting</p>}
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="text-xs text-slate-500 font-medium block mb-1.5">Tavsif</label>
          <textarea
            value={form.desc}
            onChange={(e) => set("desc", e.target.value)}
            placeholder="Qo'shimcha ma'lumot..."
            rows={2}
            className="w-full px-3.5 py-3 rounded-xl border border-slate-200 focus:border-violet-400 bg-slate-50 focus:bg-white text-sm outline-none resize-none transition-colors"
          />
        </div>

        {/* Time */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="text-xs text-slate-500 font-medium block mb-1.5">Boshlanish</label>
            <input type="time" value={form.start} onChange={(e) => set("start", e.target.value)}
              className="w-full px-3 py-3 rounded-xl border border-slate-200 focus:border-violet-400 bg-slate-50 focus:bg-white text-sm outline-none transition-colors"/>
          </div>
          <div>
            <label className="text-xs text-slate-500 font-medium block mb-1.5">Tugash</label>
            <input type="time" value={form.end} onChange={(e) => set("end", e.target.value)}
              className="w-full px-3 py-3 rounded-xl border border-slate-200 focus:border-violet-400 bg-slate-50 focus:bg-white text-sm outline-none transition-colors"/>
          </div>
        </div>

        {/* Priority */}
        <div className="mb-4">
          <label className="text-xs text-slate-500 font-medium block mb-2">Muhimlik darajasi</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: "high",   label: "Yuqori", color: "border-rose-200 bg-rose-50 text-rose-600",   active: "border-rose-400 bg-rose-100 text-rose-700" },
              { val: "medium", label: "O'rta",  color: "border-amber-200 bg-amber-50 text-amber-600", active: "border-amber-400 bg-amber-100 text-amber-700" },
              { val: "low",    label: "Past",   color: "border-emerald-200 bg-emerald-50 text-emerald-600", active: "border-emerald-400 bg-emerald-100 text-emerald-700" },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => set("priority", opt.val)}
                className={`py-2.5 rounded-xl border text-xs font-medium transition-all active:scale-95 ${
                  form.priority === opt.val ? opt.active + " ring-2 ring-offset-1 ring-violet-200" : opt.color
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div className="mb-6">
          <label className="text-xs text-slate-500 font-medium block mb-2">Kategoriya</label>
          <div className="grid grid-cols-5 gap-2">
            {[
              { val: "work",     icon: "💼", label: "Ish" },
              { val: "personal", icon: "🏠", label: "Shaxsiy" },
              { val: "health",   icon: "💪", label: "Sport" },
              { val: "study",    icon: "📚", label: "O'qish" },
              { val: "other",    icon: "✨", label: "Boshqa" },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => set("cat", opt.val)}
                className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border text-xs transition-all active:scale-95 ${
                  form.cat === opt.val
                    ? "border-violet-300 bg-violet-50 text-violet-700 ring-2 ring-offset-1 ring-violet-200"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                <span className="text-lg">{opt.icon}</span>
                <span className="leading-none">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 active:bg-slate-100 transition-colors"
          >
            Bekor
          </button>
          <button
            onClick={handleSave}
            className="flex-2 flex-1 py-3 rounded-xl bg-violet-500 hover:bg-violet-600 active:bg-violet-700 active:scale-98 text-white text-sm font-medium transition-all"
          >
            {editTask ? "Saqlash" : "Qo'shish ✓"}
          </button>
        </div>
      </div>
    </div>
  );
}
import { useState, useEffect } from "react";
import TaskCard from "./TaskCard";
import AddTaskModal from "./AddTaskModal";

const DAYS = ["Yakshanba","Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba"];
const MONTHS = ["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentyabr","Oktyabr","Noyabr","Dekabr"];

const TABS = [
  { key: "all",    label: "Hammasi", icon: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
    </svg>
  )},
  { key: "active", label: "Kutilmoqda", icon: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="9"/><path strokeLinecap="round" d="M12 7v5l3 3"/>
    </svg>
  )},
  { key: "done",   label: "Bajarildi", icon: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
    </svg>
  )},
  { key: "high",   label: "Muhim", icon: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
    </svg>
  )},
];

function loadTasks() {
  try { return JSON.parse(localStorage.getItem("dayplanner_tasks") || "[]"); }
  catch { return []; }
}

export default function DayPlanner() {
  const [tasks, setTasks]       = useState(loadTasks);
  const [tab, setTab]           = useState("all");
  const [modalOpen, setModal]   = useState(false);
  const [editTask, setEditTask] = useState(null);

  useEffect(() => {
    localStorage.setItem("dayplanner_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd  = () => { setEditTask(null); setModal(true); };
  const handleEdit = (task) => { setEditTask(task); setModal(true); };

  const handleSave = (form) => {
    if (editTask) {
      setTasks((prev) => prev.map((t) => t.id === editTask.id ? { ...t, ...form } : t));
    } else {
      setTasks((prev) => [{ id: Date.now().toString(), done: false, ...form }, ...prev]);
    }
  };

  const handleToggle = (id) =>
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, done: !t.done } : t));

  const handleDelete = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const clearDone = () =>
    setTasks((prev) => prev.filter((t) => !t.done));

  const filtered = tasks.filter((t) => {
    if (tab === "active") return !t.done;
    if (tab === "done")   return t.done;
    if (tab === "high")   return t.priority === "high";
    return true;
  });

  const pending  = filtered.filter((t) => !t.done);
  const finished = filtered.filter((t) => t.done);

  const total = tasks.length;
  const done  = tasks.filter((t) => t.done).length;
  const pct   = total ? Math.round((done / total) * 100) : 0;

  const now     = new Date();
  const dateStr = `${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
  const dayStr  = DAYS[now.getDay()];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ─── TOP HEADER ─── */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100 safe-top">
        <div className="max-w-2xl mx-auto px-4 pt-4 pb-3">

          {/* Date + Add button row */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-slate-400">{dayStr}</p>
              <h1 className="text-lg font-semibold text-slate-800 leading-tight">{dateStr}</h1>
            </div>
            {/* Desktop add button — hidden on mobile (FAB used instead) */}
            <button
              onClick={handleAdd}
              className="hidden sm:flex items-center gap-1.5 bg-violet-500 hover:bg-violet-600 active:scale-95 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
              </svg>
              Vazifa qo'shish
            </button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { num: total,        lbl: "Jami",      color: "text-slate-700" },
              { num: done,         lbl: "Bajarildi", color: "text-violet-600" },
              { num: total - done, lbl: "Qoldi",     color: "text-amber-600" },
              { num: pct + "%",    lbl: "Progress",  color: "text-emerald-600" },
            ].map((s) => (
              <div key={s.lbl} className="bg-slate-50 rounded-xl py-2 text-center">
                <p className={`text-base sm:text-lg font-semibold ${s.color}`}>{s.num}</p>
                <p className="text-xs text-slate-400">{s.lbl}</p>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Tabs — scrollable on mobile */}
        <div className="max-w-2xl mx-auto px-4 pb-2">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all border active:scale-95 ${
                  tab === t.key
                    ? "bg-violet-500 text-white border-violet-500"
                    : "bg-white text-slate-500 border-slate-200"
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ─── MAIN CONTENT ─── */}
      <main className="max-w-2xl mx-auto px-3 sm:px-4 py-4 pb-28 sm:pb-8">

        {done > 0 && (
          <div className="flex justify-end mb-3">
            <button
              onClick={clearDone}
              className="text-xs text-rose-400 border border-rose-100 hover:bg-rose-50 active:scale-95 px-3 py-1.5 rounded-full transition-all"
            >
              Bajarilganlarni o'chirish
            </button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">Vazifalar yo'q</p>
            <p className="text-xs text-slate-400 mb-4">Bugun nima qilishingiz kerak?</p>
            <button
              onClick={handleAdd}
              className="bg-violet-500 hover:bg-violet-600 active:scale-95 text-white text-sm px-5 py-2.5 rounded-xl transition-all"
            >
              Birinchi vazifani qo'shish
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {pending.length > 0 && (
              <section>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mb-2 px-1">
                  Bajarilishi kerak · {pending.length}
                </p>
                <div className="flex flex-col gap-2">
                  {pending.map((t) => (
                    <TaskCard
                      key={t.id} task={t}
                      onToggle={handleToggle}
                      onDelete={handleDelete}
                      onEdit={handleEdit}
                    />
                  ))}
                </div>
              </section>
            )}

            {finished.length > 0 && (
              <section>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mb-2 px-1">
                  Bajarildi · {finished.length}
                </p>
                <div className="flex flex-col gap-2">
                  {finished.map((t) => (
                    <TaskCard
                      key={t.id} task={t}
                      onToggle={handleToggle}
                      onDelete={handleDelete}
                      onEdit={handleEdit}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Desktop bottom add button */}
            <button
              onClick={handleAdd}
              className="hidden sm:block w-full py-3 border border-dashed border-slate-200 hover:border-violet-300 hover:text-violet-500 rounded-2xl text-sm text-slate-400 transition-all"
            >
              + Yangi vazifa qo'shish
            </button>
          </div>
        )}
      </main>

      {/* ─── MOBILE FAB (Floating Action Button) ─── */}
      <button
        onClick={handleAdd}
        className="sm:hidden fixed bottom-6 right-4 z-40 w-14 h-14 bg-violet-500 hover:bg-violet-600 active:scale-90 text-white rounded-2xl shadow-lg shadow-violet-200 flex items-center justify-center transition-all"
        aria-label="Vazifa qo'shish"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
        </svg>
      </button>

      {/* ─── MODAL ─── */}
      <AddTaskModal
        isOpen={modalOpen}
        onClose={() => setModal(false)}
        onSave={handleSave}
        editTask={editTask}
      />
    </div>
  );
}
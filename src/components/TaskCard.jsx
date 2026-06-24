const CATS = { work: "💼", personal: "🏠", health: "💪", study: "📚", other: "✨" };

const PRIORITY = {
  high:   { label: "Yuqori", cls: "bg-rose-50 text-rose-600 border-rose-100" },
  medium: { label: "O'rta",  cls: "bg-amber-50 text-amber-600 border-amber-100" },
  low:    { label: "Past",   cls: "bg-emerald-50 text-emerald-600 border-emerald-100" },
};

export default function TaskCard({ task, onToggle, onDelete, onEdit }) {
  const p = PRIORITY[task.priority] || PRIORITY.medium;

  return (
    <div
      className={`group relative bg-white rounded-2xl border transition-all duration-200 ${
        task.done
          ? "border-slate-100 opacity-55"
          : "border-slate-200 sm:hover:border-violet-200 sm:hover:shadow-sm"
      }`}
    >
      <div className="flex items-start gap-3 p-3.5 sm:p-4">

        {/* Checkbox — bigger tap area on mobile */}
        <button
          onClick={() => onToggle(task.id)}
          className={`mt-0.5 flex-shrink-0 w-6 h-6 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 touch-manipulation ${
            task.done
              ? "bg-violet-500 border-violet-500"
              : "border-slate-300 active:border-violet-400"
          }`}
          aria-label={task.done ? "Bajarilmagan" : "Bajarildi"}
        >
          {task.done && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-sm">{CATS[task.cat] || "✨"}</span>
            <span className={`text-sm font-medium leading-snug ${task.done ? "line-through text-slate-400" : "text-slate-800"}`}>
              {task.title}
            </span>
          </div>

          {task.desc && (
            <p className="text-xs text-slate-400 mb-2 leading-relaxed line-clamp-2">{task.desc}</p>
          )}

          <div className="flex items-center gap-2 flex-wrap">
            {task.start && (
              <span className="text-xs bg-slate-50 text-slate-500 px-2 py-0.5 rounded-lg border border-slate-100">
                🕐 {task.start}{task.end ? ` – ${task.end}` : ""}
              </span>
            )}
            <span className={`text-xs px-2 py-0.5 rounded-lg border font-medium ${p.cls}`}>
              {p.label}
            </span>
          </div>
        </div>

        {/* Actions:
            - Mobile: always visible, compact
            - Desktop: appear on hover */}
        <div className="flex flex-col gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-2 sm:p-1.5 rounded-xl text-slate-400 hover:text-violet-600 hover:bg-violet-50 active:bg-violet-100 transition-colors touch-manipulation"
            aria-label="Tahrirlash"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
            </svg>
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 sm:p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 active:bg-rose-100 transition-colors touch-manipulation"
            aria-label="O'chirish"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
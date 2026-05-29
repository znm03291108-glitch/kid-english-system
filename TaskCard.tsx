export default function TaskCard({ title, done, total, emoji }: { title: string; done: number; total: number; emoji: string }) {
  const pct = Math.min(100, Math.round((done / total) * 100));
  return (
    <div className="kid-card p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-black text-slate-800">{emoji} {title}</h3>
        <span className="font-black text-orange-600">{done}/{total}</span>
      </div>
      <div className="h-3 rounded-full bg-orange-100 overflow-hidden">
        <div className="h-full bg-orange-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

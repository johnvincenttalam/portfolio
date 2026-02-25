export default function ProjectMockup({ type, color }) {
  const mockups = {
    attendance: (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-[var(--color-text)]">Live Attendance</span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--color-success)]/20 text-[var(--color-success)]">Live</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Present', 'Late', 'Absent'].map((s, i) => (
            <div key={s} className="bg-[var(--color-bg)] rounded-md p-2 border border-[var(--color-border)]">
              <p className="text-[9px] text-[var(--color-text-muted)]">{s}</p>
              <p className="text-sm font-bold text-[var(--color-text)]">{[247, 12, 8][i]}</p>
            </div>
          ))}
        </div>
        {[
          { name: 'Class 10-A', pct: 95 },
          { name: 'Class 9-B', pct: 88 },
          { name: 'Class 11-C', pct: 92 },
        ].map((c) => (
          <div key={c.name} className="flex items-center gap-2">
            <span className="text-[9px] text-[var(--color-text-muted)] w-14 shrink-0">{c.name}</span>
            <div className="flex-1 h-1.5 bg-[var(--color-border)] rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${c.pct}%`, backgroundColor: color }} />
            </div>
            <span className="text-[9px] text-[var(--color-text-muted)]">{c.pct}%</span>
          </div>
        ))}
      </div>
    ),
    pos: (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-[var(--color-text)]">Quick Checkout</span>
          <span className="text-[9px] text-[var(--color-text-muted)]">Register #1</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {['Milk', 'Bread', 'Coffee', 'Rice', 'Soap', '+3'].map((item) => (
            <div key={item} className="bg-[var(--color-bg)] rounded-md p-2 text-center border border-[var(--color-border)]">
              <p className="text-[9px] text-[var(--color-text-muted)]">{item}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-[var(--color-border)] pt-2 space-y-1">
          <div className="flex justify-between">
            <span className="text-[9px] text-[var(--color-text-muted)]">Subtotal</span>
            <span className="text-[9px] text-[var(--color-text)]">$47.80</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[10px] font-medium text-[var(--color-text)]">Total</span>
            <span className="text-sm font-bold" style={{ color }}>$51.24</span>
          </div>
        </div>
        <div className="rounded-md py-1.5 text-center text-[10px] font-medium text-white" style={{ backgroundColor: color }}>
          Charge $51.24
        </div>
      </div>
    ),
    rental: (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-[var(--color-text)]">Availability</span>
          <span className="text-[9px] text-[var(--color-text-muted)]">March 2026</span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 21 }, (_, i) => {
            const booked = [2, 3, 8, 9, 10, 15, 16].includes(i);
            return (
              <div
                key={i}
                className={`h-5 rounded text-[8px] flex items-center justify-center ${
                  booked
                    ? 'text-white/80'
                    : 'bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)]'
                }`}
                style={booked ? { backgroundColor: color + '80' } : {}}
              >
                {i + 1}
              </div>
            );
          })}
        </div>
        <div className="flex gap-3 text-[8px] text-[var(--color-text-muted)]">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded" style={{ backgroundColor: color + '80' }} /> Booked</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-[var(--color-bg)] border border-[var(--color-border)]" /> Available</span>
        </div>
      </div>
    ),
    dashboard: (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-[var(--color-text)]">Clinic Overview</span>
          <span className="text-[9px] text-[var(--color-text-muted)]">Today</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Patients', value: '24' },
            { label: 'Revenue', value: '$3.2K' },
          ].map((s) => (
            <div key={s.label} className="bg-[var(--color-bg)] rounded-md p-2 border border-[var(--color-border)]">
              <p className="text-[9px] text-[var(--color-text-muted)]">{s.label}</p>
              <p className="text-sm font-bold text-[var(--color-text)]">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="flex items-end gap-1 h-10">
          {[40, 65, 45, 80, 55, 70, 90].map((h, i) => (
            <div key={i} className="flex-1 rounded-sm transition-all" style={{ height: `${h}%`, backgroundColor: color, opacity: 0.4 + (h / 100) * 0.6 }} />
          ))}
        </div>
      </div>
    ),
    inventory: (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-[var(--color-text)]">Stock Levels</span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-400">2 Low</span>
        </div>
        {[
          { name: 'Widget A', qty: 1240, pct: 82 },
          { name: 'Part B-12', qty: 89, pct: 18, low: true },
          { name: 'Module C', qty: 567, pct: 64 },
          { name: 'Gasket D', qty: 23, pct: 8, low: true },
        ].map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <span className="text-[9px] text-[var(--color-text-muted)] w-14 shrink-0">{item.name}</span>
            <div className="flex-1 h-1.5 bg-[var(--color-border)] rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${item.pct}%`, backgroundColor: item.low ? '#ef4444' : color }} />
            </div>
            <span className="text-[9px] text-[var(--color-text-muted)] w-8 text-right">{item.qty}</span>
          </div>
        ))}
      </div>
    ),
  };

  return (
    <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg p-3.5 card-glow">
      <div className="flex items-center gap-1.5 mb-3">
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color, opacity: 0.6 }} />
        <div className="w-2 h-2 rounded-full bg-[var(--color-border)]" />
        <div className="w-2 h-2 rounded-full bg-[var(--color-border)]" />
      </div>
      {mockups[type] || mockups.dashboard}
    </div>
  );
}

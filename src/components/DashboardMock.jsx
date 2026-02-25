export default function DashboardMock() {
  return (
    <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl p-5 w-full max-w-md card-glow">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="text-[10px] text-[var(--color-text-muted)] font-mono">dashboard.app</span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: 'Revenue', value: '$24.5K', change: '+12%', up: true },
          { label: 'Orders', value: '1,243', change: '+8%', up: true },
          { label: 'Users', value: '892', change: '+23%', up: true },
        ].map((stat) => (
          <div key={stat.label} className="bg-[var(--color-bg)] rounded-lg p-3 border border-[var(--color-border)]">
            <p className="text-[10px] text-[var(--color-text-muted)]">{stat.label}</p>
            <p className="text-sm font-semibold text-[var(--color-text)] mt-1">{stat.value}</p>
            <p className="text-[10px] text-[var(--color-success)] mt-0.5">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Mini chart placeholder */}
      <div className="bg-[var(--color-bg)] rounded-lg p-3 border border-[var(--color-border)] mb-4">
        <div className="flex items-end justify-between h-16 gap-1.5">
          {[35, 55, 40, 70, 60, 85, 75, 90, 65, 80, 95, 70].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-[var(--color-accent)] transition-all duration-300"
              style={{ height: `${h}%`, opacity: 0.3 + (h / 100) * 0.7 }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[9px] text-[var(--color-text-muted)]">Jan</span>
          <span className="text-[9px] text-[var(--color-text-muted)]">Dec</span>
        </div>
      </div>

      {/* Recent activity */}
      <div className="space-y-2">
        {[
          { text: 'New order #1234', time: '2 min ago', dot: 'bg-[var(--color-accent)]' },
          { text: 'Payment received', time: '15 min ago', dot: 'bg-[var(--color-success)]' },
          { text: 'User registered', time: '1 hr ago', dot: 'bg-purple-500' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 py-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${item.dot} shrink-0`} />
            <span className="text-xs text-[var(--color-text-muted)] flex-1">{item.text}</span>
            <span className="text-[10px] text-[var(--color-text-muted)]">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

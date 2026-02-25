export default function Card({ children, className = '', hover = true }) {
  return (
    <div
      className={`bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl p-6 ${
        hover ? 'card-glow' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

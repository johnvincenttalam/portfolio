export default function SectionHeading({ label, title, description }) {
  return (
    <div className="mb-10 md:mb-12">
      {label && (
        <span className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3 block">
          {label}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-text)] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 md:mt-4 text-[var(--color-text-muted)] max-w-2xl text-base md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

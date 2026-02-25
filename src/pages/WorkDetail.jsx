import { useParams, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Button from '../components/Button';
import RevealOnScroll from '../components/RevealOnScroll';
import projects from '../data/projects';

export default function WorkDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 text-center">
          <h1 className="text-2xl md:text-4xl font-bold text-[var(--color-text)]">Project Not Found</h1>
          <p className="mt-3 text-base md:text-lg text-[var(--color-text-muted)]">The project you're looking for doesn't exist.</p>
          <div className="mt-6">
            <Button to="/work">Back to Work</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16">
      <SEO
        title={project.title}
        description={project.solution}
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        {/* Back link */}
        <Link
          to="/work"
          className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors inline-flex items-center gap-1 mb-8 md:mb-10"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          Back to all projects
        </Link>

        {/* ── Hero ── */}
        <div>
          <div className="h-1.5 w-14 rounded-full mb-5 md:mb-6" style={{ backgroundColor: project.color }} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-text)] leading-tight">
            {project.title}
          </h1>
          <p className="text-base md:text-xl text-[var(--color-accent)] font-medium mt-2">{project.tagline}</p>

          {/* Meta row */}
          <div className="mt-4 md:mt-6 flex flex-wrap items-center gap-3 md:gap-4">
            {project.stat && (
              <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border)]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-[var(--color-success)]"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                <span className="text-sm font-semibold text-[var(--color-success)]">{project.stat}</span>
              </div>
            )}
            <span className="text-sm text-[var(--color-text-muted)]">{project.role}</span>
          </div>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mt-4 md:mt-5">
            {project.stack.map((tech) => (
              <span key={tech} className="text-xs md:text-sm px-2.5 md:px-3 py-1 rounded-md bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* ── Problem & Solution ── */}
        <RevealOnScroll>
          <div className="mt-10 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl p-5 md:p-8">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">The Problem</h2>
              <p className="text-sm md:text-base text-[var(--color-text)] leading-relaxed">{project.problem}</p>
            </div>
            <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl p-5 md:p-8">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">The Solution</h2>
              <p className="text-sm md:text-base text-[var(--color-text)] leading-relaxed">{project.solution}</p>
            </div>
          </div>
        </RevealOnScroll>

        {/* ── Key Highlights ── */}
        <RevealOnScroll>
          <div className="mt-10 md:mt-16">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-4 md:mb-5">Key Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg p-3 md:p-4">
                  <span
                    className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: project.color + '20', color: project.color }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm md:text-base text-[var(--color-text-muted)]">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* ── Design Process ── */}
        {project.designProcess && project.designProcess.length > 0 && (
          <RevealOnScroll>
            <div className="mt-14 md:mt-20">
              <h2 className="text-xl md:text-2xl font-bold text-[var(--color-text)] mb-2">Design Process</h2>
              <p className="text-sm md:text-base text-[var(--color-text-muted)] mb-8 md:mb-10">
                From research to final interface — how this project took shape.
              </p>

              <div className="space-y-10 md:space-y-16">
                {project.designProcess.map((step, i) => (
                  <RevealOnScroll key={i} delay={i * 80}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 items-center">
                      {/* Image */}
                      <div className={`rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                        <img
                          src={step.image}
                          alt={`${project.title} - ${step.phase}`}
                          className="w-full h-48 md:h-72 object-cover"
                          loading="lazy"
                        />
                      </div>

                      {/* Text */}
                      <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                        <div className="flex items-center gap-3 mb-2 md:mb-3">
                          <span
                            className="w-7 h-7 md:w-8 md:h-8 rounded-full text-xs md:text-sm font-bold flex items-center justify-center shrink-0"
                            style={{ backgroundColor: project.color + '20', color: project.color }}
                          >
                            {i + 1}
                          </span>
                          <h3 className="text-base md:text-lg font-semibold text-[var(--color-text)]">
                            {step.phase}
                          </h3>
                        </div>
                        <p className="text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        )}

        {/* ── CTA ── */}
        <RevealOnScroll>
          <div className="mt-14 md:mt-20 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-6 md:p-12 text-center">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[var(--color-text)]">
              Need something similar?
            </h2>
            <p className="mt-2 text-sm md:text-base text-[var(--color-text-muted)] max-w-md mx-auto">
              If your business faces a similar challenge, let's discuss how a custom system could solve it.
            </p>
            <div className="mt-5 md:mt-6 flex flex-wrap justify-center gap-3">
              <Button to="/contact">Start a Project</Button>
              <Button to="/work" variant="secondary">View More Work</Button>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}

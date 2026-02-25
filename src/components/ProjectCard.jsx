import { Link } from 'react-router-dom';
import Card from './Card';
import ProjectMockup from './ProjectMockup';

export default function ProjectCard({ project }) {
  return (
    <Card className="flex flex-col h-full">
      {project.mockup && (
        <div className="mb-5">
          <ProjectMockup type={project.mockup} color={project.color} />
        </div>
      )}

      <h3 className="text-xl font-semibold text-[var(--color-text)]">{project.title}</h3>
      <p className="text-sm text-[var(--color-accent)] font-medium mt-1">{project.tagline}</p>

      {project.stat && (
        <p className="mt-2 text-sm font-semibold text-[var(--color-success)]">{project.stat}</p>
      )}

      <div className="flex flex-wrap gap-2 mt-4">
        {project.stack.slice(0, 3).map((tech) => (
          <span key={tech} className="text-xs px-2.5 py-0.5 rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
            {tech}
          </span>
        ))}
      </div>

      <Link
        to={`/work/${project.slug}`}
        className="mt-4 text-base font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors inline-flex items-center gap-1"
      >
        View case study
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </Link>
    </Card>
  );
}

import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/Button';
import RevealOnScroll from '../components/RevealOnScroll';
import projects from '../data/projects';

export default function Work() {
  return (
    <div className="pt-28 pb-16">
      <SEO
        title="Work"
        description="Portfolio of custom UI/UX and business system development — POS platforms, dashboards, attendance systems, rental platforms, and operational tools built for real-world use."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading
          label="Portfolio"
          title="Business Systems Designed & Engineered From Scratch"
          description="Every project began with workflow research and interface design before development. These are not templates — they are purpose-built systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {projects.map((project, i) => (
            <RevealOnScroll key={project.id} delay={i * 80}>
              <ProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>

        {/* CTA */}
        <RevealOnScroll>
          <div className="mt-14 md:mt-20 text-center">
            <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-10 md:p-14">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--color-text)]">
                Planning Something Similar?
              </h2>
              <p className="mt-3 text-base md:text-lg text-[var(--color-text-muted)] max-w-md mx-auto">
                If your business needs a custom system, let's discuss how it could be structured and built.
              </p>
              <div className="mt-5 md:mt-6">
                <Button to="/contact">Start a Project</Button>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}

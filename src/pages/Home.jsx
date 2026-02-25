import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeading from '../components/SectionHeading';
import ServiceIcon from '../components/ServiceIcon';
import ProjectMockup from '../components/ProjectMockup';
import DashboardMock from '../components/DashboardMock';
import AnimatedCounter from '../components/AnimatedCounter';
import RevealOnScroll from '../components/RevealOnScroll';
import projects from '../data/projects';
import services from '../data/services';
import testimonials from '../data/testimonials';

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div>
      <SEO
        description="UI/UX designer and full-stack developer specializing in custom business systems — POS platforms, dashboards, attendance tools, and internal applications built around real workflows for growing businesses."
      />

      {/* ── Hero ── */}
      <section className="min-h-[90vh] flex items-center pt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-4 px-3 py-1 rounded-full border border-[var(--color-accent)]/20 bg-[var(--color-accent-soft)]">
                UI/UX Designer & Full-Stack Developer
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] font-extrabold text-[var(--color-text)] leading-[1.1] tracking-tight">
                I Design & Build Custom Systems That Power Your Business
              </h1>
              <p className="mt-4 md:mt-5 text-base md:text-xl text-[var(--color-text-muted)] max-w-xl leading-relaxed">
                Purpose-built business software — designed around your real workflows, not generic templates. From research and interface design to production-ready code, you work with one specialist from start to launch.
              </p>
              <div className="flex flex-wrap gap-3 mt-6 md:mt-8">
                <Button to="/work">View Case Studies</Button>
                <Button to="/contact" variant="secondary">Start a Project</Button>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <DashboardMock />
            </div>
          </div>
        </div>
      </section>

      {/* ── Proof bar ── */}
      <RevealOnScroll>
        <section className="py-10 md:py-16 border-y border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
              {[
                { value: 20, suffix: '+', label: 'Systems Delivered' },
                { value: 5, suffix: '+', label: 'Years Experience' },
                { value: 8, suffix: '', label: 'Industries Served' },
                { value: 3, suffix: 'x', label: 'Faster Workflows' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl md:text-5xl font-extrabold text-[var(--color-text)]">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-sm md:text-base text-[var(--color-text-muted)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* ── Featured Projects ── */}
      <section className="py-16 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <SectionHeading
            label="Featured Work"
            title="Systems That Solved Real Operational Problems"
          />

          <div className="space-y-12 md:space-y-20">
            {featuredProjects.map((project, i) => (
              <RevealOnScroll key={project.id}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
                  <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="h-1 w-10 rounded-full mb-4 md:mb-5" style={{ backgroundColor: project.color }} />
                    <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-text)]">{project.title}</h3>
                    <p className="text-sm md:text-base text-[var(--color-accent)] font-medium mt-1">{project.tagline}</p>

                    <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border)]">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-[var(--color-success)]"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                      <span className="text-sm font-semibold text-[var(--color-success)]">{project.stat}</span>
                    </div>

                    <p className="mt-4 text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed">{project.solution}</p>

                    <div className="flex flex-wrap gap-2 mt-4 md:mt-5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span key={tech} className="text-xs md:text-sm px-2.5 md:px-3 py-1 rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={`/work/${project.slug}`}
                      className="mt-4 md:mt-5 inline-flex items-center gap-1.5 text-base font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
                    >
                      Read case study
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </Link>
                  </div>

                  <div className={`${i % 2 === 1 ? 'lg:order-1' : ''} flex justify-center`}>
                    <div className="w-full max-w-sm">
                      <ProjectMockup type={project.mockup} color={project.color} />
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-10 md:mt-14 text-center">
            <Button to="/work" variant="secondary">View All Case Studies</Button>
          </div>
        </div>
      </section>

      {/* ── How It Works (compact) ── */}
      <RevealOnScroll>
        <section className="py-12 md:py-20 border-y border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { num: '01', title: 'Discovery Call', desc: 'We start with your business goals, current bottlenecks, and what the system needs to achieve. No assumptions — just clarity.' },
                { num: '02', title: 'Design & Prototype', desc: 'I map your workflows, design wireframes, and build a high-fidelity interactive prototype in Figma. You see exactly how it will work before development begins.' },
                { num: '03', title: 'Build & Review', desc: 'Development happens in structured phases with scheduled demos. You see measurable progress and can give feedback at each milestone.' },
                { num: '04', title: 'Launch & Support', desc: 'After thorough testing and deployment, I provide structured post-launch support to ensure stability and smooth adoption.' },
              ].map((step, i) => (
                <RevealOnScroll key={step.num} delay={i * 80}>
                  <div className="relative">
                    <span className="text-2xl md:text-3xl font-extrabold text-[var(--color-accent)]/20">{step.num}</span>
                    <h3 className="text-base md:text-lg font-semibold text-[var(--color-text)] mt-2">{step.title}</h3>
                    <p className="mt-1.5 text-xs md:text-sm text-[var(--color-text-muted)] leading-relaxed">{step.desc}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* ── Services (compact) ── */}
      <RevealOnScroll>
        <section className="py-16 md:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <SectionHeading
              label="Services"
              title="What I Build"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {services.map((service, i) => (
                <RevealOnScroll key={service.id} delay={i * 80}>
                  <Card className="flex flex-col h-full">
                    <ServiceIcon type={service.icon} />
                    <h3 className="text-lg md:text-xl font-semibold text-[var(--color-text)] mt-4">{service.title}</h3>
                    <p className="mt-2 text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed flex-1">
                      {service.shortDescription}
                    </p>
                    <Link
                      to="/services"
                      className="mt-4 text-base font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors inline-flex items-center gap-1"
                    >
                      Details
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </Link>
                  </Card>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* ── Testimonials ── */}
      <RevealOnScroll>
        <section className="py-16 md:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <SectionHeading
              label="Client Feedback"
              title="Results From Real Businesses"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {testimonials.map((t, i) => (
                <RevealOnScroll key={t.id} delay={i * 100}>
                  <Card className="flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                        style={{ backgroundColor: t.color }}
                      >
                        {t.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-text)]">{t.name}</p>
                        <p className="text-xs text-[var(--color-text-muted)]">{t.role}</p>
                      </div>
                    </div>
                    <p className="text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed flex-1">
                      "{t.quote}"
                    </p>
                  </Card>
                </RevealOnScroll>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-[var(--color-text-muted)]">
              Client names abbreviated for privacy. References available upon request.
            </p>
          </div>
        </section>
      </RevealOnScroll>

      {/* ── CTA ── */}
      <RevealOnScroll>
        <section className="py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-10 md:p-16 text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-text)] leading-tight">
                Still Managing Operations in Spreadsheets?
              </h2>
              <p className="mt-3 md:mt-4 text-base md:text-lg text-[var(--color-text-muted)] max-w-lg mx-auto">
                Tell me what's slowing your team down. I'll show you how a custom system can streamline it.
              </p>
              <div className="mt-6 md:mt-8 flex flex-wrap justify-center gap-3">
                <Button to="/contact">Start a Project</Button>
                <Button href="https://calendly.com/YOUR_CALENDLY_USERNAME" variant="secondary">Book a Call</Button>
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </div>
  );
}

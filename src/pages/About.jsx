import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import RevealOnScroll from '../components/RevealOnScroll';

const stackGroups = [
  {
    label: 'UI/UX Design',
    tools: ['Figma', 'Wireframing & Prototyping', 'User Research & Interviews', 'Design Systems', 'Information Architecture'],
  },
  {
    label: 'Frontend',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    label: 'Backend',
    tools: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Firebase', 'Prisma'],
  },
];

export default function About() {
  return (
    <div className="pt-28 pb-16">
      <SEO
        title="About"
        description="UI/UX designer and full-stack developer specializing in business web systems — POS, dashboards, and custom platforms designed and built for growing businesses."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading
          label="About"
          title="The Short Version"
        />

        {/* Bio + Photo + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-3 space-y-5">
            {/* Headshot */}
            <div className="flex items-center gap-4 sm:gap-5 mb-2">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[var(--color-bg-card)] border-2 border-[var(--color-border)] flex items-center justify-center shrink-0 overflow-hidden">
                {/* Replace the placeholder below with: <img src="/your-photo.jpg" alt="Your name" className="w-full h-full object-cover" /> */}
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-text-muted)]">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M20 21a8 8 0 0 0-16 0" />
                </svg>
              </div>
              <div>
                <p className="text-base sm:text-lg font-semibold text-[var(--color-text)]">Hey, I'm the person behind dev.studio</p>
                <p className="text-sm text-[var(--color-text-muted)]">UI/UX Designer & Full-Stack Developer</p>
              </div>
            </div>

            <p className="text-base md:text-lg text-[var(--color-text-muted)] leading-relaxed">
              I'm a freelance UI/UX designer and full-stack developer based in the Philippines. I design
              and build custom business systems — the kind of software that replaces spreadsheets, streamlines
              operations, and actually gets used by your team every day.
            </p>
            <p className="text-base md:text-lg text-[var(--color-text-muted)] leading-relaxed">
              I got into this niche because I kept seeing the same pattern: business tools that were technically
              functional but painful to use. Staff avoiding software because it was confusing. Owners paying for
              systems their team quietly worked around. I knew that better design — not just better code — was the fix.
            </p>
            <p className="text-base md:text-lg text-[var(--color-text-muted)] leading-relaxed">
              I'm not an agency. There's no account manager or project coordinator in between. When you hire me,
              you talk directly to the person designing and building your system — from the first wireframe to
              the final deployment. That's how I keep quality high and communication clear.
            </p>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-4 md:space-y-5">
            <Card hover={false}>
              <h3 className="text-sm font-semibold text-[var(--color-text)] mb-4">Quick Facts</h3>
              <div className="space-y-3">
                {[
                  { label: 'Based in', value: 'Philippines (GMT+8)' },
                  { label: 'Focus', value: 'UI/UX Design & Business Systems' },
                  { label: 'Experience', value: '5+ years' },
                  { label: 'Projects delivered', value: '20+' },
                  { label: 'Working style', value: 'Flexible, async-friendly' },
                  { label: 'Languages', value: 'English, Filipino' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-baseline gap-4">
                    <span className="text-sm text-[var(--color-text-muted)]">{item.label}</span>
                    <span className="text-sm font-medium text-[var(--color-text)] text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card hover={false}>
              <h3 className="text-sm font-semibold text-[var(--color-text)] mb-4">Industries I've Worked In</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Retail & POS',
                  'Education',
                  'Healthcare',
                  'Equipment Rental',
                  'Logistics',
                  'Food & Beverage',
                  'Professional Services',
                  'E-Commerce',
                ].map((industry) => (
                  <span
                    key={industry}
                    className="text-sm px-3 py-1.5 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Approach */}
        <RevealOnScroll>
          <section className="mt-16 md:mt-24">
            <SectionHeading
              label="Approach"
              title="How I Think About Projects"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {[
                {
                  title: 'Research before pixels',
                  desc: 'Every project starts with understanding your business — the workflows, the users, the bottlenecks. I design solutions to real problems, not assumptions.',
                },
                {
                  title: 'Built for your actual users',
                  desc: 'Your cashier, your receptionist, your warehouse staff — they\'re my end users. I design for speed, clarity, and minimal training. If someone needs a manual, I\'ve failed.',
                },
                {
                  title: 'One person, zero handoff chaos',
                  desc: 'I design and build the system myself. No miscommunication between designer and developer. The person who created the mockup is the person who writes the code.',
                },
              ].map((item, i) => (
                <RevealOnScroll key={item.title} delay={i * 100}>
                  <Card>
                    <h3 className="text-base md:text-lg font-semibold text-[var(--color-text)]">{item.title}</h3>
                    <p className="mt-2 text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed">{item.desc}</p>
                  </Card>
                </RevealOnScroll>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        {/* Tools & Stack */}
        <RevealOnScroll>
          <section className="mt-16 md:mt-24">
            <SectionHeading
              label="Stack"
              title="Tools I Use"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {stackGroups.map((group, i) => (
                <RevealOnScroll key={group.label} delay={i * 80}>
                  <Card>
                    <h3 className="text-sm font-semibold text-[var(--color-accent)] mb-4">{group.label}</h3>
                    <ul className="space-y-2">
                      {group.tools.map((tool) => (
                        <li key={tool} className="text-sm md:text-base text-[var(--color-text-muted)] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-border-hover)]" />
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </RevealOnScroll>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        {/* CTA */}
        <RevealOnScroll>
          <section className="mt-16 md:mt-24">
            <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-10 md:p-14 text-center">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--color-text)]">
                Want to work together?
              </h2>
              <p className="mt-3 text-base md:text-lg text-[var(--color-text-muted)] max-w-md mx-auto">
                I'm always open to hearing about new projects. If your business needs a custom system, let's talk.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button to="/contact">Start a Project</Button>
                <Button href="https://calendly.com/YOUR_CALENDLY_USERNAME" variant="secondary">Book a Call</Button>
              </div>
            </div>
          </section>
        </RevealOnScroll>
      </div>
    </div>
  );
}

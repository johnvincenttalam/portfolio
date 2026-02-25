import { useState, useRef } from 'react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import ServiceIcon from '../components/ServiceIcon';
import RevealOnScroll from '../components/RevealOnScroll';
import services from '../data/services';

function ServiceAccordion({ service, isOpen, onToggle }) {
  const contentRef = useRef(null);

  return (
    <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl overflow-hidden card-glow">
      <button
        onClick={onToggle}
        className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center gap-3 sm:gap-4 text-left cursor-pointer"
      >
        <ServiceIcon type={service.icon} />
        <div className="flex-1">
          <h3 className="text-base sm:text-xl font-semibold text-[var(--color-text)]">{service.title}</h3>
          <p className="text-sm sm:text-base text-[var(--color-text-muted)] mt-0.5 hidden sm:block">{service.shortDescription}</p>
        </div>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-[var(--color-text-muted)] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        ref={contentRef}
        className="transition-all duration-300 ease-in-out overflow-hidden"
        style={{ maxHeight: isOpen ? `${contentRef.current?.scrollHeight || 1000}px` : '0', opacity: isOpen ? 1 : 0 }}
      >
        <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-0">
          <div className="border-t border-[var(--color-border)] pt-4 sm:pt-5">
            <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed mb-4 sm:mb-5">
              {service.fullDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">What's Included</h4>
                <ul className="space-y-2">
                  {service.includes.map((item, i) => (
                    <li key={i} className="text-sm text-[var(--color-text-muted)] flex items-start gap-2">
                      <span className="text-[var(--color-accent)] mt-0.5 shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">Deliverables</h4>
                <ul className="space-y-2">
                  {service.deliverables.map((d, i) => (
                    <li key={i} className="text-sm text-[var(--color-text-muted)] flex items-start gap-2">
                      <span className="text-[var(--color-text-muted)]/40 mt-1.5 shrink-0">
                        <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor"><circle cx="3" cy="3" r="3"/></svg>
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="bg-[var(--color-bg)] rounded-lg p-4 border border-[var(--color-border)]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">Typical Timeline</h4>
                  <p className="text-lg text-[var(--color-text)] font-semibold">{service.timeline}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="pt-28 pb-16">
      <SEO
        title="Services"
        description="UI/UX design and custom web development services for businesses — from interface design and prototyping to POS systems, dashboards, and full-stack web applications."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading
          label="Services"
          title="What I Can Build for You"
          description="From user research and interface design to full-stack development. Click any service for details."
        />

        {/* Accordion services */}
        <div className="space-y-4">
          {services.map((service) => (
            <ServiceAccordion
              key={service.id}
              service={service}
              isOpen={openId === service.id}
              onToggle={() => setOpenId(openId === service.id ? null : service.id)}
            />
          ))}
        </div>

        {/* How Pricing Works — replaces premature packages */}
        <RevealOnScroll>
          <section className="mt-16 md:mt-28">
            <SectionHeading
              label="Pricing"
              title="How Projects Are Priced"
              description="I don't use fixed packages because every business is different. Here's how I approach pricing instead."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <Card hover={false}>
                <h3 className="text-base md:text-lg font-semibold text-[var(--color-text)] mb-3">What affects the cost</h3>
                <ul className="space-y-2.5">
                  {[
                    'Number of features and user roles',
                    'Complexity of the business logic',
                    'Whether it needs integrations (payments, email, APIs)',
                    'Design scope — new from scratch vs. working from existing brand',
                    'Timeline — rush projects cost more than flexible ones',
                  ].map((item, i) => (
                    <li key={i} className="text-sm md:text-base text-[var(--color-text-muted)] flex items-start gap-2">
                      <span className="text-[var(--color-accent)] mt-0.5 shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card hover={false}>
                <h3 className="text-base md:text-lg font-semibold text-[var(--color-text)] mb-3">How it works</h3>
                <div className="space-y-4">
                  {[
                    { step: '1', text: 'We have a free discovery call. I learn about your business and what you need.' },
                    { step: '2', text: 'I send a detailed proposal with scope, timeline, and a fixed project price. No hourly billing surprises.' },
                    { step: '3', text: 'Payment is split into milestones tied to deliverables. You pay as you see progress.' },
                    { step: '4', text: 'Post-launch support is included (30–60 days depending on scope).' },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <p className="text-sm md:text-base text-[var(--color-text-muted)]">{item.text}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="mt-10 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl p-6 md:p-8 text-center">
              <p className="text-lg text-[var(--color-text)]">
                Most projects fall between <span className="font-semibold text-[var(--color-accent)]">$2,000 – $15,000</span> depending on scope.
              </p>
              <p className="mt-2 text-base text-[var(--color-text-muted)]">
                The best way to get an accurate estimate is a quick conversation about what you need.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button to="/contact">Get a Quote</Button>
                <Button href="https://calendly.com/YOUR_CALENDLY_USERNAME" variant="secondary">Book a Free Call</Button>
              </div>
            </div>
          </section>
        </RevealOnScroll>
      </div>
    </div>
  );
}

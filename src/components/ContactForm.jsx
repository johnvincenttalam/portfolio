import { useState } from 'react';

// Replace with your real Formspree endpoint: https://formspree.io/
const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Enter a valid email address';
    }
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSendError('');
    setSending(true);

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setSendError('Something went wrong. Please try again or email me directly.');
      }
    } catch {
      setSendError('Could not connect. Please try again or email me directly.');
    } finally {
      setSending(false);
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl p-8 text-center page-enter">
        <div className="w-14 h-14 rounded-full bg-[var(--color-success)]/10 text-[var(--color-success)] flex items-center justify-center mx-auto mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="text-2xl font-semibold text-[var(--color-text)]">Message Sent</h3>
        <p className="mt-2 text-base text-[var(--color-text-muted)]">
          Thanks for reaching out. I'll review your message and get back to you within 1–2 business days.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
          className="mt-6 text-sm text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl p-6 md:p-8 space-y-5">
      <div>
        <label htmlFor="name" className="block text-base font-medium text-[var(--color-text)] mb-1.5">
          Your Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={form.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="John Smith"
          className={`w-full bg-[var(--color-bg)] border rounded-lg px-4 py-3 text-base text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/50 outline-none transition-colors ${
            errors.name ? 'border-red-500' : 'border-[var(--color-border)] focus:border-[var(--color-accent)]'
          }`}
        />
        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-base font-medium text-[var(--color-text)] mb-1.5">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="john@company.com"
          className={`w-full bg-[var(--color-bg)] border rounded-lg px-4 py-3 text-base text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/50 outline-none transition-colors ${
            errors.email ? 'border-red-500' : 'border-[var(--color-border)] focus:border-[var(--color-accent)]'
          }`}
        />
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-base font-medium text-[var(--color-text)] mb-1.5">
          Tell me about your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Describe what you need — your business, the problem, and what you're looking for..."
          className={`w-full bg-[var(--color-bg)] border rounded-lg px-4 py-3 text-base text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/50 outline-none transition-colors resize-none ${
            errors.message ? 'border-red-500' : 'border-[var(--color-border)] focus:border-[var(--color-accent)]'
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
      </div>

      {sendError && (
        <p className="text-sm text-red-400 text-center">{sendError}</p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-60 disabled:cursor-not-allowed text-white text-base font-medium py-3.5 rounded-lg transition-colors cursor-pointer"
      >
        {sending ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}

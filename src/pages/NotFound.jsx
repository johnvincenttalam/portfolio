import SEO from '../components/SEO';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <div className="pt-28 pb-16 min-h-[70vh] flex items-center">
      <SEO title="Page Not Found" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 text-center">
        <p className="text-6xl md:text-8xl font-extrabold text-[var(--color-accent)]/20">404</p>
        <h1 className="mt-4 text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--color-text)]">
          Page Not Found
        </h1>
        <p className="mt-3 text-base md:text-lg text-[var(--color-text-muted)] max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6 md:mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">Back to Home</Button>
          <Button to="/contact" variant="secondary">Contact Me</Button>
        </div>
      </div>
    </div>
  );
}

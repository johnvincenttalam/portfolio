import { Link } from 'react-router-dom';

export default function Button({ to, href, variant = 'primary', children, className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-base font-medium transition-all duration-200 cursor-pointer';

  const variants = {
    primary: 'bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white',
    secondary: 'border border-[var(--color-border)] hover:border-[var(--color-border-hover)] text-[var(--color-text)] hover:bg-[var(--color-bg-card)]',
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return <Link to={to} className={classes} {...props}>{children}</Link>;
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }

  return <button className={classes} {...props}>{children}</button>;
}

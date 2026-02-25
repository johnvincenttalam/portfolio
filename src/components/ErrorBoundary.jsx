import { Component } from 'react';
import Button from './Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="pt-28 pb-16 min-h-[70vh] flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-6xl font-extrabold text-[var(--color-accent)]/20">Oops</p>
            <h1 className="mt-4 text-3xl font-bold text-[var(--color-text)]">
              Something went wrong
            </h1>
            <p className="mt-3 text-lg text-[var(--color-text-muted)] max-w-md mx-auto">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            <div className="mt-8">
              <Button to="/">Back to Home</Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

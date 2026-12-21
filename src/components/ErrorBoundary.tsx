import React from 'react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Uncaught UI error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          className="ap-section"
          style={{ minHeight: '100svh', justifyContent: 'center', textAlign: 'center', gap: 20 }}
        >
          <span className="ap-eyebrow" style={{ marginBottom: 0 }}>
            <span className="ap-eyebrow-dot" />
            Something went wrong
          </span>
          <h1 className="type-h2">Let&apos;s get you back on stage</h1>
          <p className="ap-section-desc">
            An unexpected display issue occurred. Reloading the page should restore everything.
          </p>
          <button
            type="button"
            className="ap-btn ap-btn-dark"
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
        </section>
      );
    }
    return this.props.children;
  }
}

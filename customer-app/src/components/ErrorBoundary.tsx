import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, info);
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <section style={{ padding: '2rem', backgroundColor: 'var(--surface)', borderRadius: '0.75rem', boxShadow: 'var(--shadow)' }}>
          <h1>Something went wrong.</h1>
          <p>We’re sorry — an unexpected error happened in the app.</p>
          {this.state.error && (
            <pre style={{ whiteSpace: 'pre-wrap', color: 'var(--danger)' }}>
              {this.state.error.message}
            </pre>
          )}
          <button
            type="button"
            onClick={this.resetError}
            style={{
              marginTop: '1rem',
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
              border: 'none',
              padding: '0.8rem 1.2rem',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            Try Again
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

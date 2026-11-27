import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected application error',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-brand-beige text-brand-charcoal flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl border border-brand-charcoal/15 p-6 shadow-lg text-center space-y-4">
            <h2 className="font-serif text-2xl font-bold text-brand-charcoal">
              BRUT bar
            </h2>
            <p className="text-sm text-brand-charcoal/70">
              Произошла ошибка при загрузке меню. Пожалуйста, обновите страницу.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-full bg-brand-charcoal text-white text-sm font-semibold hover:bg-brand-red transition-colors cursor-pointer"
            >
              Обновить страницу
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

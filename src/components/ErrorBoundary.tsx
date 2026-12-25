import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('RoboForge UI Error:', error);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage = 'Something went wrong while rendering this view.';
      if (this.state.errorMessage.includes('Quota exceeded')) {
        friendlyMessage =
          'Daily database quota has been reached. Your local progress stays available until quota resets at midnight Pacific.';
      } else if (this.state.errorMessage.includes('insufficient permissions')) {
        friendlyMessage =
          'Access to this account record was denied. Please sign in again to refresh your session.';
      }

      return (
        <div className="min-h-screen bg-[#F7F5FF] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-violet-200/70 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center mb-4">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-display font-bold text-[#1E1538] mb-2">
              Unable to display this page
            </h1>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {friendlyMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.reload();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reload RoboForge
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

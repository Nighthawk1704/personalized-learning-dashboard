// src/app/ErrorBoundary.tsx
import { Component, type ReactNode} from 'react';

type EBState = { hasError: boolean };

export class ErrorBoundary extends Component<{ children: ReactNode }, EBState> {
  state: EBState = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // 🟢 removed the unused "_info" param
  override componentDidCatch(error: Error) {
    console.error(error);
  }

  override render() {
    return this.state.hasError
      ? <div className="p-6">Something went wrong. Please reload.</div>
      : this.props.children;
  }
}

export default ErrorBoundary;

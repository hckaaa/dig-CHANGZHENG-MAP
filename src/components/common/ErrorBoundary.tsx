import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('页面渲染出现错误：', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 bg-rice-white px-6 text-center">
          <p className="font-heading text-lg text-ink-black">
            {this.props.fallbackTitle ?? '页面加载遇到了一点问题'}
          </p>
          <p className="text-sm text-muted-text">请尝试刷新页面，或返回首页重新开始。</p>
          <a
            href="/"
            className="mt-2 inline-flex items-center rounded-full bg-longmarch-red px-5 py-2 text-sm font-medium text-rice-white"
          >
            返回首页
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

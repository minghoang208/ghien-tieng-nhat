import React from "react";
import { RotateCcw, AlertTriangle } from "lucide-react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  declare props: Readonly<ErrorBoundaryProps>;
  declare setState: (state: Partial<ErrorBoundaryState>) => void;

  state: ErrorBoundaryState = {
    hasError: false,
    message: "",
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || "Đã xảy ra sự cố không mong muốn.",
    };
  }

  componentDidCatch(error: Error) {
    console.error("Application ErrorBoundary caught:", error);
  }

  handleReload = () => {
    this.setState({ hasError: false, message: "" });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] bg-[#F6F8FC] flex items-center justify-center p-4 text-slate-900">
          <div className="max-w-md w-full bg-white rounded-[28px] border border-slate-200 shadow-lg p-6 text-center">
            <div className="h-12 w-12 rounded-2xl bg-amber-100 text-amber-700 inline-flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="text-lg font-extrabold text-slate-900">
              Rất tiếc, có sự cố nhỏ xảy ra
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Tiến độ học của bạn vẫn an toàn. Hãy tải lại trang để tiếp tục luyện tập tiếng Nhật nhé.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-5 min-h-[44px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tải lại ứng dụng</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

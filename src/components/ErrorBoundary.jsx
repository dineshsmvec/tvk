import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Render error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="panel p-5 text-sm text-rose-700">
          Something went wrong while loading this page. Refresh once and try again.
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;

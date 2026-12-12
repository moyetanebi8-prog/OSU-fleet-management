
import { Component } from "react";

export default class DashboardErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Dashboard rendering error:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="page">
          <h1>Dashboard rendering failed</h1>
          <pre style={{ whiteSpace: "pre-wrap", color: "red" }}>
            {this.state.error.message}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}

import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Keep this as console output so the user can paste it.
    console.error('App crashed:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    const message =
      this.state.error?.message ||
      String(this.state.error || 'Error desconocido');

    return (
      <div
        style={{
          padding: 24,
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, "Noto Sans", "Liberation Sans", sans-serif',
          color: '#111827',
        }}
      >
        <h1 style={{ fontSize: 18, fontWeight: 800, margin: 0 }}>
          El sitio web falló (solución de pantalla en blanco)
        </h1>
        <p style={{ marginTop: 8, marginBottom: 12, color: '#6b7280' }}>
          Copiá este error y enviámelo:
        </p>
        <pre
          style={{
            whiteSpace: 'pre-wrap',
            background: '#111827',
            color: '#f9fafb',
            padding: 16,
            borderRadius: 12,
            overflow: 'auto',
            fontSize: 12,
            lineHeight: 1.5,
          }}
        >
          {message}
        </pre>
        <button
          onClick={() => window.location.reload()}
          style={{
            marginTop: 12,
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid #e5e7eb',
            background: '#fff',
            cursor: 'pointer',
            fontWeight: 700,
          }}
        >
          Recargar
        </button>
      </div>
    );
  }
}

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class RootErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#fff', color: '#222', fontFamily: 'Arial, sans-serif' }}>
          <section style={{ width: 'min(480px, 100%)', textAlign: 'center' }}>
            <h1 style={{ fontSize: 26, marginBottom: 12 }}>This page could not be displayed</h1>
            <p style={{ color: '#555', lineHeight: 1.6, marginBottom: 22 }}>Something went wrong while loading this section. You can return to the home page or reload the website.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <a href="#/" style={{ padding: '11px 18px', background: '#222', color: '#fff', textDecoration: 'none', borderRadius: 5 }}>Go to Home</a>
              <button type="button" onClick={() => window.location.reload()} style={{ padding: '11px 18px', background: '#fff', color: '#222', border: '1px solid #ccc', borderRadius: 5, cursor: 'pointer' }}>Reload page</button>
            </div>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </React.StrictMode>
);

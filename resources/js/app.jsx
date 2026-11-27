// resources/js/app.jsx — Point d'entrée unique Inertia + React
// Tailwind CSS est chargé via l'entrée séparée resources/css/app.css dans Vite

import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';

/* ── ErrorBoundary de debug (à retirer en production) ───── */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error('[ErrorBoundary] Erreur React :', error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{
          padding: '2rem', fontFamily: 'sans-serif',
          background: '#FEF2F2', border: '2px solid #DC2626',
          borderRadius: '12px', margin: '2rem', maxWidth: '800px'
        }}>
          <h1 style={{ color: '#DC2626', marginBottom: '1rem' }}>
            ⚠️ Erreur dans un composant React
          </h1>
          <pre style={{
            background: '#fff', padding: '1rem', borderRadius: '8px',
            fontSize: '12px', overflow: 'auto', color: '#1F2937'
          }}>
            {this.state.error.toString()}
            {'\n\n'}
            {this.state.error.stack}
          </pre>
          <p style={{ color: '#6B7280', marginTop: '1rem', fontSize: '14px' }}>
            Copiez ce message et envoyez-le pour corriger l'erreur.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ── Bootstrap Inertia ───────────────────────────────────── */
createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true });
    const page = pages[`./Pages/${name}.jsx`];
    if (!page) {
      console.error(`[Inertia] Page introuvable : "${name}". Pages disponibles :`, Object.keys(pages));
    }
    return page?.default ?? page;
  },

  setup({ el, App, props }) {
    createRoot(el).render(
      <ErrorBoundary>
        <App {...props} />
      </ErrorBoundary>
    );
  },

  title: (title) => `${title} | ACTION VITALE`,
});

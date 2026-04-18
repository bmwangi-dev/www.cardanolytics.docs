/**
 * NavigationButtons — renders ← Previous / Next → cards.
 * Drives navigation from the flatDocs ordered list in docs-config.ts.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { flatDocs } from '../docs-config';

interface NavigationButtonsProps {
  /** Glob key of the current file, e.g. "/docs/transactions/analytics.md" */
  currentFile: string;
}

const NavigationButtons: React.FC<NavigationButtonsProps> = ({ currentFile }) => {
  const idx = flatDocs.findIndex((d) => d.file === currentFile);
  const prev = idx > 0 ? flatDocs[idx - 1] : null;
  const next = idx < flatDocs.length - 1 ? flatDocs[idx + 1] : null;

  const cardBase: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    padding: '1.125rem 1.25rem',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '12px',
    background: '#0c1322',
    textDecoration: 'none',
    transition: 'border-color 0.2s, background 0.2s',
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
      {prev ? (
        <Link to={`/docs/${prev.path}`} style={cardBase}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#475569' }}>
            <ArrowLeft size={12} /> Previous
          </span>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f1f5f9' }}>
            {prev.title}
          </span>
        </Link>
      ) : <div />}

      {next ? (
        <Link to={`/docs/${next.path}`} style={{ ...cardBase, alignItems: 'flex-end' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#475569' }}>
            Next <ArrowRight size={12} />
          </span>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f1f5f9' }}>
            {next.title}
          </span>
        </Link>
      ) : <div />}
    </div>
  );
};

export default NavigationButtons;

/**
 * DocViewer — renders a single markdown doc as HTML.
 * Uses the same glob + marked pipeline as DocLoader so behaviour is identical.
 * NOTE: This component is kept for potential future isolated use.
 * The primary route uses DocLoader → Docs instead.
 */
import React, { useState, useEffect } from 'react';
import { marked } from 'marked';
import NavigationButtons from './NavigationButtons';

const markdownFiles = import.meta.glob('/docs/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

interface DocViewerProps {
  /** Glob key, e.g. "/docs/transactions/analytics.md" */
  file: string;
}

const DocViewer: React.FC<DocViewerProps> = ({ file }) => {
  const [html, setHtml] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      window.scrollTo(0, 0);
      try {
        const raw = markdownFiles[file];
        if (raw) {
          setHtml(await marked(raw) as string);
        } else {
          setHtml('<h1>404</h1><p>Document not found.</p>');
        }
      } catch {
        setHtml('<h1>Error</h1><p>Failed to load document.</p>');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [file]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <div style={{
          width: 36, height: 36,
          border: '3px solid rgba(255,255,255,0.1)',
          borderTopColor: '#6366f1',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <article>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <div style={{ marginTop: '5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <NavigationButtons currentFile={file} />
      </div>
    </article>
  );
};

export default DocViewer;

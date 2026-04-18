/**
 * NOTE: The primary rendered layout uses the header embedded in Docs.tsx.
 * This standalone component is kept for potential isolated or future use.
 */
import React from 'react';
import { Search } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header style={{
      position: 'fixed', top: 0, left: '18rem', right: 0, height: '4rem',
      display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
      padding: '0 2rem', gap: '1rem',
      background: 'rgba(5, 7, 10, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      zIndex: 40,
    }}>
      {/* Search pill */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        padding: '0.4rem 0.75rem',
        background: 'rgba(30, 41, 59, 0.4)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '9999px',
        fontSize: '0.8rem', color: '#64748b',
        cursor: 'not-allowed', opacity: 0.7,
      }}>
        <Search size={14} />
        <span>Search docs…</span>
        <kbd style={{
          marginLeft: '0.5rem', fontSize: '0.65rem',
          background: 'rgba(255,255,255,0.06)',
          padding: '0.1rem 0.35rem', borderRadius: '4px',
        }}>⌘K</kbd>
      </div>
    </header>
  );
};

export default Header;

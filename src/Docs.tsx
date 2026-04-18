import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ChevronRight,
    ChevronDown,
    Menu,
    X,
    Search,
    ArrowLeft,
    ArrowRight,
    ExternalLink,
    Terminal,
    BookOpen,
    Zap,
} from 'lucide-react';
import type { SidebarSection, FlatDoc } from './docs-config';

interface DocsProps {
    html: string;
    currentPath: string;
    sidebar: SidebarSection[];
    prev: FlatDoc | null;
    next: FlatDoc | null;
}

function pathLabel(path: string): string {
    const seg = path.split('/').pop() ?? path;
    return seg.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

export default function Docs({ html, currentPath, sidebar, prev, next }: DocsProps) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [expandedSections, setExpandedSections] = useState<string[]>(sidebar.map((s) => s.title));

    const isActive = (path: string) => currentPath.replace(/\/$/, '') === path.replace(/\/$/, '');

    const toggleSection = (title: string) =>
        setExpandedSections((prev) =>
            prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
        );

    const segments = currentPath.split('/').filter(Boolean);

    return (
        <>
            <style>{`
        /* ── Reset & base ───────────────────────────────────────── */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        
        .docs-root {
          display: flex;
          height: 100vh;
          overflow: hidden;
          background: #050a14;
          color: #94a3b8;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 15px;
          line-height: 1.6;
        }

        /* ── Overlay ────────────────────────────────────────────── */
        .docs-overlay {
          display: none;
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.7);
          z-index: 45;
          backdrop-filter: blur(4px);
        }
        .docs-overlay.open { display: block; }

        /* ── Sidebar ────────────────────────────────────────────── */
        .docs-sidebar {
          position: fixed; top: 0; left: 0; bottom: 0;
          width: 272px;
          background: linear-gradient(180deg, #070d1a 0%, #061018 100%);
          border-right: 1px solid rgba(99,102,241,0.12);
          display: flex; flex-direction: column;
          z-index: 50;
          transform: translateX(-100%);
          transition: transform 0.25s cubic-bezier(0.4,0,0.2,1);
          overflow: hidden;
        }
        .docs-sidebar.open  { transform: translateX(0); }

        @media (min-width: 1024px) {
          .docs-sidebar { transform: translateX(0); position: relative; flex-shrink: 0; }
          .docs-overlay { display: none !important; }
        }

        /* Sidebar top gradient accent line */
        .docs-sidebar::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, #6366f1, #818cf8, #a5b4fc, #6366f1);
          background-size: 200%;
          animation: shimmer 3s linear infinite;
        }
        @keyframes shimmer { to { background-position: 200% center; } }

        /* Logo area */
        .docs-logo {
          padding: 1.75rem 1.25rem 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          display: flex; align-items: center; justify-content: space-between;
        }
        .docs-logo-link {
          display: flex; align-items: center; gap: 0.8rem;
          text-decoration: none;
        }
        .docs-logo-icon {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, #6366f1, #818cf8);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 16px rgba(99,102,241,0.4);
          flex-shrink: 0;
        }
        .docs-logo-text {
          font-family: 'Outfit', sans-serif;
          font-size: 1.05rem; font-weight: 700;
          color: #f8fafc;
          letter-spacing: -0.01em;
        }
        /* Sidebar nav */
        .docs-nav {
          flex: 1; overflow-y: auto; padding: 1.25rem 0.75rem;
          scrollbar-width: thin; scrollbar-color: rgba(99,102,241,0.2) transparent;
        }
        .docs-nav-section { margin-bottom: 1.75rem; }
        .docs-section-btn {
          width: 100%; background: none; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.2rem 0.5rem 0.5rem;
          font-size: 0.68rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.1em;
          color: #475569; transition: color 0.15s;
        }
        .docs-section-btn:hover { color: #94a3b8; }
        .docs-section-chevron { transition: transform 0.2s; }
        .docs-section-chevron.collapsed { transform: rotate(-90deg); opacity: 0.4; }

        .docs-nav-link {
          display: flex; align-items: center; gap: 0.6rem;
          padding: 0.5rem 0.6rem; border-radius: 8px; margin-bottom: 1px;
          text-decoration: none; font-size: 0.875rem;
          color: #64748b; transition: all 0.15s;
          position: relative;
        }
        .docs-nav-link:hover {
          background: rgba(255,255,255,0.04);
          color: #cbd5e1;
        }
        .docs-nav-link.active {
          background: rgba(99,102,241,0.12);
          color: #a5b4fc; font-weight: 500;
        }
        .docs-nav-link.active::before {
          content: '';
          position: absolute; left: 0; top: 20%; bottom: 20%;
          width: 2px; border-radius: 999px;
          background: linear-gradient(180deg, #6366f1, #818cf8);
        }
        .docs-nav-dot {
          width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0;
          background: #334155; transition: background 0.15s;
        }
        .docs-nav-link.active .docs-nav-dot { background: #818cf8; }

        /* Sidebar footer */
        .docs-sidebar-footer {
          padding: 0.875rem;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .docs-sidebar-footer a {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.65rem 0.85rem; border-radius: 10px;
          background: rgba(15,23,42,0.6);
          border: 1px solid rgba(255,255,255,0.06);
          text-decoration: none; font-size: 0.78rem;
          color: #475569; transition: all 0.2s;
        }
        .docs-sidebar-footer a:hover {
          background: rgba(99,102,241,0.08);
          border-color: rgba(99,102,241,0.3);
          color: #818cf8;
        }
        .docs-footer-left { display: flex; align-items: center; gap: 0.5rem; }

        /* ── Main panel ─────────────────────────────────────────── */
        .docs-main {
          flex: 1; min-width: 0;
          display: flex; flex-direction: column;
          overflow: hidden;
        }

        /* Header */
        .docs-header {
          height: 56px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 1.75rem;
          background: rgba(5,10,20,0.85);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          backdrop-filter: blur(16px);
          position: sticky; top: 0; z-index: 30;
        }
        .docs-header-left { display: flex; align-items: center; gap: 0.75rem; }
        .docs-hamburger {
          display: flex; align-items: center; justify-content: center;
          width: 34px; height: 34px; border-radius: 8px;
          background: none; border: none; cursor: pointer;
          color: #64748b; transition: background 0.15s, color 0.15s;
        }
        .docs-hamburger:hover { background: rgba(255,255,255,0.06); color: #f8fafc; }
        @media (min-width: 1024px) { .docs-hamburger { display: none; } }

        .docs-breadcrumb {
          display: none;
          align-items: center; gap: 0.4rem;
          font-size: 0.8rem; color: #475569;
        }
        @media (min-width: 640px) { .docs-breadcrumb { display: flex; } }
        .docs-breadcrumb-current { color: #cbd5e1; font-weight: 500; }

        /* Search + CTA */
        .docs-header-right { display: flex; align-items: center; gap: 0.75rem; }
        .docs-search-pill {
          display: none; align-items: center; gap: 0.5rem;
          padding: 0.4rem 0.85rem;
          background: rgba(15,23,42,0.7);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 999px;
          font-size: 0.78rem; color: #475569;
          cursor: not-allowed;
        }
        @media (min-width: 768px) { .docs-search-pill { display: flex; } }
        .docs-search-kbd {
          margin-left: 0.4rem; font-size: 0.62rem;
          background: rgba(255,255,255,0.06);
          padding: 0.1rem 0.35rem; border-radius: 4px; color: #475569;
        }
        .docs-launch-btn {
          padding: 0.4rem 1rem; border-radius: 8px;
          background: linear-gradient(135deg, #5b5ef4, #6366f1);
          color: #fff; font-size: 0.78rem; font-weight: 600;
          text-decoration: none; transition: all 0.2s;
          box-shadow: 0 2px 12px rgba(99,102,241,0.25);
          white-space: nowrap;
        }
        .docs-launch-btn:hover {
          background: linear-gradient(135deg, #6366f1, #818cf8);
          box-shadow: 0 4px 20px rgba(99,102,241,0.4);
          transform: translateY(-1px);
        }

        /* Content scroll */
        .docs-content-scroll {
          flex: 1; overflow-y: auto;
          scrollbar-width: thin; scrollbar-color: rgba(99,102,241,0.15) transparent;
        }
        .docs-content-inner {
          max-width: 780px; margin: 0 auto;
          padding: 3rem 2rem 4rem;
        }
        @media (min-width: 768px) {
          .docs-content-inner { padding: 3.5rem 3rem 5rem; }
        }

        /* ── Markdown prose ─────────────────────────────────────── */
        .prose { color: #94a3b8; line-height: 1.8; }

        .prose h1 {
          font-family: 'Outfit', sans-serif;
          font-size: clamp(1.75rem, 4vw, 2.25rem);
          font-weight: 800; color: #f8fafc;
          letter-spacing: -0.025em;
          margin-bottom: 0.5rem; margin-top: 0;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          background: linear-gradient(135deg, #f8fafc 0%, #cbd5e1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .prose h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 1.35rem; font-weight: 700; color: #e2e8f0;
          margin-top: 2.75rem; margin-bottom: 0.85rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          -webkit-text-fill-color: #e2e8f0;
        }
        .prose h3 {
          font-family: 'Outfit', sans-serif;
          font-size: 1.05rem; font-weight: 600; color: #cbd5e1;
          margin-top: 2rem; margin-bottom: 0.65rem;
          -webkit-text-fill-color: #cbd5e1;
        }
        .prose h4 {
          font-size: 0.8rem; font-weight: 700; color: #818cf8;
          text-transform: uppercase; letter-spacing: 0.08em;
          margin-top: 1.5rem; margin-bottom: 0.5rem;
          -webkit-text-fill-color: #818cf8;
        }
        .prose p { margin-bottom: 1.4rem; }
        .prose ul, .prose ol { margin-bottom: 1.4rem; padding-left: 1.5rem; }
        .prose ul { list-style: none; }
        .prose ul li::before {
          content: ''; display: inline-block;
          width: 5px; height: 5px; border-radius: 50%;
          background: #6366f1;
          margin-right: 0.6rem; margin-bottom: 1px;
          vertical-align: middle;
        }
        .prose ol { list-style: decimal; }
        .prose li { margin-bottom: 0.5rem; }
        .prose strong { color: #e2e8f0; font-weight: 600; }
        .prose em { color: #a5b4fc; font-style: italic; }

        .prose a {
          color: #818cf8; text-decoration: none;
          border-bottom: 1px solid rgba(129,140,248,0.3);
          transition: color 0.15s, border-color 0.15s;
        }
        .prose a:hover { color: #a5b4fc; border-bottom-color: #a5b4fc; }

        .prose code {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 0.82em; color: #f472b6;
          background: rgba(244,114,182,0.08);
          border: 1px solid rgba(244,114,182,0.15);
          padding: 0.15rem 0.45rem; border-radius: 5px;
        }
        .prose pre {
          background: #080f1e;
          border: 1px solid rgba(99,102,241,0.15);
          border-radius: 12px; padding: 1.25rem 1.5rem;
          overflow-x: auto; margin: 1.5rem 0;
          position: relative;
        }
        .prose pre::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent);
        }
        .prose pre code {
          font-size: 0.85rem; color: #94a3b8;
          background: none; border: none; padding: 0;
          line-height: 1.7;
        }
        .prose blockquote {
          border-left: 3px solid #6366f1;
          background: rgba(99,102,241,0.06);
          padding: 0.875rem 1.25rem; margin: 1.75rem 0;
          border-radius: 0 10px 10px 0; font-style: italic; color: #94a3b8;
        }
        .prose hr {
          border: none; border-top: 1px solid rgba(255,255,255,0.06);
          margin: 2.5rem 0;
        }

        /* Tables */
        .prose table {
          width: 100%; border-collapse: collapse;
          margin: 1.5rem 0; font-size: 0.875rem;
        }
        .prose th {
          background: rgba(99,102,241,0.1);
          color: #a5b4fc; font-weight: 600; font-size: 0.78rem;
          text-transform: uppercase; letter-spacing: 0.06em;
          padding: 0.65rem 1rem; border: 1px solid rgba(99,102,241,0.15);
          text-align: left;
        }
        .prose td {
          padding: 0.65rem 1rem;
          border: 1px solid rgba(255,255,255,0.05);
          color: #94a3b8; vertical-align: top;
        }
        .prose tr:hover td { background: rgba(99,102,241,0.04); }

        /* Hide the raw markdown nav lines, we render our own */
        .prose hr ~ p { display: none; }

        /* ── Prev / Next nav cards ──────────────────────────────── */
        .docs-nav-cards {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 1rem; margin-top: 4rem; padding-top: 2rem;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        @media (max-width: 480px) { .docs-nav-cards { grid-template-columns: 1fr; } }

        .docs-nav-card {
          display: flex; flex-direction: column; gap: 0.3rem;
          padding: 1.1rem 1.25rem;
          background: rgba(8,15,30,0.8);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px; text-decoration: none;
          transition: border-color 0.2s, background 0.2s, transform 0.15s;
        }
        .docs-nav-card:hover {
          border-color: rgba(99,102,241,0.45);
          background: rgba(99,102,241,0.07);
          transform: translateY(-2px);
        }
        .docs-nav-card-right { align-items: flex-end; }
        .docs-nav-card-label {
          display: flex; align-items: center; gap: 0.35rem;
          font-size: 0.68rem; text-transform: uppercase;
          letter-spacing: 0.1em; color: #475569; font-weight: 600;
        }
        .docs-nav-card-title {
          font-family: 'Outfit', sans-serif;
          font-size: 0.9rem; font-weight: 600; color: #e2e8f0;
        }

        /* ── Footer ─────────────────────────────────────────────── */
        .docs-footer {
          margin-top: 4rem; padding-top: 1.75rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex; flex-wrap: wrap;
          justify-content: space-between; align-items: center;
          gap: 1rem; font-size: 0.75rem; color: #334155;
          padding-bottom: 3rem;
        }
        .docs-footer a { color: #334155; text-decoration: none; transition: color 0.15s; border: none; }
        .docs-footer a:hover { color: #64748b; }
        .docs-footer-links { display: flex; gap: 1.25rem; }
      `}</style>

            {/* Mobile overlay */}
            <div className={`docs-overlay ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(false)} />

            <div className="docs-root">
                {/* ── Sidebar ──────────────────────────────────────── */}
                <aside className={`docs-sidebar ${mobileOpen ? 'open' : ''}`}>
                    <div className="docs-logo">
                        <Link to="/" className="docs-logo-link" onClick={() => setMobileOpen(false)}>
                            <img
                                src="/images/cardanolytics_logo_banner_light.png"
                                alt="Cardanolytics"
                                style={{ height: '40px', width: 'auto' }}
                            />
                        </Link>
                    </div>

                    <nav className="docs-nav">
                        {sidebar.map((section, si) => {
                            const expanded = expandedSections.includes(section.title);
                            return (
                                <div key={si} className="docs-nav-section">
                                    <button className="docs-section-btn" onClick={() => toggleSection(section.title)}>
                                        {section.title}
                                        <ChevronDown size={11} className={`docs-section-chevron ${expanded ? '' : 'collapsed'}`} />
                                    </button>

                                    {expanded && section.links.map((link, li) => {
                                        const active = isActive(link.path);
                                        return (
                                            <Link
                                                key={li}
                                                to={`/docs/${link.path}`}
                                                onClick={() => setMobileOpen(false)}
                                                className={`docs-nav-link ${active ? 'active' : ''}`}
                                            >
                                                <span className="docs-nav-dot" />
                                                {link.label}
                                            </Link>
                                        );
                                    })}
                                </div>
                            );
                        })}
                    </nav>

                    <div className="docs-sidebar-footer" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <a href="https://cardanolytics.netlify.app/" target="_blank" rel="noreferrer" style={{ background: 'rgba(99, 102, 241, 0.15)', borderColor: 'rgba(99, 102, 241, 0.4)', color: '#818cf8' }}>
                            <span className="docs-footer-left">
                                <Zap size={13} />
                                Explore MVP
                            </span>
                            <ExternalLink size={11} />
                        </a>
                        <a href="https://github.com/mwangi-brian" target="_blank" rel="noreferrer">
                            <span className="docs-footer-left">
                                <Terminal size={13} />
                                Developer API
                            </span>
                            <ExternalLink size={11} />
                        </a>
                    </div>
                </aside>

                {/* ── Main panel ───────────────────────────────────── */}
                <div className="docs-main">
                    {/* Header */}
                    <header className="docs-header">
                        <div className="docs-header-left">
                            <button className="docs-hamburger" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
                                <Menu size={18} />
                            </button>
                            <nav className="docs-breadcrumb">
                                <BookOpen size={13} />
                                <span>Docs</span>
                                {segments.map((seg, i) => (
                                    <React.Fragment key={i}>
                                        <ChevronRight size={13} style={{ opacity: 0.4 }} />
                                        <span className={i === segments.length - 1 ? 'docs-breadcrumb-current' : ''}>
                                            {pathLabel(seg)}
                                        </span>
                                    </React.Fragment>
                                ))}
                            </nav>
                        </div>

                        <div className="docs-header-right">
                            <div className="docs-search-pill">
                                <Search size={13} />
                                <span>Search docs…</span>
                                <kbd className="docs-search-kbd">⌘K</kbd>
                            </div>
                            <a href="https://cardanolytics.netlify.app/" target="_blank" rel="noreferrer" className="docs-launch-btn">Explore MVP →</a>
                        </div>
                    </header>

                    {/* Scrollable content */}
                    <main className="docs-content-scroll">
                        <div className="docs-content-inner">
                            {/* Rendered markdown */}
                            <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />

                            {/* Prev / Next */}
                            {(prev || next) && (
                                <div className="docs-nav-cards">
                                    {prev ? (
                                        <Link to={`/docs/${prev.path}`} className="docs-nav-card">
                                            <span className="docs-nav-card-label">
                                                <ArrowLeft size={11} /> Previous
                                            </span>
                                            <span className="docs-nav-card-title">{prev.title}</span>
                                        </Link>
                                    ) : <div />}

                                    {next ? (
                                        <Link to={`/docs/${next.path}`} className="docs-nav-card docs-nav-card-right">
                                            <span className="docs-nav-card-label" style={{ flexDirection: 'row-reverse' }}>
                                                Next <ArrowRight size={11} />
                                            </span>
                                            <span className="docs-nav-card-title">{next.title}</span>
                                        </Link>
                                    ) : <div />}
                                </div>
                            )}

                            {/* Footer */}
                            <footer className="docs-footer">
                                <span>© 2026 Cardanolytics — Built for the Cardano ecosystem.</span>
                                <div className="docs-footer-links">
                                    <a href="#">Privacy</a>
                                    <a href="#">Status</a>
                                    <a href="https://github.com/mwangi-brian" target="_blank" rel="noreferrer">GitHub</a>
                                </div>
                            </footer>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}

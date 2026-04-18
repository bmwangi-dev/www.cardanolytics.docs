import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { marked } from 'marked';
import Docs from './Docs';
import { sidebarStructure, getDocByPath, getAdjacentDocs } from './docs-config';

// Eagerly import every markdown file so they're bundled at build time.
// Keys are the absolute paths from project root, e.g. "/docs/introduction.md"
const markdownFiles = import.meta.glob('/docs/**/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
}) as Record<string, string>;

const DocLoader: React.FC = () => {
    // React Router v7: splat param catches everything after /docs/
    const { '*': splat } = useParams();
    const currentPath = (splat || 'introduction').replace(/\/$/, '');

    const [html, setHtml] = useState('');
    const [loading, setLoading] = useState(true);

    const docEntry = getDocByPath(currentPath);
    const { prev, next } = getAdjacentDocs(currentPath);

    useEffect(() => {
        if (!docEntry) {
            setLoading(false);
            return;
        }

        const parse = async () => {
            setLoading(true);
            window.scrollTo(0, 0);
            try {
                const raw = markdownFiles[docEntry.file];
                if (raw) {
                    const result = await marked(raw);
                    setHtml(result as string);
                } else {
                    setHtml('<h1>404</h1><p>Document not found.</p>');
                }
            } catch (err) {
                console.error('[DocLoader] parse error:', err);
                setHtml('<h1>Error</h1><p>Failed to load documentation.</p>');
            } finally {
                setLoading(false);
            }
        };

        parse();
    }, [currentPath, docEntry]);

    // Unknown path → redirect to introduction
    if (!docEntry && !loading) {
        return <Navigate to="/docs/introduction" replace />;
    }

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#020617]">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500" />
                    <p className="text-slate-500 text-sm">Loading docs…</p>
                </div>
            </div>
        );
    }

    return (
        <Docs
            html={html}
            currentPath={currentPath}
            sidebar={sidebarStructure}
            prev={prev}
            next={next}
        />
    );
};

export default DocLoader;

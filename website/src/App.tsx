import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { DownloadModal } from './components/modals/DownloadModal';
import { HomePage } from './pages/HomePage';
import { SecurityPage } from './pages/SecurityPage';
import { McpPage } from './pages/McpPage';
import { DocsPage } from './pages/DocsPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { Analytics } from '@vercel/analytics/react';

const VALID_ROUTES = ['/', '/security', '/mcp', '/docs', '/changelog'];

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Tethermesh — Catalogue your stack. Document your project architecture.',
  '/mcp': 'AI access — Tethermesh',
  '/security': 'Security & privacy — Tethermesh',
  '/docs': 'Workspace guide — Tethermesh',
  '/changelog': 'Release notes & roadmap — Tethermesh',
};

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
}

interface AppProps {
  initialRoute?: string;
}

export function App({ initialRoute }: AppProps) {
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    if (initialRoute) return normalizePath(initialRoute);
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname);
    return '/';
  });
  const [isDownloadOpen, setIsDownloadOpen] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncPath = () => setCurrentRoute(normalizePath(window.location.pathname));
    syncPath();
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = ROUTE_TITLES[currentRoute] ?? 'Page not found — Tethermesh';
    }
  }, [currentRoute]);

  const navigate = (route: string) => {
    const next = normalizePath(route);
    setCurrentRoute(next);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isKnownRoute = VALID_ROUTES.includes(currentRoute);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 font-sans selection:bg-cyan-500 selection:text-white">
      <Navbar
        currentRoute={currentRoute}
        navigate={navigate}
        onOpenDownload={() => setIsDownloadOpen(true)}
      />

      <main className="flex-grow">
        {currentRoute === '/' && (
          <HomePage navigate={navigate} onOpenDownload={() => setIsDownloadOpen(true)} />
        )}
        {currentRoute === '/security' && (
          <SecurityPage navigate={navigate} onOpenDownload={() => setIsDownloadOpen(true)} />
        )}
        {currentRoute === '/mcp' && (
          <McpPage navigate={navigate} onOpenDownload={() => setIsDownloadOpen(true)} />
        )}
        {currentRoute === '/docs' && (
          <DocsPage navigate={navigate} onOpenDownload={() => setIsDownloadOpen(true)} />
        )}
        {currentRoute === '/changelog' && (
          <ChangelogPage navigate={navigate} onOpenDownload={() => setIsDownloadOpen(true)} />
        )}
        {!isKnownRoute && (
          <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">404</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Page not found
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-600">
              This page doesn&apos;t exist on the current Tethermesh site.
            </p>
            <a
              href="/"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  navigate('/');
                }
              }}
              className="button-primary mt-8 inline-flex"
            >
              Back to Tethermesh home
            </a>
          </section>
        )}
      </main>

      <Footer navigate={navigate} onOpenDownload={() => setIsDownloadOpen(true)} />

      <DownloadModal
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
      />

      <Analytics />
    </div>
  );
}

export default App;

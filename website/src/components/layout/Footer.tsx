import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface FooterProps { navigate: (route: string) => void; onOpenDownload: () => void; }

export const Footer: React.FC<FooterProps> = ({ navigate, onOpenDownload }) => {
  const go = (route: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      navigate(route);
    }
  };
  return <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
  <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
      <div><img src="/brand/generated/tethermesh-navbar-lockup-dark.png" alt="Tethermesh" className="h-8 w-auto" /><p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">See how your technology choices connect across projects.</p><p className="mt-4 text-xs text-slate-500">Early access by invitation.</p></div>
      <div><h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Explore</h2><div className="mt-4 space-y-3 text-sm"><a href="/" onClick={(e) => go('/', e)} className="block hover:text-white">Overview</a><a href="/docs" onClick={(e) => go('/docs', e)} className="block hover:text-white">Documentation</a><a href="/mcp" onClick={(e) => go('/mcp', e)} className="block hover:text-white">AI access</a><a href="/security" onClick={(e) => go('/security', e)} className="block hover:text-white">Security & privacy</a><a href="/changelog" onClick={(e) => go('/changelog', e)} className="block hover:text-white">Changelog</a></div></div>
      <div><h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Keep in touch</h2><div className="mt-4 space-y-3 text-sm"><button onClick={onOpenDownload} className="block text-blue-300 hover:text-white">Request early access</button></div></div>
    </div>
    <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 Tethermesh</span><span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-blue-400" />You choose what context to share</span></div>
  </div>
</footer>;
};

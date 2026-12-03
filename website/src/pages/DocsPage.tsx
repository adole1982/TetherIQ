import React from 'react';
import { ArrowRight, Compass, Database, FileCode2, HardDrive, Map, Waypoints } from 'lucide-react';

interface DocsPageProps { navigate: (route: string) => void; onOpenDownload: () => void; }
const sections = [
  {
    icon: Compass,
    title: 'Explore',
    text: 'Browse 140+ AI and data tools to compare trade-offs, cost notes, and references—and record the ones you use in your stack.',
  },
  {
    icon: Database,
    title: 'My Stack',
    text: 'Keep a reusable inventory of your tools, technologies, setups, and environments, capture useful details, and connect them across projects.',
  },
  {
    icon: Map,
    title: 'Projects and maps',
    text: 'Map out each project\'s architecture by saving the apps, agents, tools, and technologies it uses and how they work together—then revisit and edit the map as the project evolves.',
  },
  {
    icon: Waypoints,
    title: 'Pathways',
    text: 'Walk through one of six guided AI and data architecture patterns—Document RAG, agentic analytics, tool-using agents, data ingestion, enterprise knowledge search, or event-driven AI workflows—from prototype choices to production considerations.',
  },
  {
    icon: FileCode2,
    title: 'Manifest import',
    text: 'Choose a local package.json, requirements.txt or pyproject.toml. Tethermesh detects technologies for you to review; select and save the ones to add to your catalogue.',
  },
  {
    icon: ArrowRight,
    title: 'Exports and AI access',
    text: 'Download a reviewed Markdown brief and Mermaid diagram, or share selected read-only context with Grok Build (formerly Cursor), Google Antigravity, OpenAI Codex, or another compatible local assistant.',
  },
  {
    icon: HardDrive,
    title: 'Workspaces & backups',
    text: 'Try ideas safely in the Demo workspace without touching your personal records, and export a portable backup whenever you want a copy of your workspace.',
  },
];

export const DocsPage: React.FC<DocsPageProps> = ({ onOpenDownload }) => <div className="min-h-screen">
  <section className="border-b border-slate-200 bg-slate-50/70"><div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20"><p className="eyebrow text-blue-700">Workspace guide</p><h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">A practical orientation to Tethermesh.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Build a catalogue of the technologies, tools and projects you use. Tethermesh enables you to map how they connect, keep useful decisions and patterns for reuse, and bring selected context into your coding workflow.</p></div></section>
  <section className="section"><div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8"><aside className="hidden lg:block"><div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">On this page</p><div className="mt-4 space-y-3 text-sm text-slate-600">{sections.map(({ title }) => <a key={title} href={`#${title.toLowerCase().replaceAll(' ', '-')}`} className="block hover:text-blue-700">{title}</a>)}</div></div></aside><div className="space-y-5">{sections.map(({ icon: Icon, title, text }) => <article id={title.toLowerCase().replaceAll(' ', '-')} key={title} className="feature-card scroll-mt-24"><div className="flex items-start gap-4"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Icon className="h-5 w-5" /></div><div><h2 className="text-lg font-bold text-slate-900">{title}</h2><p className="mt-2 text-sm leading-7 text-slate-600">{text}</p></div></div></article>)}<div className="rounded-2xl bg-slate-950 p-6 text-slate-200"><h2 className="text-lg font-bold text-white">Build a catalogue you can use and share.</h2><p className="mt-2 text-sm leading-6">Bring your technologies, tools and projects into one clear view, then share selected context with your coding assistant.</p><button onClick={onOpenDownload} className="button-primary mt-5">Request early access <ArrowRight className="h-4 w-4" /></button></div></div></div></section>
</div>;

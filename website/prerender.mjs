import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist-website');
const ssrDir = path.join(rootDir, 'dist-website-ssr');

const ROUTES = [
  {
    route: '/',
    outFile: path.join(distDir, 'index.html'),
    title: 'Tethermesh — Catalogue your stack. Document your project architecture.',
    description:
      'Organize your technology stack, map projects and share selected architecture context with coding assistants.',
    canonical: 'https://www.tethermesh.dev/',
  },
  {
    route: '/mcp',
    outFile: path.join(distDir, 'mcp', 'index.html'),
    title: 'AI access — Tethermesh',
    description:
      'Share selected, read-only project context with Grok Build (formerly Cursor), Google Antigravity, OpenAI Codex, or other compatible local assistants.',
    canonical: 'https://www.tethermesh.dev/mcp',
  },
  {
    route: '/security',
    outFile: path.join(distDir, 'security', 'index.html'),
    title: 'Security & privacy — Tethermesh',
    description:
      'Tethermesh stores project records locally on Windows, manages service credentials separately, and lets you choose what context to share.',
    canonical: 'https://www.tethermesh.dev/security',
  },
  {
    route: '/docs',
    outFile: path.join(distDir, 'docs', 'index.html'),
    title: 'Workspace guide — Tethermesh',
    description:
      'A practical orientation to Tethermesh: Explore, My Stack, Projects and maps, Pathways, Manifest import, Exports and AI access, and Workspaces & backups.',
    canonical: 'https://www.tethermesh.dev/docs',
  },
  {
    route: '/changelog',
    outFile: path.join(distDir, 'changelog', 'index.html'),
    title: 'Release notes & roadmap — Tethermesh',
    description:
      'Explore the capabilities in the current Tethermesh preview, available MCP integrations, and future possibilities.',
    canonical: 'https://www.tethermesh.dev/changelog',
  },
];

function escapeAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function applyMetadata(template, { title, description, canonical, noindex = false }) {
  let html = template;
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeAttr(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );

  if (noindex) {
    html = html.replace(/<link rel="canonical" href="[^"]*" \/>\r?\n?/, '');
    html = html.replace(/<meta property="og:url" content="[^"]*" \/>\r?\n?/, '');
    html = html.replace(
      /<meta name="viewport"[^>]*\/>/,
      (m) => `${m}\n    <meta name="robots" content="noindex, nofollow" />`
    );
  } else {
    html = html.replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${escapeAttr(canonical)}" />`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${escapeAttr(canonical)}" />`
    );
  }

  return html;
}

await build({
  configFile: path.join(rootDir, 'website', 'vite.config.ts'),
  logLevel: 'warn',
  build: {
    ssr: path.join(rootDir, 'website', 'src', 'entry-server.tsx'),
    outDir: ssrDir,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'entry-server.mjs',
      },
    },
  },
});

try {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const ssrEntry = await import(pathToFileURL(path.join(ssrDir, 'entry-server.mjs')).href);

  for (const page of ROUTES) {
    const appHtml = ssrEntry.render(page.route);
    let html = applyMetadata(template, page);
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    fs.mkdirSync(path.dirname(page.outFile), { recursive: true });
    fs.writeFileSync(page.outFile, html, 'utf-8');
    console.log(`Prerendered ${page.route} -> ${path.relative(rootDir, page.outFile)}`);
  }

  const notFoundHtml = ssrEntry.render('/404');
  let html404 = applyMetadata(template, {
    title: 'Page not found — Tethermesh',
    description: 'This page does not exist on Tethermesh.',
    noindex: true,
  });
  html404 = html404.replace('<div id="root"></div>', `<div id="root">${notFoundHtml}</div>`);
  fs.writeFileSync(path.join(distDir, '404.html'), html404, 'utf-8');
  console.log('Prerendered /404 -> dist-website/404.html');
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

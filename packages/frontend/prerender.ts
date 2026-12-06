import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const serverOutDir = 'dist-server';
const indexFile = 'dist/index.html';
const metadataMarker = '<!-- landing-structured-data -->';
const emptyRoot = '<div id="root"></div>';

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: serverOutDir, sourcemap: false },
});

try {
  const entry = pathToFileURL(`${serverOutDir}/entry-server.js`).href;
  const { render, renderStructuredData, renderSitemap } = (await import(entry)) as {
    render: () => string;
    renderStructuredData: () => string;
    renderSitemap: () => string;
  };
  const html = await readFile(indexFile, 'utf8');
  if (!html.includes(emptyRoot)) throw new Error(`${indexFile} has no empty #root`);
  if (!html.includes(metadataMarker)) throw new Error(`${indexFile} has no metadata marker`);
  await writeFile(
    indexFile,
    html
      .replace(emptyRoot, () => `<div id="root">${render()}</div>`)
      .replace(metadataMarker, renderStructuredData),
  );
  await writeFile('dist/sitemap.xml', renderSitemap());
} finally {
  await rm(serverOutDir, { recursive: true, force: true });
}

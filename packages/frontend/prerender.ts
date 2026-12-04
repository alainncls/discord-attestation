import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const serverOutDir = 'dist-server';
const indexFile = 'dist/index.html';
const emptyRoot = '<div id="root"></div>';

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: serverOutDir, sourcemap: false },
});

try {
  const entry = pathToFileURL(`${serverOutDir}/entry-server.js`).href;
  const { render } = (await import(entry)) as { render: () => string };
  const html = await readFile(indexFile, 'utf8');
  if (!html.includes(emptyRoot)) throw new Error(`${indexFile} has no empty #root`);
  await writeFile(
    indexFile,
    html.replace(emptyRoot, () => `<div id="root">${render()}</div>`),
  );
} finally {
  await rm(serverOutDir, { recursive: true, force: true });
}

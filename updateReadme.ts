import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const constantsPath = join(__dirname, 'packages/frontend/src/utils/constants.ts');
const readmePath = join(__dirname, 'README.md');
const packageJsonPath = join(__dirname, 'package.json');

try {
  const constantsContent = await readFile(constantsPath, 'utf8');

  const portalIdSepoliaMatch = /export const PORTAL_ID_TESTNET: Address = '([^']+)'/.exec(
    constantsContent,
  );
  const portalIdTestnet = portalIdSepoliaMatch?.[1]?.toLowerCase();
  if (!portalIdTestnet) {
    throw new Error('PORTAL_ID_TESTNET not found in constants.ts');
  }

  const portalIdMainnetMatch = /export const PORTAL_ID: Address = '([^']+)'/.exec(constantsContent);
  const portalIdMainnet = portalIdMainnetMatch?.[1]?.toLowerCase();
  if (!portalIdMainnet) {
    throw new Error('PORTAL_ID not found in constants.ts');
  }

  const { packageManager } = JSON.parse(await readFile(packageJsonPath, 'utf8')) as {
    packageManager?: string;
  };
  const pnpmVersion = /^pnpm@([^+]+)/.exec(packageManager ?? '')?.[1];
  if (!pnpmVersion) {
    throw new Error('pnpm packageManager not found in package.json');
  }

  const readmeContent = await readFile(readmePath, 'utf8');

  const updatedReadme = readmeContent
    .replace(
      /`0x[0-9a-fA-F]{40}`]\(https:\/\/explorer\.ver\.ax\/linea-sepolia\/portals\/0x[0-9a-fA-F]{40}\)/,
      `\`${portalIdTestnet}\`](https://explorer.ver.ax/linea-sepolia/portals/${portalIdTestnet})`,
    )
    .replace(
      /`0x[0-9a-fA-F]{40}`]\(https:\/\/explorer\.ver\.ax\/linea\/portals\/0x[0-9a-fA-F]{40}\)/,
      `\`${portalIdMainnet}\`](https://explorer.ver.ax/linea/portals/${portalIdMainnet})`,
    )
    .replace(/badge\/pnpm-[^-)]+-/, `badge/pnpm-${pnpmVersion}-`)
    .replace(/(\[pnpm\]\(https:\/\/pnpm\.io\/\) v)\S+/, `$1${pnpmVersion}`);

  await writeFile(readmePath, updatedReadme, 'utf8');
  console.log('README.md updated successfully.');
} catch (error) {
  console.error('Error:', error instanceof Error ? error.message : 'Unknown error');
  process.exit(1);
}

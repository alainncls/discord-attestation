import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    sourcemap: true,
    cssCodeSplit: false,
    modulePreload: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'preload-helper', test: /vite\/preload-helper/ },
            { name: 'react-vendor', test: /\/node_modules\/(react|react-dom|scheduler)\// },
            // Keep wallet packages that share viem internals in stable chunks.
            { name: 'wallet-core', test: /\/node_modules\/(viem|ox|abitype|@noble)\// },
            {
              name: 'wallet-ui',
              test: /\/node_modules\/(@reown|@walletconnect|@wagmi|wagmi|valtio)\//,
            },
          ],
        },
      },
    },
  },
});

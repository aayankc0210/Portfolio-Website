import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [cloudflare],
  // Oxlint reads env and ignorePatterns from the root config rather than inherited presets.
  env: cloudflare.env,
  ignorePatterns: cloudflare.ignorePatterns,
  plugins: ['react'],
  rules: {
    'react/rules-of-hooks': 'error',
    'react/only-export-components': ['warn', { allowConstantExport: true }],
  },
});

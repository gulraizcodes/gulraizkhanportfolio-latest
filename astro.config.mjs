// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Keep whitespace exactly as authored: the design relies on inline text spacing.
  compressHTML: false,
});

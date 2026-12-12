import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import dts from 'unplugin-dts/vite';
import { visualizer } from 'rollup-plugin-visualizer';
import packageJson from './package.json' with { type: 'json' };

const preamble = `/**
 * Privcy.
 * Consent banner script.
 *
 * @author ${packageJson.author}
 * @license ${packageJson.license}
 * @copyright 2024 - present Simon Lagerlöf
 * @version ${packageJson.version}
 */`;

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/main.ts'),
      name: 'Privcy',
      fileName: 'privcy',
    },
    minify: 'terser',
    terserOptions: {
      format: {
        comments: false,
        preamble,
      },
      compress: {
        booleans_as_integers: true,
        keep_fargs: false,
      },
      mangle: {
        keep_classnames: false,
        reserved: [],
      },
    },
    rolldownOptions: {
      output: [
        {
          format: 'iife',
          entryFileNames: 'privcy.js',
          name: 'Privcy',
        },
        {
          format: 'es',
          entryFileNames: 'privcy.mjs',
        },
      ],
    },
  },
  plugins: [
    dts({ bundleTypes: true, }),
    visualizer({
      emitFile: true,
      filename: 'stats.html',
    }),
  ],
});

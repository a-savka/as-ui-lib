/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import path from "node:path";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
  plugins: [react()],

  // Сборка в режиме библиотеки: npm run build → папка dist
  build: {
    lib: {
      entry: "src/index.ts", // публичный API пакета
      formats: ["es"],
      fileName: () => "index.js",
    },
    cssCodeSplit: false, // весь CSS пакета — в один файл dist/styles.css
    rollupOptions: {
      // Не бандлим React — он берётся из node_modules приложения
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith(".css"))
            return "styles.css";
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },

  // Тесты историй Storybook (play-функции) в настоящем браузере через Playwright
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(import.meta.dirname, ".storybook"),
          }),
        ],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});

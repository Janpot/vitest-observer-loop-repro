/// <reference types="vitest/config" />
import { playwright } from "@vitest/browser-playwright";

// Configure Vitest (https://vitest.dev/config/)

import { defineConfig } from "vite";

export default defineConfig({
  test: {
    browser: {
      enabled: true,
      provider: playwright({}),
      headless: true,
      instances: [{ browser: "chromium" }],
      viewport: { width: 800, height: 600 },
    },
  },
});

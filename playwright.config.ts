import { defineConfig, devices } from "@playwright/test";

/**
 * Captures d'écran de référence pour la boucle de vérification visuelle.
 * Première exécution : npx playwright install chromium, puis npm run test:visual -- --update-snapshots
 */
export default defineConfig({
  testDir: "tests/visual",
  snapshotPathTemplate: "tests/visual/__screenshots__/{projectName}/{arg}{ext}",
  use: { baseURL: "http://localhost:5173" },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: true,
    timeout: 60_000,
  },
});

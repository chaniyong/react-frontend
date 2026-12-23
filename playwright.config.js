import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './e2e',

    retries: process.env.CI ? 1 : 0,

    reporter: process.env.CI ? 'github' : 'list',

    use: {
        baseURL: 'http://localhost:5174',
        trace: 'on-first-retry',
        launchOptions: {
            executablePath: process.env.PW_CHROMIUM_PATH || undefined
        },
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        }
    ],

    webServer: {
        command: 'npm run dev -- --port 5174 --strictPort',
        url: 'http://localhost:5174',
        reuseExistingServer: !process.env.CI,
    },
});
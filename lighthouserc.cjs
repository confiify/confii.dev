module.exports = {
  ci: {
    collect: {
      startServerCommand: "node scripts/serve-production.mjs",
      startServerReadyPattern: "Production preview ready",
      startServerReadyTimeout: 10000,
      url: [
        "http://127.0.0.1:4173/",
        "http://127.0.0.1:4173/docs/getting-started/quick-start/",
        "http://127.0.0.1:4173/security/",
      ],
      numberOfRuns: 1,
      settings: {
        // Calibrates high-end CI hosts into Lighthouse's mid-tier mobile range.
        // Network throttling and mobile screen emulation retain their defaults.
        formFactor: "mobile",
        throttling: { cpuSlowdownMultiplier: 2.5 },
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:best-practices": ["error", { minScore: 0.95 }],
        "categories:seo": ["error", { minScore: 0.95 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
      },
    },
    upload: { target: "temporary-public-storage" },
  },
};

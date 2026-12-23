import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'haul-monitors',
    compatibilityDate: '2026-12-01',
    domains: ['haul-monitors.com'],
    workersDev: false,
    previewUrls: false,
    env: {
      LEADS: bindings.d1({ id: 'b6842b13-2138-4f19-9481-f96be16e3db9', name: 'haul-monitors-leads' }),
      PHOTOS: bindings.d1({ id: 'f399d5a8-caac-4d19-b3bf-07d96287bac0', name: 'haul-monitors-photos' }),
      // Free on Cloudflare, but only to an address verified in the Cloudflare account.
      ALERTS: bindings.sendEmail({ allowedDestinationAddresses: ['info@haul-monitors.com'] }),
      LOGIN_LIMIT: bindings.rateLimit({ namespace: '1001', simple: { limit: 5, period: 60 } }),
      QUOTE_LIMIT: bindings.rateLimit({ namespace: '1002', simple: { limit: 6, period: 60 } }),
      TAP_LIMIT: bindings.rateLimit({ namespace: '1003', simple: { limit: 10, period: 60 } }),
      CREW_PASSWORD: bindings.secret(),
      ASSETS: bindings.assets(),
    },
  },
});

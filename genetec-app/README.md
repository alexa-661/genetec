# Genetec App

A React and TypeScript demo built with Vite. The app loads events from
`public/mock-events.json`.

## Getting started

```bash
pnpm install
pnpm dev
```

## Mock data scripts

Run these commands from `genetec-app`. Each writes to `public/mock-events.json`, replacing its current contents.

- `pnpm generate:data` generates 100,000 mock events.
- `pnpm generate:empty-data` writes an empty array (`[]`).
- `pnpm generate:invalid-data` writes malformed JSON to test the app’s data-loading error state.

The first two commands use `scripts/generate-mock-data.ts`, which accepts a non-negative integer count, including `0`. After testing with invalid data, run either `pnpm generate:data` or `pnpm generate:empty-data` to restore valid JSON.

## Notes and Assumptions
Should work fine down to 370px wide mobile screens. 

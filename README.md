# Annapurna Tiffins dashboard

A Next.js frontend prototype for viewing a tiffin service's customers and meal plans. Sample customers are stored in `lib/data.js`. Customers added through the form are stored in the current browser on the current device; they are not shared across browsers or devices and can be lost if browser data is cleared. There is no backend or authentication.

## Run locally

Requires Node.js 20.9 or newer and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. To check the production build, run `npm run build`, then `npm start` to serve it.

If Next.js cannot load its native compiler on Windows, use its included WebAssembly fallback in PowerShell before running `npm run dev` or `npm run build`:

```powershell
$env:NEXT_TEST_WASM_DIR = (Resolve-Path 'node_modules/@next/swc-wasm-nodejs').Path
```

The dashboard includes summary cards, search, status filters, and customer detail pages. The active meal selections card counts lunch and dinner separately for each active customer; it does not represent a delivery schedule.

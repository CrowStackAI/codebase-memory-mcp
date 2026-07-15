/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  // Served under the /cbm/ subpath behind a same-origin Caddy reverse proxy
  // (handle /cbm/* + uri strip_prefix /cbm). `base` rewrites index.html asset
  // refs to /cbm/assets/... and sets import.meta.env.BASE_URL to "/cbm/", which
  // every runtime fetch prefixes onto its request path. (Under vitest BASE_URL
  // stays "/", so the tests' bare "/api/..." expectations are unaffected.)
  base: "/cbm/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/rpc": "http://127.0.0.1:9749",
      "/api": "http://127.0.0.1:9749",
    },
  },
});

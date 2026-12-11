import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Local stand-in for the Figma Make config: the Make version loads Figma-internal plugins
// (.figma/make/*) that aren't part of the export. Images, video and fonts live in public/, so
// they're served at /assets and /fonts locally and copied as they are into the build.
// The build's own scripts and styles go in /_app, so they never mix with public/assets.
// BASE_PATH is set by the GitHub Pages build (/Shape-Prototype/). Locally and on Vercel the app sits at the root.
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  server: { port: 5190 },
  build: { assetsDir: "_app" },
});

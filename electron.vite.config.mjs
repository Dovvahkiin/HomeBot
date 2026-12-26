import { resolve } from "path";
import { defineConfig } from "electron-vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  main: {
    build: {
      rollupOptions: { input: resolve(__dirname, "src/main.js") }, // tvoja putanja
    },
  },
  preload: {
    build: {
      rollupOptions: { input: resolve(__dirname, "src/preload.js") },
    },
  },
  renderer: {
    root: resolve(__dirname, "src/gui"),
    build: {
      rollupOptions: { input: resolve(__dirname, "src/gui/index.html") },
    },
    plugins: [react()],
  },
});

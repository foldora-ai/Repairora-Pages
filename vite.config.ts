import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": resolve(__dirname, "src") } },
  build: {
    sourcemap: false,
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        startup: resolve(__dirname, "startup-app-missing-task-manager/index.html"),
        download: resolve(__dirname, "download.html"),
        legal: resolve(__dirname, "legal.html"),
        terms: resolve(__dirname, "legal/terms/index.html"),
        privacy: resolve(__dirname, "legal/privacy/index.html"),
        refunds: resolve(__dirname, "legal/refunds/index.html"),
      },
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-helmet-async"],
          animation: ["framer-motion"],
        },
      },
    },
  },
});

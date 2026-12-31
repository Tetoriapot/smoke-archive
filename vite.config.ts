import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "arms-data": ["./src/data/arms.json"],
          "historical-firearms-data": ["./src/data/historical-firearms.json"],
          "historical-firearms-data-2": ["./src/data/historical-firearms-2.json"],
          "rolling-tobacco-data": ["./src/data/rolling-tobacco.json"],
          "smokeless-data": ["./src/data/smokeless.json"],
          "ignition-data": ["./src/data/lighters-matches.json"],
          "cigarette-packs": ["./src/data/cigarette-packs.json"],
          "ashtray-data": ["./src/data/ashtrays.json"],
          "cigarette-history": ["./src/data/cigarette-history.json"],
          "cigar-products": ["./src/data/cigar-products.json"],
          "archive-data": ["./src/data/index.ts"],
        },
      },
    },
  },
});

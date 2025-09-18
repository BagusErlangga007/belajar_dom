import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      include: "src/assets/**/*.svg",
    }),
  ],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": "/Users/bagus erlangga/Documents/bagusfile/belajar_dom/belajar_dom/src", //ganti sesuai nama folder project
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
        @use 'sass:math';
        @use '@/scss/_shared.scss' as *;
        `,
      },
    },
  },
});

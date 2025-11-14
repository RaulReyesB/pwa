import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  server: {
    host: true,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "robots.txt", "apple-touch-icon.png"],
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
        cleanupOutdatedCaches: true,
      },
      manifest: {
        name: "Libros CRUD App",
        short_name: "Libros",
        description:
          "Aplicación CRUD básica con LocalStorage y soporte offline",
        theme_color: "#007acc",
        screenshots: [
          {
            src: "image.png",
            sizes: "334x500", 
            type: "image/png",
            label: "Vista en móvil",
          },
          {
            src: "aaa.png",
            sizes: "500x500", 
            type: "image/png",
            form_factor: "wide", 
            label: "Vista en escritorio",
          },
        ],
        icons: [
          {
            src: "image.png",
            sizes: "334x500",
            type: "image/png",
          },
          {
            src: "aaa.png",
            sizes: "500x500",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});

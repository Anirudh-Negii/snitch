import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // Configure the proxy for API requests
  server: {
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});

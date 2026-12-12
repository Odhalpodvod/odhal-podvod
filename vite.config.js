import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // relativní cesty – díky tomu bude web fungovat i na GitHub Pages
  base: "./"
});

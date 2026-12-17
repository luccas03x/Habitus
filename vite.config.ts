import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// base "./" faz o site funcionar em qualquer pasta,
// inclusive em luccas03x.github.io/Habitus/
export default defineConfig({
  base: "./",
  plugins: [react()],
});

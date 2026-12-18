import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        post: resolve(__dirname, "blog/what-does-an-ai-project-leave-behind-for-the-next-one/index.html"),
      },
    },
  },
});

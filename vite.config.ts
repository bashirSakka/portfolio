import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Serves the admin panel (public/admin/index.html) at /admin and /admin/ in `vite dev`
 * and `vite preview`. Without it Vite answers those URLs with the portfolio page.
 * Static hosts already serve a folder's index.html, so production needs nothing.
 */
function adminRoute(): Plugin {
  const rewrite = (req: { url?: string }, _res: unknown, next: () => void) => {
    if (req.url === "/admin" || req.url === "/admin/") req.url = "/admin/index.html";
    next();
  };
  return {
    name: "admin-route",
    configureServer: (server) => void server.middlewares.use(rewrite),
    configurePreviewServer: (server) => void server.middlewares.use(rewrite),
  };
}

export default defineConfig({
  plugins: [adminRoute(), react(), tailwindcss()],
  server: { port: 5180, strictPort: true },
});

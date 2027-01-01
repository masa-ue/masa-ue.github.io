import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.masatoshiuehara.com",
  redirects: {
    "/home": "/",
    "/research": "/#research",
  },
  devToolbar: { enabled: false },
  server: { host: "127.0.0.1", port: 4321 },
});

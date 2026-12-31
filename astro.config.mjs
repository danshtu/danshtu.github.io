import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://danshtu.com",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Jost",
      cssVariable: "--font-jost",
      fallbacks: ["Century Gothic", "sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Jost-Variable.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
  ],
});

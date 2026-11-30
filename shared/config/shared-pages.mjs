// Astro integration that injects shared pages (privacy / cookie policy) into every site
import { fileURLToPath } from "node:url";

const pages = [
  { pattern: "/privacy", file: "../src/pages/privacy.astro" },
  { pattern: "/cookies", file: "../src/pages/cookies.astro" },
];

export default function sharedPages() {
  return {
    name: "shared-pages",
    hooks: {
      "astro:config:setup"({ injectRoute }) {
        for (const { pattern, file } of pages) {
          injectRoute({
            pattern,
            entrypoint: fileURLToPath(new URL(file, import.meta.url)),
          });
        }
      },
    },
  };
}

import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    // Node 25+ ships its own localStorage, which hides jsdom's and breaks persisted stores.
    execArgv: ["--no-experimental-webstorage"],
    include: ["src/**/*.spec.{ts,tsx}"],
    restoreMocks: true,
  },
});

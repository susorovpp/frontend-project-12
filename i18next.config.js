import { defineConfig } from "i18next-cli";

export default defineConfig({
  locales: ["ru", "en"],
  extract: {
    input: "src/**/*.{js,jsx}",
    output: "src/locales/{{language}}/{{namespace}}.js",
    removeUnusedKeys: false,
  },
});

import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default defineConfig([
   js.configs.recommended,
   prettierConfig,

   {
      files: ["**/*.{js,mjs,cjs}"],

      languageOptions: {
         ecmaVersion: "latest",
         sourceType: "module",
         globals: {
            ...globals.node,
         },
      },

      plugins: {
         prettier: prettierPlugin,
      },

      rules: {
         "prettier/prettier": "error",
         "no-console": "error",
         "no-unused-vars": "error",
         "no-unused-expressions": "error",
         semi: ["error", "always"],
      },

      ignores: [
         "**/*.config.js",
         "node_modules",
         "dist",
         "build",
         ".husky",
         "tests/**",
      ],
   },
]);

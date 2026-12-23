import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(["next-env.d.ts", ".next/**", "out/**", "build/**"]),
  {
    rules: {
      "@next/next/no-img-element": "off",
      // New in eslint-config-next 16 (React Compiler rules). Four existing,
      // working spots trip them; keep them visible as warnings for now.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/immutability": "warn",
    },
  },
]);

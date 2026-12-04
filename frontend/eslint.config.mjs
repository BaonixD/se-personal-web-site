import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const noCodeComments = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      unexpected:
        "Remove the code comment. Use clear names and small functions.",
    },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments())
          context.report({ loc: comment.loc, messageId: "unexpected" });
      },
    };
  },
};

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    plugins: { project: { rules: { "no-code-comments": noCodeComments } } },
    rules: { "project/no-code-comments": "error" },
  },
  globalIgnores([".next/**", "out/**", "node_modules/**", "next-env.d.ts"]),
]);

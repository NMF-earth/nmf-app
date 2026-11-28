const { fixupConfigRules } = require("@eslint/compat");
const js = require("@eslint/js");
const globals = require("globals");
const tseslint = require("typescript-eslint");
const reactPlugin = require("eslint-plugin-react");
const reactHooksPlugin = require("eslint-plugin-react-hooks");
const jestPlugin = require("eslint-plugin-jest");
const importPlugin = require("eslint-plugin-import");
const prettierConfig = require("eslint-config-prettier");

module.exports = [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...fixupConfigRules(reactPlugin.configs.flat.recommended),
  reactHooksPlugin.configs.flat.recommended,
  jestPlugin.configs["flat/recommended"],
  ...fixupConfigRules([
    importPlugin.flatConfigs.recommended,
    importPlugin.flatConfigs.typescript,
  ]),
  prettierConfig,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.es2020,
        ...globals.jest,
        Atomics: "readonly",
        SharedArrayBuffer: "readonly",
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      jest: {
        version: "detect",
      },
      react: {
        version: "detect",
      },
      "import/resolver": {
        typescript: {},
      },
    },
    rules: {
      "@typescript-eslint/explicit-function-return-type": 0,
      "@typescript-eslint/no-require-imports": "off",
      quotes: [2, "double"],
      "react/display-name": 0,
      "react/prop-types": 0,
      "import/namespace": 0,
      "import/no-named-as-default-member": 0,
      "import/order": [
        "error",
        {
          groups: [["external", "builtin"], "internal", ["parent", "sibling", "index"]],
          "newlines-between": "always",
        },
      ],
    },
  },
];

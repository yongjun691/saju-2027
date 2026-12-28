// Load a TypeScript module from src without a build. Shared by the offline checks and tools.
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");
const ts = require("typescript");
const cache = new Map();
module.exports = function load(base) {
  const file = [base + ".ts", base + ".tsx"].map(f => path.resolve(f)).find(fs.existsSync);
  if (!file) throw new Error("Missing module " + base);
  if (cache.has(file)) return cache.get(file);
  const exports = {};
  cache.set(file, exports);
  const js = ts.transpileModule(fs.readFileSync(file, "utf8"), { fileName: file, compilerOptions: {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;
  const local = createRequire(file);
  new Function("exports", "require", js)(exports, key => key.endsWith(".css") ? {}
    : key.startsWith("@/") ? load("src/" + key.slice(2))
    : key.startsWith(".") ? load(path.resolve(path.dirname(file), key)) : local(key));
  return exports;
};

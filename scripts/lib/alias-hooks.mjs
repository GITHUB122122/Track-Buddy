// Node module resolution hooks for local scripts: resolves the project's "@/..." import alias
// (jsconfig.json) and extensionless relative imports, the way Next.js does.
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const isFile = (p) => existsSync(p) && statSync(p).isFile();

export async function resolve(specifier, context, next) {
  let base = null;
  if (specifier.startsWith("@/")) base = path.join(root, specifier.slice(2));
  else if (/^\.{1,2}\//.test(specifier) && context.parentURL?.startsWith("file:")) {
    base = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
  }
  if (base) {
    const found = [base, `${base}.js`, `${base}.mjs`, path.join(base, "index.js")].find(isFile);
    if (found) return next(pathToFileURL(found).href, context);
  }
  return next(specifier, context);
}

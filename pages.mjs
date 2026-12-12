import { execFileSync } from "node:child_process";
import { cpSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// GitHub Pages serves the repository root on main. Keep the application source separate.
const env = { ...process.env, NEXT_PUBLIC_BASE_PATH: "/portfolio_bk", SITE_URL: "https://kbansheen.github.io" };
execFileSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { stdio: "inherit", env });
const output = ".next-pages";
const assets = new Set(readdirSync("public"));
for (const entry of readdirSync(output)) {
  if (!assets.has(entry) && !/^(?:_next|_not-found|404|404\.html|work|icon\.svg|index\.(html|txt)|robots\.txt|sitemap\.xml|__next\..*\.txt)$/.test(entry)) {
    throw new Error("Review unexpected export file " + entry);
  }
  cpSync(join(output, entry), entry, { recursive: true });
}
writeFileSync(".nojekyll", "");

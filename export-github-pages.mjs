import {execFileSync} from "node:child_process";
import {cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join, posix, relative, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const [siteAddress, destination] = process.argv.slice(2);
if (!siteAddress || !destination) {
  console.error("Uso: node export-github-pages.mjs <URL GitHub Pages> <cartella nuova>");
  process.exit(1);
}

const site = new URL(siteAddress);
if (site.protocol !== "https:" || site.username || site.password || site.search || site.hash) {
  throw new Error("Usa l’indirizzo HTTPS del sito, senza credenziali, query o frammenti.");
}
site.pathname = site.pathname.replace(/\/*$/, "/");

const output = resolve(destination);
if (existsSync(output)) throw new Error(`La cartella di destinazione esiste già: ${output}`);

// Rebase the URL attributes emitted by the static templates. Absolute metadata,
// existing relative links, external destinations and in-page links stay intact.
function rewriteNavigation(html, page) {
  function rebase(url) {
    if (!url.startsWith("/") || url.startsWith("//")) return url;
    if (page === "404.html") return site.pathname + url.slice(1);
    const [, pathname, suffix = ""] = url.match(/^\/([^?#]*)(.*)$/);
    const relativePath = posix.relative(posix.dirname(page), pathname || ".") || ".";
    return relativePath + (pathname === "" || pathname.endsWith("/") ? "/" : "") + suffix;
  }

  return html.replace(/(\s(?:src|href|srcset|poster|data-src))=(['"])(.*?)\2/g, (_, name, quote, value) => {
    const rewritten = name.trim() === "srcset"
      ? value.split(",").map(candidate => candidate.trim().replace(/^\S+/, rebase)).join(", ")
      : rebase(value);
    return `${name}=${quote}${rewritten}${quote}`;
  }).replace(/(<meta\s+http-equiv="refresh"\s+content="\d+;url=)(\/[^\"]+)(")/gi, (_, start, url, end) => start + rebase(url) + end);
}

function rewritePages(directory, root) {
  for (const entry of readdirSync(directory, {withFileTypes: true})) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) rewritePages(path, root);
    else if (entry.name.endsWith(".html")) {
      const page = relative(root, path).split(/[\\/]/).join("/");
      writeFileSync(path, rewriteNavigation(readFileSync(path, "utf8"), page));
    }
  }
}

const source = fileURLToPath(new URL("./", import.meta.url));
const work = mkdtempSync(join(tmpdir(), "sirio-github-pages-"));
try {
  const dist = join(work, "dist");
  for (const file of ["build.mjs", "layout.mjs", "content.mjs", "legal.mjs", "proposte.mjs", "proposta6.mjs", "image-manifest.json"]) {
    cpSync(join(source, file), join(work, file));
  }
  cpSync(join(source, "dist", "assets"), join(dist, "assets"), {recursive: true});
  execFileSync(process.execPath, ["build.mjs", `--preview=${site.href}`, "--github-pages"], {cwd: work, stdio: "inherit"});

  rewritePages(dist, dist);
  for (const rule of ["_headers", "_redirects"]) rmSync(join(dist, rule), {force:true});
  writeFileSync(join(dist, ".nojekyll"), "");
  mkdirSync(output);
  try {
    cpSync(dist, output, {recursive: true});
  } catch (error) {
    rmSync(output, {recursive: true, force: true});
    throw error;
  }
  console.log(`Anteprima GitHub Pages: ${output}`);
} finally {
  rmSync(work, {recursive: true, force: true});
}

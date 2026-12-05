// Fails when the build contains something the docs CSP would block: an inline script whose hash
// is not listed, an inline event handler, a javascript: URL, or an image or frame from elsewhere.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const buildDir = process.argv[2] ?? "build";
const allowed = new Set(
    readFileSync(new URL("../csp-script-hashes.txt", import.meta.url), "utf8")
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith("#")),
);

const unknown = new Map();
const problems = [];
for (const entry of readdirSync(buildDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
    const file = join(entry.parentPath, entry.name);
    const html = readFileSync(file, "utf8");
    for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
        if (/\ssrc\s*=/i.test(attrs)) continue;
        // JSON data blocks such as ld+json never run; every other type is hashed.
        if (/\stype\s*=\s*["']?[^"'\s>]*json["'\s>]?/i.test(attrs)) continue;
        const hash = createHash("sha256").update(body).digest("base64");
        if (!allowed.has(hash)) unknown.set(hash, file);
    }
    if (/<[a-z][^>]*\son[a-z]+\s*=/i.test(html)) problems.push(`${file}: inline event handler`);
    if (/\s(?:href|src)\s*=\s*["']?\s*javascript:/i.test(html)) problems.push(`${file}: javascript: URL`);
    if (/<(?:img|source|iframe|video|audio)\b[^>]*\s(?:src|srcset)\s*=\s*["']?\s*(?:https?:)?\/\//i.test(html)) {
        problems.push(`${file}: image, media or frame from another origin`);
    }
}

for (const [hash, file] of unknown) {
    console.error(`inline script not allowed by the CSP: sha256-${hash} (first in ${file})`);
}
for (const problem of problems) console.error(problem);
if (unknown.size > 0) {
    console.error("Add the hash to the docs CSP in vacs-infra and deploy it, then to csp-script-hashes.txt.");
}
if (unknown.size > 0 || problems.length > 0) process.exit(1);

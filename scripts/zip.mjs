import fs from "node:fs";
import path from "node:path";

import { zipSync } from "fflate";

const root = process.cwd();

const files = {};

const ignored = new Set([
  "node_modules",
  "dist",
  ".git",
  ".DS_Store"
]);

function collect(directory) {
  for (const entry of fs.readdirSync(directory, {
    withFileTypes: true
  })) {
    if (
      ignored.has(entry.name) ||
      entry.name.endsWith(".zip") ||
      entry.name.startsWith(".env")
    ) {
      continue;
    }

    const file = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      collect(file);
    } else if (entry.isFile()) {
      const relative = path.relative(root, file)
        .split(path.sep)
        .join("/");

      files["abhishek-portfolio/" + relative] =
        new Uint8Array(fs.readFileSync(file));
    }
  }
}

collect(root);

const output = zipSync(files, {
  level: 6
});

fs.writeFileSync(
  path.join(root, "Abhishek-Portfolio.zip"),
  output
);

console.log("ZIP created: Abhishek-Portfolio.zip");

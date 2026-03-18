const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const sourceDir = path.join(projectRoot, "src");
const outputDir = path.join(projectRoot, "dist");

fs.mkdirSync(outputDir, { recursive: true });
fs.copyFileSync(path.join(sourceDir, "server.js"), path.join(outputDir, "server.js"));

console.log("Build complete: src/server.js -> dist/server.js");
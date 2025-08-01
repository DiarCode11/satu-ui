#!/usr/bin/env node

import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

// Ambil argumen CLI
const args = process.argv.slice(2); // contoh: ['get', 'button']

const command = args[0];
const component = args[1];

if (command !== "get" || !component) {
  console.log("❌ Gunakan perintah: satu-ui get <component>");
  process.exit(1);
}

// Path lokal komponen di dalam package ini
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const componentPath = path.join(__dirname, "components", component);
const targetPath = path.resolve("src/components", component); // direktori project user

if (!(await fs.pathExists(componentPath))) {
  console.log(`❌ Komponen "${component}" tidak ditemukan`);
  process.exit(1);
}

// Salin ke proyek user
await fs.copy(componentPath, targetPath);
console.log(`✅ Komponen "${component}" berhasil disalin ke src/components/${component}`);

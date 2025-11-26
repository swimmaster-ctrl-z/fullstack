import { rm, cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const from = path.join(root, "res");
const to = path.join(root, "public", "res");

await mkdir(path.join(root, "public"), { recursive: true });
await rm(to, { recursive: true, force: true });
await cp(from, to, { recursive: true });
import fs from "node:fs";
import path from "node:path";
import type { Medley } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const MEDLEYS_FILE = path.join(DATA_DIR, "medleys.json");
const MAX_STORED = 200;

function readAll(): Medley[] {
  try {
    const raw = fs.readFileSync(MEDLEYS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Medley[]) : [];
  } catch {
    return [];
  }
}

function writeAll(medleys: Medley[]): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${MEDLEYS_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(medleys, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, MEDLEYS_FILE);
}

export function saveMedley(medley: Medley): void {
  const all = readAll().filter((item) => item.id !== medley.id);
  writeAll([medley, ...all].slice(0, MAX_STORED));
}

export function getMedley(id: string): Medley | undefined {
  return readAll().find((item) => item.id === id);
}

export function listMedleys(): Medley[] {
  return readAll();
}

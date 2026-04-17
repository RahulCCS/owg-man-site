import fs from "node:fs/promises";
import path from "node:path";
import { Database, open } from "sqlite";
import sqlite3 from "sqlite3";

let dbPromise: Promise<Database> | null = null;

async function initializeDb() {
  const dataDir = path.join(process.cwd(), "data");
  const dbPath = path.join(dataDir, "contact-requests.sqlite");

  await fs.mkdir(dataDir, { recursive: true });

  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS contact_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      query TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}

export async function getContactDb() {
  if (!dbPromise) {
    dbPromise = initializeDb();
  }

  return dbPromise;
}

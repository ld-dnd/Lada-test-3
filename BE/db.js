import Database from 'better-sqlite3';

let db = null;

export function getDb() {
  if (!db) {
    db = new Database('meetings.db');
  }
  return db;
}

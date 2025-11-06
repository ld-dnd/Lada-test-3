import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

async function initDatabase()
 {
  
    let db;

  try {
    
    db = await open(
    {
      filename: './meetings.db', 
      driver: sqlite3.Database
    });

    await db.exec(`DROP TABLE IF EXISTS Meeting`);
    await db.exec(`DROP TABLE IF EXISTS Team`);

    await db.exec(`
      CREATE TABLE Team (
        "Index" INTEGER PRIMARY KEY AUTOINCREMENT,
        Name TEXT NOT NULL UNIQUE
      )
    `);

    await db.exec(`
      CREATE TABLE Meeting (
        "Index" INTEGER PRIMARY KEY AUTOINCREMENT,
        TeamName TEXT NOT NULL,
        BeginningDateTime TEXT NOT NULL,
        EndingDateTime TEXT NOT NULL,
        Description TEXT,
        Room TEXT,
        FOREIGN KEY (TeamName) REFERENCES Team(Name)
      )
    `);

    const teams = ['UI', 'Mobile', 'React', 'AWS', 'Backend'];
    for (const team of teams) {
      await db.run(`INSERT INTO Team (Name) VALUES (?)`, [team]);
    }

    const meetings = [
      ['UI', '2025-11-10 09:00:00', '2025-11-10 10:00:00', 'Design Review Meeting', 'NY'],
      ['Mobile', '2025-11-10 10:30:00', '2025-11-10 11:30:00', 'Sprint Planning', 'London'],
      ['React', '2025-11-10 14:00:00', '2025-11-10 15:00:00', 'Code Review Session', 'Paris'],
      ['AWS', '2025-11-11 09:00:00', '2025-11-11 10:30:00', 'Infrastructure Discussion', 'NY'],
      ['Backend', '2025-11-11 11:00:00', '2025-11-11 12:00:00', 'API Design Review', 'London'],
      ['UI', '2025-11-11 13:00:00', '2025-11-11 14:00:00', 'User Testing Feedback', 'Paris'],
      ['Mobile', '2025-11-12 09:00:00', '2025-11-12 10:00:00', 'Release Planning', 'NY'],
      ['React', '2025-11-12 10:30:00', '2025-11-12 11:30:00', 'Performance Optimization', 'London'],
      ['AWS', '2025-11-12 14:00:00', '2025-11-12 15:30:00', 'Security Audit', 'Paris'],
      ['Backend', '2025-11-12 16:00:00', '2025-11-12 17:00:00', 'Database Migration', 'NY']
    ];

    for (const meeting of meetings) {
      await db.run(
        `INSERT INTO Meeting (TeamName, BeginningDateTime, EndingDateTime, Description, Room)
         VALUES (?, ?, ?, ?, ?)`,
        meeting
      );
    }

  } catch (error) {
  } finally {
    if (db) await db.close();
  }
}

initDatabase();

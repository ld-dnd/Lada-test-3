import { getDb } from './db.js';

export function getAllMeetings(req, res) 
{
  try {
    const db = getDb();
    const meetings = db.prepare('SELECT * FROM Meeting ORDER BY BeginningDateTime').all();
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch meetings' });
  }
}

export function getAllTeams(req, res) 
{
  try {
    const db = getDb();
    const teams = db.prepare('SELECT * FROM Team ORDER BY Name').all();
    res.json(teams);
  } catch (error) 
  {
    res.status(500).json({ error: 'Failed to fetch teams' });
  }
}

export function createMeeting(req, res) 
{
  try {
    const { teamName, beginningDateTime, endingDateTime, description, room } = req.body;

    if (!teamName || !beginningDateTime || !endingDateTime || !description || !room) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const db = getDb();
    const stmt = db.prepare(
      'INSERT INTO Meeting (TeamName, BeginningDateTime, EndingDateTime, Description, Room) VALUES (?, ?, ?, ?, ?)'
    );
    
    const result = stmt.run(teamName, beginningDateTime, endingDateTime, description, room);

    res.status(201).json({ 
      success: true, 
      meetingId: result.lastInsertRowid 
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create meeting' });
  }
}

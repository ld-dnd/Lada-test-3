import express from 'express';
import cors from 'cors';
import { getAllMeetings, getAllTeams, createMeeting } from './controllers.js';

const app = express();
const PORT = 3030;

app.use(cors());
app.use(express.json());

app.get('/meetings', getAllMeetings);
app.get('/teams', getAllTeams);
app.post('/meetings', createMeeting);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

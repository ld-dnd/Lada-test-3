import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [teams, setTeams] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    teamName: '',
    beginningDateTime: '',
    endingDateTime: '',
    description: '',
    room: ''
  });

  useEffect(() => {
    fetchTeams();
    fetchMeetings();
  }, []);

  async function fetchTeams() {
    try {
      const response = await fetch('http://localhost:3030/teams');
      const data = await response.json();
      setTeams(data);
    } catch (error) {
      console.error('Error fetching teams:', error);
    }
  }

  async function fetchMeetings() {
    try {
      const response = await fetch('http://localhost:3030/meetings');
      const data = await response.json();
      setMeetings(data);
    } catch (error) {
      console.error('Error fetching meetings:', error);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!formData.teamName || !formData.beginningDateTime || !formData.endingDateTime || 
        !formData.description || !formData.room) {
      alert('All fields are required!');
      return;
    }

    try {
      const response = await fetch('http://localhost:3030/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setShowModal(false);
        setFormData({
          teamName: '',
          beginningDateTime: '',
          endingDateTime: '',
          description: '',
          room: ''
        });
        fetchMeetings();
      }
    } catch (error) {
      console.error('Error creating meeting:', error);
    }
  }

  const filteredMeetings = selectedTeam
    ? meetings.filter(m => m.TeamName === selectedTeam)
    : meetings;

  return (
    <div className="app">
      <h1>Project Meetings for Dev Teams</h1>

      <div className="controls">
        <select 
          value={selectedTeam} 
          onChange={(e) => setSelectedTeam(e.target.value)}
        >
          <option value="">Select team</option>
          {teams.map(team => (
            <option key={team.Index} value={team.Name}>
              {team.Name}
            </option>
          ))}
        </select>

        <button onClick={() => setShowModal(true)}>Add Meeting</button>
      </div>

      <div className="meetings-grid">
        {filteredMeetings.map(meeting => (
          <div key={meeting.Index} className="meeting-card">
            <h3>{meeting.TeamName}</h3>
            <p><strong>Start:</strong> {new Date(meeting.BeginningDateTime).toLocaleString()}</p>
            <p><strong>End:</strong> {new Date(meeting.EndingDateTime).toLocaleString()}</p>
            <p><strong>Room:</strong> {meeting.Room}</p>
            <p>{meeting.Description}</p>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Meeting</h2>
            <form onSubmit={handleSubmit}>
              <select
                value={formData.teamName}
                onChange={(e) => setFormData({...formData, teamName: e.target.value})}
                required
              >
                <option value="">Select Team</option>
                {teams.map(team => (
                  <option key={team.Index} value={team.Name}>{team.Name}</option>
                ))}
              </select>

              <input
                type="datetime-local"
                value={formData.beginningDateTime}
                onChange={(e) => setFormData({...formData, beginningDateTime: e.target.value})}
                required
              />

              <input
                type="datetime-local"
                value={formData.endingDateTime}
                onChange={(e) => setFormData({...formData, endingDateTime: e.target.value})}
                required
              />

              <input
                type="text"
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />

              <select
                value={formData.room}
                onChange={(e) => setFormData({...formData, room: e.target.value})}
                required
              >
                <option value="">Select Room</option>
                <option value="NY">NY</option>
                <option value="London">London</option>
                <option value="Paris">Paris</option>
              </select>

              <div className="modal-buttons">
                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

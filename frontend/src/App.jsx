import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

function App() {
  const [userId, setUserId] = useState('123');
  const [ambience, setAmbience] = useState('forest');
  const [text, setText] = useState('');
  const [entries, setEntries] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEntries();
    fetchInsights();
  }, [userId]);

  const fetchEntries = async () => {
    try {
      const response = await axios.get(`${API_BASE}/journal/${userId}`);
      setEntries(response.data);
    } catch (error) {
      console.error('Error fetching entries:', error);
    }
  };

  const fetchInsights = async () => {
    try {
      const response = await axios.get(`${API_BASE}/journal/insights/${userId}`);
      setInsights(response.data);
    } catch (error) {
      console.error('Error fetching insights:', error);
    }
  };

  const handleSave = async () => {
    if (!text) return alert('Please write something first!');
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/journal`, { userId, ambience, text });
      setText('');
      fetchEntries();
      fetchInsights();
      alert('Journal entry saved!');
    } catch (error) {
      alert('Error saving entry');
    }
    setLoading(false);
  };

  const handleAnalyze = async () => {
    if (!text) return alert('Please write something to analyze!');
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/journal/analyze`, { text });
      setAnalysis(response.data);
    } catch (error) {
      alert('Error analyzing text');
    }
    setLoading(false);
  };

  return (
    <div className="App" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>AI-Assisted Journal</h1>
      
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>New Entry</h3>
        <div style={{ marginBottom: '10px' }}>
          <label>User ID: </label>
          <input value={userId} onChange={(e) => setUserId(e.target.value)} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Ambience: </label>
          <select value={ambience} onChange={(e) => setAmbience(e.target.value)}>
            <option value="forest">Forest</option>
            <option value="ocean">Ocean</option>
            <option value="mountain">Mountain</option>
          </select>
        </div>
        <textarea 
          rows="5" 
          style={{ width: '100%', marginBottom: '10px' }} 
          placeholder="How are you feeling after your session?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleSave} disabled={loading} style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            {loading ? 'Saving...' : 'Save Entry'}
          </button>
          <button onClick={handleAnalyze} disabled={loading} style={{ padding: '10px 20px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>
      </div>

      {analysis && (
        <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#e3f2fd', borderRadius: '8px' }}>
          <h3>Analysis Result</h3>
          <p><strong>Emotion:</strong> {analysis.emotion}</p>
          <p><strong>Keywords:</strong> {analysis.keywords.join(', ')}</p>
          <p><strong>Summary:</strong> {analysis.summary}</p>
        </div>
      )}

      {insights && (
        <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f1f8e9', borderRadius: '8px' }}>
          <h3>Overall Insights</h3>
          <p>Total Entries: {insights.totalEntries}</p>
          <p>Top Emotion: {insights.topEmotion}</p>
          <p>Favorite Ambience: {insights.mostUsedAmbience}</p>
          <p>Recent Keywords: {insights.recentKeywords.join(', ')}</p>
        </div>
      )}

      <hr />

      <h3>Previous Entries</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {entries.map((entry) => (
          <div key={entry.id} style={{ padding: '10px', border: '1px solid #eee', borderRadius: '4px' }}>
            <div style={{ fontSize: '0.8em', color: '#666' }}>{new Date(entry.timestamp).toLocaleString()} | {entry.ambience}</div>
            <p style={{ margin: '5px 0' }}>{entry.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

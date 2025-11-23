import React, { useState } from 'react';
import api from '../services/api';

export default function JournalEditor({ initial = {}, onSaved }) {
  const [title, setTitle] = useState(initial.title || '');
  const [body, setBody] = useState(initial.body || '');
  const [mood, setMood] = useState(initial.mood || 'neutral');
  const [moodScore, setMoodScore] = useState(initial.moodScore ?? 5);
  const [symptoms, setSymptoms] = useState(initial.symptoms || []);
  const [isPrivate, setIsPrivate] = useState(initial.isPrivate ?? true);
  const [saving, setSaving] = useState(false);

  const toggleSymptom = (s) => setSymptoms(prev => prev.includes(s) ? prev.filter(x=>x!==s) : [...prev, s]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = { title, body, mood, moodScore, symptoms, isPrivate };
      const res = initial._id ? await api.put(`/entries/${initial._id}`, payload) : await api.post('/entries', payload);
      onSaved && onSaved(res.data);
      setTitle(''); setBody(''); setSymptoms([]); setIsPrivate(true); setMood('neutral'); setMoodScore(5);
    } catch(e) {
      alert('Save failed');
    } finally { setSaving(false); }
  };

  return (
    <div className="p-4 rounded shadow bg-white">
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Short title (optional)" className="w-full mb-2 p-2 border" />
      <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Write your thoughts..." rows={6} className="w-full mb-2 p-2 border" />
      <div className="flex items-center gap-4 mb-2">
        <label>Mood</label>
        <select value={mood} onChange={e=>setMood(e.target.value)} className="p-1 border">
          <option value="very-negative">Very negative</option>
          <option value="negative">Negative</option>
          <option value="neutral">Neutral</option>
          <option value="positive">Positive</option>
          <option value="very-positive">Very positive</option>
        </select>
        <label>Score</label>
        <input type="range" min="0" max="10" value={moodScore} onChange={e=>setMoodScore(Number(e.target.value))} />
        <span>{moodScore}</span>
      </div>
      <div className="mb-2">
        <label>Symptoms</label>
        <div className="flex gap-2 flex-wrap">
          {['anxiety','insomnia','low-mood','irritability','fatigue'].map(s=>(
            <button type="button" key={s} onClick={()=>toggleSymptom(s)} className={`px-2 py-1 rounded ${symptoms.includes(s) ? 'bg-gray-800 text-white' : 'bg-gray-200'}`}>{s}</button>
          ))}
        </div>
      </div>
      <div className="mb-2">
        <label>
          <input type="checkbox" checked={!isPrivate} onChange={e=>setIsPrivate(!e.target.checked)} /> Share anonymized (help SDG research)
        </label>
      </div>
      <div className="flex gap-2">
        <button onClick={handleSave} disabled={saving} className="px-4 py-2 rounded bg-blue-600 text-white">Save</button>
      </div>
    </div>
  );
}

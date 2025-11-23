import React, { useEffect, useState } from 'react';
import api from '../services/api';
import JournalEditor from '../components/JournalEditor';

export default function JournalPage(){
  const [entries, setEntries] = useState([]);

  const fetchEntries = async ()=>{
    try {
      const res = await api.get('/entries');
      setEntries(res.data);
    } catch(err){ console.error(err); alert('Failed to fetch entries'); }
  };

  useEffect(()=>{ fetchEntries(); }, []);

  const onSaved = (entry) => { fetchEntries(); };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">My Journal</h2>
      <JournalEditor onSaved={onSaved} />
      <div className="mt-6 space-y-4">
        {entries.map(e => (
          <div key={e._id} className="p-3 border rounded">
            <div className="text-sm text-gray-600">{new Date(e.createdAt).toLocaleString()}</div>
            <div className="font-semibold">{e.title}</div>
            <div>{e.body}</div>
            <div className="text-xs text-gray-500">Mood: {e.mood} ({e.moodScore ?? '—'})</div>
          </div>
        ))}
      </div>
    </div>
  );
}

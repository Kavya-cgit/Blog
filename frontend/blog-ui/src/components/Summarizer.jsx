// src/components/Summarizer.jsx
import React, { useState } from 'react';
import { summarizeText } from '../api/summarize';

const Summarizer = () => {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');

  const handleSummarize = async () => {
    if (!text) return;
    const result = await summarizeText(text);
    setSummary(result);
  };

  return (
    <div className="bg-white p-6 shadow rounded-md">
      <h2 className="text-xl font-semibold mb-4">Blog Summarizer</h2>
      <textarea
        placeholder="Paste your blog content here"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full h-32 border p-2 rounded mb-4"
      />
      <button
        onClick={handleSummarize}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Summarize
      </button>
      {summary && (
        <div className="mt-4 p-3 border rounded bg-gray-50">
          <h4 className="font-semibold">Summary:</h4>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
};

export default Summarizer;

// src/components/Analysis.jsx
import React, { useState } from 'react';
import { analyzeText } from '../api/analyze';

const Analysis = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    const res = await analyzeText(text);
    setResult(res);
  };

  return (
    <div className="bg-white p-6 shadow rounded-md">
      <h2 className="text-xl font-semibold mb-4">SEO & Sentiment Analysis</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste content to analyze"
        className="w-full h-32 border p-2 rounded mb-4"
      />
      <button
        onClick={handleAnalyze}
        className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
      >
        Analyze
      </button>
      {result && (
        <div className="mt-4 space-y-2">
          <p><strong>Sentiment:</strong> {result.sentiment}</p>
          <p><strong>Keywords:</strong> {result.keywords.join(', ')}</p>
        </div>
      )}
    </div>
  );
};

export default Analysis;

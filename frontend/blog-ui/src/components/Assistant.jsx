// src/components/Assistant.jsx
import React, { useState } from 'react';
import { chatWithAssistant } from '../api/chat';

const Assistant = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');

  const handleAsk = async () => {
    if (!query) return;
    const result = await chatWithAssistant(query);
    setResponse(result);
  };

  return (
    <div className="bg-white p-6 shadow rounded-md">
      <h2 className="text-xl font-semibold mb-4">AI Writing Assistant</h2>
      <input
        type="text"
        placeholder="Ask something about writing"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border p-2 mb-4 rounded"
      />
      <button
        onClick={handleAsk}
        className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
      >
        Ask
      </button>
      {response && (
        <div className="mt-4 p-3 border rounded bg-gray-50">
          <p>{response}</p>
        </div>
      )}
    </div>
  );
};

export default Assistant;

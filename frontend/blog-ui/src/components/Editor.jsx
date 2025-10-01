// src/components/Editor.jsx
import React, { useState } from 'react';
import { generateBlog } from '../api/generate';

const Editor = () => {
  const [topic, setTopic] = useState('');
  const [generatedBlog, setGeneratedBlog] = useState('');

  const handleGenerate = async () => {
    if (!topic) return;
    const result = await generateBlog(topic);
    setGeneratedBlog(result);
  };

  return (
    <div className="bg-white p-6 shadow rounded-md">
      <h2 className="text-xl font-semibold mb-4">AI Blog Generator</h2>
      <input
        type="text"
        placeholder="Enter blog topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        className="border border-gray-300 p-2 w-full mb-4 rounded"
      />
      <button
        onClick={handleGenerate}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Generate
      </button>
      {generatedBlog && (
        <textarea
          className="mt-4 w-full h-48 border p-2 rounded"
          value={generatedBlog}
          readOnly
        />
      )}
    </div>
  );
};

export default Editor;

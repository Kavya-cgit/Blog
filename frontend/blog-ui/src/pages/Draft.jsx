// src/pages/Drafts.jsx
import React, { useState } from 'react';

const Drafts = () => {
  const [drafts, setDrafts] = useState([
    {
      title: "The Future of AI in Content Creation",
      content: "AI is transforming how we create and consume content..."
    },
    {
      title: "Top 10 SEO Strategies in 2025",
      content: "With Google’s evolving algorithms, staying ahead in SEO is crucial..."
    }
  ]);

  return (
    <div className="bg-white p-6 shadow rounded-md">
      <h2 className="text-2xl font-semibold mb-4">Your Drafts</h2>
      <ul className="space-y-4">
        {drafts.map((draft, index) => (
          <li key={index} className="border p-4 rounded shadow-sm bg-gray-50">
            <h3 className="text-xl font-semibold">{draft.title}</h3>
            <p className="text-gray-600">{draft.content.slice(0, 100)}...</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Drafts;

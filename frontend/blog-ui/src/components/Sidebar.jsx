// src/components/Sidebar.jsx
import React from 'react';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white shadow-md h-screen p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-6">AI Blog Platform</h2>
      <nav className="flex flex-col space-y-4">
        <a href="/dashboard" className="hover:text-blue-500">Dashboard</a>
        <a href="/generate" className="hover:text-blue-500">Generate</a>
        <a href="/summarizer" className="hover:text-blue-500">Summarize</a>
        <a href="/analyze" className="hover:text-blue-500">Analyze</a>
        <a href="/assistant" className="hover:text-blue-500">Assistant</a>
      </nav>
    </aside>
  );
};

export default Sidebar;

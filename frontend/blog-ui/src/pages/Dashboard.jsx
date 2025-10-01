// src/pages/Dashboard.jsx
import React from 'react';
import Editor from '../components/Editor';
import Summarizer from '../components/Summarizer';
import Analysis from '../components/Analysis';
import Assistant from '../components/Assistant';

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold text-gray-800">Dashboard</h1>
      <Editor />
      <Summarizer />
      <Analysis />
      <Assistant />
    </div>
  );
};

export default Dashboard;

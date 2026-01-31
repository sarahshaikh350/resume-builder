import React from 'react';

export default function ResumePreview({ resume }) {
  // Safe fallback
  const safeResume = resume || {
    title: "Sample Resume",
    description: "This is a sample resume description.",
    date: "Jan 2026",
  };

  return (
    <div className="bg-gray-800 text-white p-5 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-2">{safeResume.title}</h2>
      <p className="text-gray-300 mb-2">{safeResume.description}</p>
      <span className="text-gray-400 text-sm">{safeResume.date}</span>
    </div>
  );
}

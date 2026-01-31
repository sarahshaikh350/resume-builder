import React from 'react';

export default function ResumeCard({ resume }) {
  const safeResume = resume || {
    title: "Untitled Resume",
    name: "",
    email: "",
    experience: "No experience yet",
    date: new Date().toLocaleDateString(),
  };

  return (
    <div className="bg-gray-800 shadow-lg rounded-xl p-5 mb-4 hover:shadow-2xl transition-shadow duration-300">
      <h2 className="text-2xl font-bold text-white mb-2">{safeResume.title}</h2>
      {safeResume.name && (
        <p className="text-gray-300 font-medium mb-2">{safeResume.name} • {safeResume.email}</p>
      )}
      <p className="text-gray-400 mb-3">{safeResume.experience}</p>
      <div className="flex justify-between items-center text-gray-400 text-sm">
        <span className="italic">{safeResume.date}</span>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-md font-medium">
          View
        </button>
      </div>
    </div>
  );
}

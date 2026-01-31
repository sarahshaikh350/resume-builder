import React, { useState } from 'react';
import ResumeForm from '../Resume/ResumeForm';
import ResumeCard from '../Resume/ResumeCard';

export default function AddResume() {
  const [resumes, setResumes] = useState([]);


  const handleSave = (data) => {
    setResumes([...resumes, { ...data, date: new Date().toLocaleDateString() }]);
  };

  return (
    <div className="p-6 min-h-screen bg-gray-900">
      <h1 className="text-3xl font-bold text-teal-400 mb-6">Add Resume</h1>
      
 
      <ResumeForm onSave={handleSave} />

   
      <div className="mt-10">
        <h2 className="text-xl text-white mb-4">Saved Resumes</h2>
        {resumes.length === 0 && <p className="text-gray-400">No resumes added yet.</p>}
        {resumes.map((r, i) => (
          <ResumeCard key={i} resume={r} />
        ))}
      </div>
    </div>
  );
}


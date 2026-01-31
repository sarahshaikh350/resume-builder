import { useState } from 'react';
import { Link } from 'react-router-dom';

function Dashboard({ user }) {
  const [resumes, setResumes] = useState([
    { id: 1, title: 'Software Engineer Resume', name: 'John Doe', email: 'john@example.com', experience: '5 years in web development with React, Node.js, and Tailwind CSS.' },
    { id: 2, title: 'Designer Resume', name: 'Jane Smith', email: 'jane@example.com', experience: '3 years in UI/UX design, creating engaging interfaces for web and mobile apps.' },
  ]);

  // Delete resume handler
  const handleDelete = (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this resume?');
    if (confirmed) {
      setResumes(resumes.filter((resume) => resume.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <h2 className="text-3xl font-extrabold mb-6 text-teal-500">Your Resumes</h2>

      {resumes.length === 0 ? (
        <p className="text-gray-400">
          No resumes yet.{' '}
          <Link to="/add-resume" className="text-teal-400 underline hover:text-teal-500">
            Add one!
          </Link>
        </p>
      ) : (
        <div className="w-full max-w-4xl grid gap-6">
          {resumes.map((resume) => (
            <div key={resume.id} className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300">
              {/* Resume Header */}
              <div className="mb-4 border-b pb-3">
                <h3 className="text-2xl font-bold text-gray-800">{resume.name}</h3>
                <p className="text-teal-400 font-semibold">{resume.title}</p>
                <p className="text-gray-500">{resume.email}</p>
              </div>

              {/* Resume Content */}
              <div>
                <h4 className="text-lg font-semibold text-gray-700 mb-1">Experience</h4>
                <p className="text-gray-600">{resume.experience}</p>
              </div>

              {/* Actions */}
              <div className="mt-4 flex space-x-4">
                <Link
                  to={`/edit-resume/${resume.id}`}
                  className="text-teal-500 hover:text-teal-600 font-semibold"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(resume.id)}
                  className="text-red-500 hover:text-red-600 font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ResumeForm from '../components/Resume/ResumeForm';


function EditResume() {
  const { id } = useParams();
  const { resumes, updateResume } = useResumes();
  const navigate = useNavigate();

  const resume = resumes.find(r => r.id === parseInt(id));

  if (!resume) return <p className="text-center mt-20">Resume not found!</p>;

  const [formData, setFormData] = useState(resume);

  const handleSave = (data) => {
    updateResume({ ...formData, ...data });
    navigate('/'); 
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-extrabold mb-6 text-teal-500">Edit Resume</h1>
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-lg p-8">
        <div className="mb-8 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800">{formData.name}</h2>
          <p className="text-gray-600">{formData.email}</p>
          <p className="text-teal-400 font-semibold mt-2">{formData.title}</p>
        </div>
        <ResumeForm onSave={handleSave} initialData={formData} />
      </div>
    </div>
  );
}

export default EditResume;

import { useState } from 'react';
import { useParams } from 'react-router-dom';
import ResumePreview from '../components/Resume/ResumePreview';
import ResumeDownload from '../components/Resume/ResumeDownload';

function ViewResume({ user }) {
  const { id } = useParams();
  // Demo resume data
  const [resume] = useState({
    id: parseInt(id),
    title: 'Software Engineer Resume',
    name: 'John Doe',
    email: 'john@example.com',
    experience: '5 years in web dev',
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-teal-400">View Resume</h1>
      <ResumePreview resume={resume} />
      <div className="mt-4">
        <ResumeDownload resume={resume} />
      </div>
    </div>
  );
}

export default ViewResume;
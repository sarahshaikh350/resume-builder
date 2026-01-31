import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { FaDownload } from 'react-icons/fa';
import ResumePreview from './ResumePreview';

function ResumeDownload({ resume }) {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <div>
      <div style={{ display: 'none' }}>
        <ResumePreview ref={componentRef} resume={resume} />
      </div> <br></br>
      
      <button onClick={handlePrint} className="bg-teal-400 text-gray-900 px-4 py-2 rounded hover:bg-teal-500 inline-flex items-center">
        <FaDownload className="mr-2" /> Download PDF
      </button>
    </div>
  );
}

export default ResumeDownload;
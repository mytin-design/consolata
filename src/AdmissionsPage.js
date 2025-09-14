import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react'; // Importing X icon for closing modal

import rodgers from './images/trrrodgers.jpg'; // Importing Rodgers image
// Placeholder images for officials
const trrrodgers = rodgers;

// Multi-step Application Modal Component
const ApplicationModal = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    studentName: '',
    studentDob: '',
    studentGender: '',
    admissionType: '', // 'boarding' or 'day'
    parentName: '',
    parentRelationship: '',
    parentPhone: '',
    parentEmail: ''
  });

  // Effect to handle Escape key for closing modal
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    } else {
      document.removeEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  // If modal is not open, don't render anything
  if (!isOpen) return null;

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Navigate to the next step
  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  // Navigate to the previous step
  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  // Handle form submission (for the final step)
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send formData to a server here (e.g., PHP backend)
    console.log("Form Submitted:", formData);
    alert('Application submitted successfully! (Check console for data)');
    onClose(); // Close modal after submission
    setCurrentStep(1); // Reset to first step for next time
    setFormData({ // Reset form data
      studentName: '', studentDob: '', studentGender: '', admissionType: '',
      parentName: '', parentRelationship: '', parentPhone: '', parentEmail: ''
    });
  };

  // Render content based on current step
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-cyan-700 mb-4">Step 1: Student Information</h3>
            <div>
              <label htmlFor="studentName" className="block text-gray-700 text-sm font-medium mb-2">Full Name</label>
              <input type="text" id="studentName" name="studentName" value={formData.studentName} onChange={handleChange}
                className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500" required />
            </div>
            <div>
              <label htmlFor="studentDob" className="block text-gray-700 text-sm font-medium mb-2">Date of Birth</label>
              <input type="date" id="studentDob" name="studentDob" value={formData.studentDob} onChange={handleChange}
                className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500" required />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">Gender</label>
              <div className="flex items-center space-x-4">
                <label className="inline-flex items-center">
                  <input type="radio" name="studentGender" value="Male" checked={formData.studentGender === 'Male'} onChange={handleChange}
                    className="form-radio text-cyan-600 focus:ring-cyan-500" />
                  <span className="ml-2 text-gray-800">Male</span>
                </label>
                <label className="inline-flex items-center">
                  <input type="radio" name="studentGender" value="Female" checked={formData.studentGender === 'Female'} onChange={handleChange}
                    className="form-radio text-cyan-600 focus:ring-cyan-500" />
                  <span className="ml-2 text-gray-800">Female</span>
                </label>
              </div>
            </div>
            <div className="flex justify-end">
              <button onClick={nextStep} className="bg-cyan-600 text-white px-6 py-3 rounded-full font-bold hover:bg-cyan-700 transition-colors duration-300 shadow-md">
                Next
              </button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-cyan-700 mb-4">Step 2: Admission Type</h3>
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">Select Admission Type</label>
              <div className="flex flex-col space-y-3">
                <label className="inline-flex items-center bg-gray-100 p-3 rounded-md border border-gray-200 cursor-pointer hover:bg-gray-200 transition-colors">
                  <input type="radio" name="admissionType" value="Boarding" checked={formData.admissionType === 'Boarding'} onChange={handleChange}
                    className="form-radio text-blue-900 focus:ring-blue-900" />
                  <span className="ml-3 text-blue-900 text-lg font-medium">Boarding Scholar</span>
                </label>
                <label className="inline-flex items-center bg-gray-100 p-3 rounded-md border border-gray-200 cursor-pointer hover:bg-gray-200 transition-colors">
                  <input type="radio" name="admissionType" value="Day" checked={formData.admissionType === 'Day'} onChange={handleChange}
                    className="form-radio text-blue-900 focus:ring-blue-900" />
                  <span className="ml-3 text-blue-900 text-lg font-medium">Day Scholar</span>
                </label>
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={prevStep} className="bg-gray-300 text-gray-800 px-6 py-3 rounded-full font-bold hover:bg-gray-400 transition-colors duration-300 shadow-md">
                Back
              </button>
              <button onClick={nextStep} className="bg-cyan-600 text-white px-6 py-3 rounded-full font-bold hover:bg-cyan-700 transition-colors duration-300 shadow-md">
                Next
              </button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-cyan-700 mb-4">Step 3: Parent/Guardian Information</h3>
            <div>
              <label htmlFor="parentName" className="block text-gray-700 text-sm font-medium mb-2">Full Name</label>
              <input type="text" id="parentName" name="parentName" value={formData.parentName} onChange={handleChange}
                className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500" required />
            </div>
            <div>
              <label htmlFor="parentRelationship" className="block text-gray-700 text-sm font-medium mb-2">Relationship to Student</label>
              <input type="text" id="parentRelationship" name="parentRelationship" value={formData.parentRelationship} onChange={handleChange}
                className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500" placeholder="e.g., Mother, Father, Guardian" required />
            </div>
            <div>
              <label htmlFor="parentPhone" className="block text-gray-700 text-sm font-medium mb-2">Phone Number</label>
              <input type="tel" id="parentPhone" name="parentPhone" value={formData.parentPhone} onChange={handleChange}
                className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500" placeholder="e.g., +2547XXXXXXXX" required />
            </div>
            <div>
              <label htmlFor="parentEmail" className="block text-gray-700 text-sm font-medium mb-2">Email Address</label>
              <input type="email" id="parentEmail" name="parentEmail" value={formData.parentEmail} onChange={handleChange}
                className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500" placeholder="e.g., parent@example.com" required />
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={prevStep} className="bg-gray-300 text-gray-800 px-6 py-3 rounded-full font-bold hover:bg-gray-400 transition-colors duration-300 shadow-md">
                Back
              </button>
              <button onClick={nextStep} className="bg-cyan-600 text-white px-6 py-3 rounded-full font-bold hover:bg-cyan-700 transition-colors duration-300 shadow-md">
                Next
              </button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-cyan-700 mb-4">Step 4: Review Your Application</h3>
            <div className="bg-gray-50 p-5 rounded-md border border-gray-200 space-y-2 text-gray-800">
              <p><span className="font-semibold text-blue-900">Student Name:</span> {formData.studentName}</p>
              <p><span className="font-semibold text-blue-900">Date of Birth:</span> {formData.studentDob}</p>
              <p><span className="font-semibold text-blue-900">Gender:</span> {formData.studentGender}</p>
              <p><span className="font-semibold text-blue-900">Admission Type:</span> {formData.admissionType}</p>
              <p><span className="font-semibold text-blue-900">Parent/Guardian Name:</span> {formData.parentName}</p>
              <p><span className="font-semibold text-blue-900">Relationship:</span> {formData.parentRelationship}</p>
              <p><span className="font-semibold text-blue-900">Phone:</span> {formData.parentPhone}</p>
              <p><span className="font-semibold text-blue-900">Email:</span> {formData.parentEmail}</p>
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={prevStep} className="bg-gray-300 text-gray-800 px-6 py-3 rounded-full font-bold hover:bg-gray-400 transition-colors duration-300 shadow-md">
                Back
              </button>
              <button type="submit" onClick={handleSubmit} className="bg-blue-900 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-800 transition-colors duration-300 shadow-md">
                Submit Application
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-950 bg-opacity-75 flex items-center justify-center z-[120] p-4 font-inter animate-fade-in">
      <div className="relative bg-white rounded-lg shadow-2xl p-6 md:p-8 w-full max-w-lg border border-cyan-500 animate-zoom-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 transition-colors duration-200"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Progress Indicator */}
        <div className="mb-6 flex justify-center space-x-2">
          {[1, 2, 3, 4].map(stepNum => (
            <div key={stepNum} className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold transition-all duration-300
              ${currentStep === stepNum ? 'bg-cyan-600' : 'bg-gray-300 text-gray-700'}
              ${currentStep > stepNum ? 'bg-blue-900' : ''}`}
            >
              {stepNum}
            </div>
          ))}
        </div>

        {renderStep()}
      </div>
    </div>
  );
};


const AdmissionsPage = () => {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const publicUrl = process.env.PUBLIC_URL || '';

  const openApplyModal = (e) => {
    e.preventDefault(); // Prevent default link behavior
    setIsApplyModalOpen(true);
  };

  const closeApplyModal = () => {
    setIsApplyModalOpen(false);
  };

  return (
    <div className="bg-white text-blue-900 font-inter min-h-screen pt-24 pb-16">
      {/* Main Start Section */}
      <div className="relative w-full h-64 md:h-80 flex items-center justify-center bg-cover bg-center"
           style={{
             backgroundImage: 'url("https://placehold.co/1200x400/CCE0F0/0A1F44?text=Welcome")', // Placeholder for a banner image
             backgroundAttachment: 'fixed',
           }}>
        <div className="absolute inset-0 bg-blue-900 opacity-60"></div>
        <div className="relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-extrabold italic mb-2 drop-shadow-lg">DEPARTMENT OF ACADEMICS</h2>
          <p className="text-xl md:text-3xl font-semibold uppercase text-cyan-300 drop-shadow-lg">Admissions</p>
        </div>
      </div>

      {/* Admissions Info Section */}
      <div id="adminMain" className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Admissions Criteria & Fee Structure */}
          <div className="lg:col-span-2 bg-gray-50 rounded-lg shadow-lg p-6 md:p-8 border border-gray-200">
            <h2 className="text-3xl font-bold text-blue-900 mb-6 border-b-2 border-cyan-500 pb-3">Admissions Criteria</h2>
            <div className="space-y-8">
              {/* Online Application */}
              <div className="bg-white rounded-md shadow-sm p-5 border border-gray-200">
                <h3 className="text-2xl font-semibold text-cyan-700 mb-4">Apply Online</h3>
                <div className="text-gray-800 space-y-3">
                  <p className="flex items-start">
                    <span className="font-bold mr-2 text-cyan-600">1.</span> Visit our school website <a target="_blank" href="https://www.consolataschoolnyeri.org" className="text-cyan-600 hover:underline ml-1">here.</a>
                  </p>
                  <p className="flex items-start">
                    <span className="font-bold mr-2 text-cyan-600">2.</span> On <a href="#" className="text-cyan-600 hover:underline ml-1">Home</a> page, Click <a href="#" className="text-cyan-600 hover:underline ml-1">Admissions.</a>
                  </p>
                  <p className="flex items-start">
                    <span className="font-bold mr-2 text-cyan-600">3.</span> Choose Online or Offline Application method.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">Online Application</h3>
                  <button onClick={openApplyModal} className="inline-block bg-cyan-600 text-white px-6 py-3 rounded-full text-lg font-bold hover:bg-cyan-700 transition-colors duration-300 shadow-md">
                    Apply Here
                  </button>
                </div>
              </div>

              {/* Offline Application */}
              <div className="bg-white rounded-md shadow-sm p-5 border border-gray-200">
                <h3 className="text-2xl font-semibold text-cyan-700 mb-4">Offline Application</h3>
                <div className="text-gray-800 space-y-3">
                  <p className="flex items-start">
                    <span className="font-bold mr-2 text-cyan-600">1.</span> Visit our Offices at Consolata School - Nyeri.
                  </p>
                  <p className="flex items-start">
                    <span className="font-bold mr-2 text-cyan-600">2.</span> Ask for the Secretary's Office.
                  </p>
                </div>
              </div>
            </div>

            {/* Fee Structure */}
            <div className="mt-10 space-y-8">
              <div className="bg-white rounded-md shadow-sm p-5 border border-gray-200">
                <h2 className="text-2xl font-bold text-blue-900 mb-4 border-b border-gray-300 pb-2">Fee Structure - Primary Section</h2>
                <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
                  <a href={`${publicUrl}/downloads/docs/FeeStructureForPry.pdf`} download="Fee Structure Pry" className="flex-grow text-center md:text-left bg-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-cyan-700 transition-colors duration-300 shadow-md">
                    Download Fee Structure - Primary
                  </a>
                  <a href="tel:0799009363" className="flex-grow text-center md:text-right bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md">
                    Talk to Customer Care
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-md shadow-sm p-5 border border-gray-200">
                <h2 className="text-2xl font-bold text-blue-900 mb-4 border-b border-gray-300 pb-2">Fee Structure - JS Section</h2>
                <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
                  <a href={`${publicUrl}/downloads/docs/FeeStructureForJs.pdf`} download="Fee Structure Js" className="flex-grow text-center md:text-left bg-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-cyan-700 transition-colors duration-300 shadow-md">
                    Download Fee Structure - JS
                  </a>
                  <a href="tel:0799009363" className="flex-grow text-center md:text-right bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md">
                    Talk to Customer Care
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Department of Admissions Officials */}
          <div className="lg:col-span-1 bg-gray-50 rounded-lg shadow-lg p-6 md:p-8 border border-gray-200">
            <h2 className="text-3xl font-bold text-blue-900 mb-6 border-b-2 border-cyan-500 pb-3">Department of Admissions (DOA)</h2>
            <div className="bg-white rounded-md shadow-sm p-5 border border-gray-200 text-center">
              <div className="flex justify-center mb-4">
                <img src={trrrodgers} alt="Dean Admissions Profile" className="w-24 h-24 rounded-full object-cover border-4 border-cyan-400 shadow-md" />
              </div>
              <h3 className="text-xl font-semibold text-blue-900 mb-1">Mr. Rodgers Osano</h3>
              <p className="text-md text-gray-700 mb-4">Dean of Academics</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                The Dean of Academics heads the Department of Admissions. For the past 6 years, he has overseen the affairs of the department, ensuring the smooth flow of entry and leaving of students.
              </p>
              <div className="flex justify-center space-x-4">
                {/* Social media icons - using placeholders/simple text for now */}
                <a href="#" title="Facebook" className="text-gray-600 hover:text-cyan-600 transition-colors duration-200">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.5 6h-2.5v2h2.5l-.5 2h-2v6h-3v-6h-2v-2h2V7c0-1.657 1.343-3 3-3h2.5v2z"/></svg>
                </a>
                <a href="#" title="Twitter" className="text-gray-600 hover:text-cyan-600 transition-colors duration-200">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm5.729 6.224a5.994 5.994 0 01-1.745.474 2.996 2.996 0 001.312-1.684c-.6.357-1.267.616-1.977.756a2.997 2.997 0 00-5.114 2.115c0 .235.025.467.075.69a8.544 8.544 0 01-6.223-3.153 2.997 2.997 0 00.925 3.992c-.482-.016-.935-.148-1.332-.368v.041c0 1.636 1.164 2.997 2.698 3.309a3 3 0 01-1.353.051c.427 1.33 1.666 2.301 3.13 2.327a5.994 5.994 0 01-3.714 1.282c-.242 0-.482-.014-.72-.042a8.508 8.508 0 004.606 1.356c5.525 0 9.589-4.757 9.589-8.995 0-.137-.003-.274-.01-.41a6.837 6.837 0 001.69-1.758z"/></svg>
                </a>
                <a href="#" title="Instagram" className="text-gray-600 hover:text-cyan-600 transition-colors duration-200">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.5 1.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM12 7c-2.757 0-5 2.243-5 5s2.243 5 5 5 5-2.243 5-5-2.243-5-5-5zm0 2c1.654 0 3 1.346 3 3s-1.346 3-3 3-3-1.346-3-3 1.346-3 3-3z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Render the new Application Modal */}
      <ApplicationModal isOpen={isApplyModalOpen} onClose={closeApplyModal} />

      {/* Add some simple animations for modal */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoom-in {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        .animate-zoom-in { animation: zoom-in 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default AdmissionsPage;

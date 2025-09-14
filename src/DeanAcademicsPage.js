import React, { useState } from 'react';
import { UserPlus, Wallet, Book, ClipboardList, LayoutGrid, ShieldCheck, Download, ExternalLink, CalendarDays, XCircle, CheckCircle, X } from 'lucide-react'; // Importing icons, including 'X' for modal close

import rodgers from './images/trrrodgers.jpg'; // Importing Dean Rodgers image
import angel from './images/trangela.jpg'; // Importing Dean Angela image
// Modal component for Admission Form
const AdmissionModal = ({ isOpen, onClose }) => {
  const [admissionStep, setAdmissionStep] = useState(1);
  const [admissionFormData, setAdmissionFormData] = useState({
    studentName: '',
    studentAge: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    interviewDate: '',
    interviewTime: ''
  });
  const [submissionMessage, setSubmissionMessage] = useState(null); // State for form submission feedback message

  // Reset form and message when modal is opened or closed
  React.useEffect(() => {
    if (isOpen) {
      setAdmissionStep(1);
      setAdmissionFormData({
        studentName: '',
        studentAge: '',
        parentName: '',
        parentEmail: '',
        parentPhone: '',
        interviewDate: '',
        interviewTime: ''
      });
      setSubmissionMessage(null);
    }
  }, [isOpen]);

  // Handle Admission form input change
  const handleAdmissionChange = (e) => {
    const { name, value } = e.target;
    setAdmissionFormData(prevData => ({ ...prevData, [name]: value }));
  };

  // Handle Admission form next step
  const nextAdmissionStep = () => {
    setAdmissionStep(prevStep => prevStep + 1);
  };

  // Handle Admission form previous step
  const prevAdmissionStep = () => {
    setAdmissionStep(prevStep => prevStep - 1);
  };

  // Handle Admission form submission
  const submitAdmissionForm = (e) => {
    e.preventDefault();
    console.log('Admission Form Submitted:', admissionFormData);
    // Simulate API call success/failure
    const success = Math.random() > 0.1; // 90% chance of success for demo

    if (success) {
      setSubmissionMessage({ type: 'success', text: 'Interview booked successfully! We will contact you shortly.' });
      // Close modal after a short delay
      setTimeout(() => {
        onClose(); // Call the onClose function passed from parent to close modal
      }, 3000); // Close after 3 seconds
    } else {
      setSubmissionMessage({ type: 'error', text: 'Failed to book interview. Please try again later.' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4 overflow-y-auto">
      <div className="relative bg-white rounded-xl shadow-2xl p-6 md:p-8 w-full max-w-lg transform transition-all duration-300 scale-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors duration-200"
          aria-label="Close"
        >
          <X className="h-6 w-6" />
        </button>
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Book Your Interview</h3>

        {submissionMessage && (
          <div className={`p-3 mb-4 rounded-md flex items-center gap-2 ${
            submissionMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {submissionMessage.type === 'success' ? <CheckCircle className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
            <p className="text-sm">{submissionMessage.text}</p>
          </div>
        )}

        <form onSubmit={submitAdmissionForm} className="space-y-4">
          {admissionStep === 1 && (
            <>
              <h5 className="text-lg font-semibold text-gray-800">Step 1: Student Information</h5>
              <div>
                <label htmlFor="studentName" className="block text-sm font-medium text-gray-700">Student's Full Name</label>
                <input
                  type="text"
                  id="studentName"
                  name="studentName"
                  value={admissionFormData.studentName}
                  onChange={handleAdmissionChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  required
                />
              </div>
              <div>
                <label htmlFor="studentAge" className="block text-sm font-medium text-gray-700">Student's Age</label>
                <input
                  type="number"
                  id="studentAge"
                  name="studentAge"
                  value={admissionFormData.studentAge}
                  onChange={handleAdmissionChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  required
                />
              </div>
              <button
                type="button"
                onClick={nextAdmissionStep}
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors duration-200 shadow-md"
              >
                Next
              </button>
            </>
          )}

          {admissionStep === 2 && (
            <>
              <h5 className="text-lg font-semibold text-gray-800">Step 2: Parent/Guardian Information</h5>
              <div>
                <label htmlFor="parentName" className="block text-sm font-medium text-gray-700">Parent/Guardian Name</label>
                <input
                  type="text"
                  id="parentName"
                  name="parentName"
                  value={admissionFormData.parentName}
                  onChange={handleAdmissionChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  required
                />
              </div>
              <div>
                <label htmlFor="parentEmail" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input
                  type="email"
                  id="parentEmail"
                  name="parentEmail"
                  value={admissionFormData.parentEmail}
                  onChange={handleAdmissionChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  required
                />
              </div>
              <div>
                <label htmlFor="parentPhone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  id="parentPhone"
                  name="parentPhone"
                  value={admissionFormData.parentPhone}
                  onChange={handleAdmissionChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  required
                />
              </div>
              <div className="flex justify-between gap-2">
                <button
                  type="button"
                  onClick={prevAdmissionStep}
                  className="w-1/2 bg-gray-300 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors duration-200 shadow-md"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={nextAdmissionStep}
                  className="w-1/2 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors duration-200 shadow-md"
                >
                  Next
                </button>
              </div>
            </>
          )}

          {admissionStep === 3 && (
            <>
              <h5 className="text-lg font-semibold text-gray-800">Step 3: Book Interview</h5>
              <div>
                <label htmlFor="interviewDate" className="block text-sm font-medium text-gray-700">Preferred Date</label>
                <input
                  type="date"
                  id="interviewDate"
                  name="interviewDate"
                  value={admissionFormData.interviewDate}
                  onChange={handleAdmissionChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  required
                />
              </div>
              <div>
                <label htmlFor="interviewTime" className="block text-sm font-medium text-gray-700">Preferred Time</label>
                <input
                  type="time"
                  id="interviewTime"
                  name="interviewTime"
                  value={admissionFormData.interviewTime}
                  onChange={handleAdmissionChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  required
                />
              </div>
              <div className="flex justify-between gap-2">
                <button
                  type="button"
                  onClick={prevAdmissionStep}
                  className="w-1/2 bg-gray-300 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors duration-200 shadow-md"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors duration-200 shadow-md"
                >
                  Book Interview
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};


// Main App component
const App = () => {
  // State to manage the active service for the accordion-like functionality
  const [activeService, setActiveService] = useState(null);
  // State to manage modal visibility
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);

  // Function to toggle the active service accordion
  const toggleService = (serviceName) => {
    setActiveService(activeService === serviceName ? null : serviceName);
  };

  // Define the services and their content
  const services = [
    {
      name: 'Fee Structures',
      icon: <Wallet className="h-6 w-6 text-teal-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Download the latest fee structures for both boarding and day scholars below.
          </p>
          <div className="flex flex-col md:flex-row gap-4">
            <a
              href="https://placehold.co/300x150/065F46/FFFFFF?text=Boarding+Fees.pdf" // Placeholder download link
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-teal-600 text-white py-3 px-6 rounded-md hover:bg-teal-700 transition-colors duration-200 shadow-lg flex-grow"
            >
              <Download className="h-5 w-5" /> Download Boarding Fees
            </a>
            <a
              href="https://placehold.co/300x150/065F46/FFFFFF?text=Day+Scholar+Fees.pdf" // Placeholder download link
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-teal-600 text-white py-3 px-6 rounded-md hover:bg-teal-700 transition-colors duration-200 shadow-lg flex-grow"
            >
              <Download className="h-5 w-5" /> Download Day Scholar Fees
            </a>
          </div>
        </div>
      ),
    },
    {
      name: 'Marks and Exams',
      icon: <ClipboardList className="h-6 w-6 text-orange-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Access student progress reports, examination timetables, and academic performance analysis through our dedicated student/parent portal.
          </p>
          <a
            href="https://placehold.co/300x150/EA580C/FFFFFF?text=Student+Portal" // Placeholder link
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-orange-600 text-white py-3 px-6 rounded-md hover:bg-orange-700 transition-colors duration-200 shadow-lg"
          >
            <ExternalLink className="h-5 w-5" /> Access Student/Parent Portal
          </a>
          <p className="text-sm text-gray-500 mt-4 flex items-center gap-1">
            <CalendarDays className="h-4 w-4" />
            Next Exam Session: November 2025
          </p>
        </div>
      ),
    },
    {
      name: 'Official Books',
      icon: <Book className="h-6 w-6 text-purple-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Below is the list of prescribed textbooks and supplementary reading materials for both Primary and Junior Secondary sections.
          </p>
          <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Section
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Subject
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Book Title
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Author
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {/* Primary Books */}
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Primary</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">English</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Primary English Reader Book 6</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">J. Smith</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Primary</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Math</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">New Primary Math Book 6</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">A. Khan</td>
                </tr>
                {/* Junior Secondary Books */}
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Junior Secondary</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Science</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Integrated Science Form 1</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">P. Johnson</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Junior Secondary</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">History</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">History of Kenya Book 1</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">M. Davis</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
    {
      name: 'Curriculum Designs',
      icon: <LayoutGrid className="h-6 w-6 text-green-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Explore the detailed curriculum designs for all subjects taught in Primary and Junior Secondary Schools, aligned with the national education framework.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Primary School Curriculum Overview</li>
            <li>Junior Secondary School Curriculum Breakdown (Grade 7 & 8)</li>
            <li>Subject-specific syllabi and learning objectives</li>
          </ul>
          <a
            href="https://placehold.co/300x150/10B981/FFFFFF?text=Curriculum+Guide.pdf" // Placeholder download link
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 text-white py-3 px-6 rounded-md hover:bg-green-700 transition-colors duration-200 shadow-lg"
          >
            <Download className="h-5 w-5" /> Download Curriculum Guide
          </a>
        </div>
      ),
    },
    {
      name: 'Teaching Codes of Conduct',
      icon: <ShieldCheck className="h-6 w-6 text-red-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Our teaching staff adheres to a strict code of conduct to ensure a safe, respectful, and effective learning environment for all students.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Professionalism and Integrity</li>
            <li>Respect for Diversity</li>
            <li>Commitment to Student Well-being</li>
            <li>Fairness and Equity</li>
            <li>Continuous Professional Development</li>
          </ul>
          <a
            href="https://placehold.co/300x150/EF4444/FFFFFF?text=Code+of+Conduct.pdf" // Placeholder download link
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-red-600 text-white py-3 px-6 rounded-md hover:bg-red-700 transition-colors duration-200 shadow-lg"
          >
            <Download className="h-5 w-5" /> View Full Code of Conduct
          </a>
        </div>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 font-inter antialiased">
      {/* Hero Section - Academics Banner */}
      <div
        className="relative h-64 md:h-80 lg:h-96 flex items-center justify-center bg-cover bg-center rounded-b-xl shadow-lg"
        style={{ backgroundImage: 'url(https://placehold.co/1200x400/1E3A8A/FFFFFF?text=ACADEMICS)' }} // Placeholder for background image
      >
        <div className="text-center bg-black bg-opacity-50 p-6 rounded-lg">
          <h2 className="text-4xl md:text-5xl lg:text-6xl italic font-bold text-white mb-2">ACADEMICS</h2>
          <p className="text-xl md:text-2xl lg:text-3xl uppercase font-semibold text-white">Department of Primary &amp; Junior Secondary Schools</p>
        </div>
      </div>

      {/* About Us Info Section */}
      <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20 flex flex-col lg:flex-row gap-10">
        {/* Left Column - Information */}
        <div className="lg:w-1/2 p-6 bg-white rounded-xl shadow-md space-y-6">
          <div className="space-y-4">
            <p className="text-2xl font-bold text-blue-800">Deans Of Academics</p>
            <p className="text-gray-700 leading-relaxed">Consolata School - Nyeri (Primary &amp; JS) dean of academics oversees all matters regarding student academics.</p>
          </div>

          <div className="space-y-4">
            <p className="text-2xl font-bold text-blue-800">Objectives</p>
            <p className="text-gray-700 leading-relaxed">To ensure a good flow of academic affairs in the institution.</p>
          </div>

          <div className="space-y-4">
            <p className="text-2xl font-bold text-blue-800">Responsibilities</p>
            <p className="text-gray-700 leading-relaxed">To offer guidance and direction in matters, academics.</p>
          </div>

          <div className="space-y-4">
            <p className="text-2xl font-bold text-blue-800">Core Values</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Integrity</li>
              <li>Discipline</li>
              <li>Faith</li>
              <li>Hard-Work</li>
            </ul>
          </div>
        </div>

        {/* Right Column - Dean Photos */}
        <div className="lg:w-1/2 p-6 bg-white rounded-xl shadow-md flex flex-col justify-center items-center gap-8 md:flex-row lg:flex-col">
          {/* Dean Rodgers */}
          <div className="relative w-full max-w-sm md:w-1/2 lg:w-full bg-blue-50 border border-blue-200 rounded-lg overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img
              src={rodgers}
              alt="Dean Academics (Primary)"
              className="w-full h-auto object-cover rounded-t-lg"
              onError={(e) => { e.target.onerror = null; e.target.src = {rodgers}; }}
            />
            <div className="p-4 bg-blue-100 rounded-b-lg">
              <p className="text-xl font-semibold text-blue-900">Mr. Rodgers</p>
              <p className="text-sm text-blue-700 mt-1">Dean Academics (JS), Consolata School - (Primary &amp; JS).</p>
            </div>
          </div>

          {/* Dean Angela */}
          <div className="relative w-full max-w-sm md:w-1/2 lg:w-full bg-green-50 border border-green-200 rounded-lg overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img
              src={angel}
              alt="Dean Academics (JS), CPS"
              className="w-full h-auto object-cover rounded-t-lg"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x400/6B7280/FFFFFF?text=Image+Unavailable'; }}
            />
            <div className="p-4 bg-green-100 rounded-b-lg">
              <p className="text-xl font-semibold text-green-900">Md. Angela</p>
              <p className="text-sm text-green-700 mt-1">Dean Academics (PRY), Consolata School-Nyeri.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
        <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">Services Provided by the Academics Office</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Admission Button - Opens Modal */}
          <div
            className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 flex flex-col items-center justify-center text-center"
            onClick={() => setIsAdmissionModalOpen(true)}
          >
            <UserPlus className="h-12 w-12 text-indigo-500 mb-4" />
            <h4 className="text-xl font-semibold text-gray-900">Admission</h4>
            <p className="text-gray-600 text-sm mt-2">Apply or book an interview for your child.</p>
          </div>

          {/* Other services remain as accordions */}
          {services.map((service) => (
            <div
              key={service.name}
              className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1"
              onClick={() => toggleService(service.name)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {service.icon}
                  <h4 className="text-xl font-semibold text-gray-900">{service.name}</h4>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-600 transform transition-transform duration-300 ${
                    activeService === service.name ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  activeService === service.name ? 'max-h-screen opacity-100 pt-4 border-t border-gray-200' : 'max-h-0 opacity-0'
                }`}
              >
                {service.content}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Admission Modal */}
      <AdmissionModal isOpen={isAdmissionModalOpen} onClose={() => setIsAdmissionModalOpen(false)} />
    </main>
  );
};

export default App;

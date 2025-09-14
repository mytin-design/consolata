import React, { useState } from 'react';
import trcate from './images/trcatherine.jpg';
import rodgers from './images/trrrodgers.jpg';
// Admissions Page Component
const AdmissionsPage = ({ onBack }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl text-center max-w-2xl w-full border border-gray-200">
        <h2 className="text-4xl font-extrabold text-indigo-700 mb-6">Admissions Information</h2>
        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          Thank you for your interest in Consolata School's Junior Secondary Section.
          Our admissions process is designed to be straightforward and welcoming.
          Please contact our admissions office for detailed information on application requirements,
          deadlines, and school tours. We look forward to welcoming you to our community!
        </p>
        <div className="space-y-4">
          <p className="text-md text-gray-600">
            Email: <a href="mailto:adnconsolataps@gmail.com" className="text-blue-600 hover:underline">adnconsolataps@gmail.com</a>
          </p>
          <p className="text-md text-gray-600">
            Phone: <a href="tel:+254719444041" className="text-blue-600 hover:underline">+254 719444041</a>
          </p>
        </div>
        <button
          onClick={onBack}
          className="mt-10 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
          Back to Junior Secondary
        </button>
      </div>
    </div>
  );
};


// Junior Secondary Section Component
const JuniorSecondaryPage = ({ onJoinClick }) => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Department Header Section */}
      <div className="relative w-full h-80 bg-cover bg-center flex items-center justify-center p-4"
           style={{ backgroundImage: "url('https://placehold.co/1200x320/F0F0F0/222222?text=Department+Background')" }}>
        <div className="text-center text-white bg-black bg-opacity-50 p-6 rounded-lg shadow-lg">
          <h2 className="text-4xl md:text-5xl italic font-bold mb-2">DEPARTMENT OF ACADEMICS</h2>
          <p className="text-xl md:text-2xl uppercase font-semibold">Junior Secondary Section</p>
        </div>
      </div>

      {/* About Us Info Section */}
      <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-8">
        {/* Left Column: Objectives and Core Values */}
        <div className="flex-1 bg-white p-8 rounded-lg shadow-xl border border-gray-200">
          <div className="space-y-6">
            <p className="text-3xl font-extrabold text-indigo-700">Junior Secondary School</p>
            <p className="text-lg text-gray-700">Grade 7 to Grade 9</p>

            <p className="text-3xl font-extrabold text-indigo-700 mt-8">Objectives</p>
            <p className="text-lg text-gray-700 leading-relaxed">To promote self-exploration and foster a lifelong love for learning.</p>

            <p className="text-3xl font-extrabold text-indigo-700 mt-8">Core Values</p>
            <ul className="list-disc list-inside text-lg text-gray-700 space-y-2">
              <li>Integrity: Upholding honesty and strong moral principles.</li>
              <li>Charity: Practicing kindness and generosity towards others.</li>
              <li>Faith: Fostering spiritual growth and belief.</li>
              <li>Environmentalism: Promoting responsibility towards nature and sustainability.</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Officials */}
        <div className="flex-1 flex flex-col gap-8">
          {/* Deputy Head (JS) */}
          <div className="relative bg-white rounded-lg shadow-xl overflow-hidden group border border-gray-200">
            <img
              src={trcate}
              alt="Deputy (js), CPS"
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/D0D0D0/333333?text=Image+Unavailable'; }}
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-4 text-white">
              <p className="text-2xl font-bold">Md. Catherine</p>
              <p className="text-md opacity-90">Deputy Head (JS), Consolata School - Nyeri.</p>
            </div>
          </div>

          {/* Dean Academics (JS) */}
          <div className="relative bg-white rounded-lg shadow-xl overflow-hidden group border border-gray-200">
            <img
              src={rodgers}
              alt="Dean Academics (Js)"
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/D0D0D0/333333?text=Image+Unavailable'; }}
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-4 text-white">
              <p className="text-2xl font-bold">Mr. Rodgers</p>
              <p className="text-md opacity-90">Dean Academics (JS), Consolata School - (Primary & JS).</p>
            </div>
          </div>
        </div>
      </div>

      {/* Junior Secondary Highlights Section */}
      <div className="bg-indigo-700 text-white py-10 text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold">Junior Secondary Highlights</h1>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Introduction to Highlights */}
        <div className="bg-white p-8 rounded-lg shadow-xl mb-12 border border-gray-200">
          <h2 className="text-4xl font-extrabold text-indigo-700 mb-4">Inspiring the Next Generation</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our junior secondary students are thriving in an environment that nurtures academic excellence
            and personal growth. From interactive classes to hands-on lab sessions and outdoor learning experiences,
            we ensure every student has the tools to succeed.
          </p>
          {/* Join Us Button */}
          <div className="mt-8 text-center">
            <button
              onClick={onJoinClick}
              className="px-8 py-4 bg-green-600 text-white font-bold text-xl rounded-full shadow-lg hover:bg-green-700 transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
            >
              Join Us!
            </button>
          </div>
        </div>

        {/* Gallery of Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Gallery Item 1 */}
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 group transition-transform hover:scale-105 duration-300">
            <img
              src="https://placehold.co/600x400/E0E0E0/444444?text=Science+Class"
              alt="Students in Science Class"
              className="w-full h-56 object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/E0E0E0/444444?text=Image+Unavailable'; }}
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">Engaging Science Classes</h3>
              <p className="text-gray-700">Students actively participating in experiments and discussions.</p>
            </div>
          </div>

          {/* Gallery Item 2 */}
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 group transition-transform hover:scale-105 duration-300">
            <img
              src="https://placehold.co/600x400/E0E0E0/444444?text=Modern+Laboratories"
              alt="Modern Laboratories"
              className="w-full h-56 object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/E0E0E0/444444?text=Image+Unavailable'; }}
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">Modern Laboratories</h3>
              <p className="text-gray-700">State-of-the-art facilities for practical learning and exploration.</p>
            </div>
          </div>

          {/* Gallery Item 3 */}
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 group transition-transform hover:scale-105 duration-300">
            <img
              src="https://placehold.co/600x400/E0E0E0/444444?text=Computer+Lab"
              alt="Computer Lab"
              className="w-full h-56 object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/E0E0E0/444444?text=Image+Unavailable'; }}
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">Technology in Action</h3>
              <p className="text-gray-700">Advanced computer labs for coding, research, and projects.</p>
            </div>
          </div>

          {/* Gallery Item 4 */}
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 group transition-transform hover:scale-105 duration-300">
            <img
              src="https://placehold.co/600x400/E0E0E0/444444?text=Outdoor+Learning"
              alt="Field Activities"
              className="w-full h-56 object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/E0E0E0/444444?text=Image+Unavailable'; }}
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">Outdoor Learning</h3>
              <p className="text-gray-700">Interactive field activities that foster teamwork and curiosity.</p>
            </div>
          </div>

          {/* Gallery Item 5 */}
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 group transition-transform hover:scale-105 duration-300">
            <img
              src="https://placehold.co/600x400/E0E0E0/444444?text=Art+and+Creativity"
              alt="Art and Creativity"
              className="w-full h-56 object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/E0E0E0/444444?text=Image+Unavailable'; }}
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">Art and Creativity</h3>
              <p className="text-gray-700">Exploring creativity through hands-on art and design projects.</p>
            </div>
          </div>

          {/* Gallery Item 6 */}
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 group transition-transform hover:scale-105 duration-300">
            <img
              src="https://placehold.co/600x400/E0E0E0/444444?text=Physical+Education"
              alt="Physical Education"
              className="w-full h-56 object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/E0E0E0/444444?text=Image+Unavailable'; }}
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">Physical Education</h3>
              <p className="text-gray-700">Encouraging a healthy lifestyle through sports and physical activities.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};


// Main App component (handles routing simulation)
const App = () => {
  const [showAdmissions, setShowAdmissions] = useState(false);

  const handleJoinClick = () => {
    setShowAdmissions(true);
  };

  const handleBackClick = () => {
    setShowAdmissions(false);
  };

  return (
    <div className="font-inter antialiased">
      {showAdmissions ? (
        <AdmissionsPage onBack={handleBackClick} />
      ) : (
        <JuniorSecondaryPage onJoinClick={handleJoinClick} />
      )}
    </div>
  );
};

export default App;

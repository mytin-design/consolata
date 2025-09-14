import React from 'react';
import trrodgers from './images/trrrodgers.jpg'; // Importing the Dean's image
function App() {
  const galleryImages = [
    { id: 1, src: "https://placehold.co/600x400/87CEEB/ffffff?text=Science+Fair+2024", alt: "Students presenting at the Annual Science Fair 2024" },
    { id: 2, src: "https://placehold.co/600x400/90EE90/ffffff?text=Parents+Day+Performances", alt: "Parents enjoying student performances on Parents' Day" },
    { id: 3, src: "https://placehold.co/600x400/FFD700/ffffff?text=Sports+Day+Winners", alt: "Students celebrating during Sports Day athletic events" },
    { id: 4, src: "https://placehold.co/600x400/FF6347/ffffff?text=Field+Trip+Exploration", alt: "Primary students on an educational field trip" },
    { id: 5, src: "https://placehold.co/600x400/4682B4/ffffff?text=Art+Exhibition+Showcase", alt: "Children's artwork displayed at the school exhibition" },
    { id: 6, src: "https://placehold.co/600x400/DA70D6/ffffff?text=Reading+Club+Session", alt: "Students engaged in a reading club session" },
    { id: 7, src: "https://placehold.co/600x400/FFA07A/ffffff?text=Music+Recital+Practice", alt: "Students practicing instruments for a music recital" },
    { id: 8, src: "https://placehold.co/600x400/20B2AA/ffffff?text=Coding+Class+Fun", alt: "Primary students learning coding in a computer lab" },
  ];

  return (
    <main className="min-h-screen bg-gray-50 font-inter antialiased">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-700 to-indigo-900 text-white py-20 md:py-32 overflow-hidden rounded-b-lg shadow-lg">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold italic mb-4 drop-shadow-md">DEPARTMENT OF ACADEMICS</h1>
          <p className="text-xl md:text-3xl uppercase font-semibold tracking-wide">Primary Section</p>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto opacity-90">Fostering young minds for a brighter future.</p>
        </div>
      </div>

      {/* Main Content Area (About & Dean's Message) */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* About Section */}
          <section className="lg:col-span-2 bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-3xl font-bold text-blue-800 mb-6 pb-2 border-b-2 border-blue-200">About Our Primary School</h2>

            <div className="mb-8">
              <p className="text-2xl font-semibold text-gray-800 mb-2">Grade Levels</p>
              <p className="text-gray-700 leading-relaxed">Our primary section caters to students from <span className="font-bold text-blue-600">Grade 1 to Grade 6</span>, providing a foundational and holistic learning experience.</p>
            </div>

            <div className="mb-8">
              <p className="text-2xl font-semibold text-gray-800 mb-2">Academic Objectives</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>To promote interactive and engaging learning methodologies.</li>
                <li>To foster socialization and collaborative skills among students.</li>
                <li>To develop critical thinking and problem-solving abilities.</li>
                <li>To instill a strong sense of discipline and responsibility.</li>
              </ul>
            </div>

            <div className="mb-8">
              <p className="text-2xl font-semibold text-gray-800 mb-2">Key Roles & Responsibilities</p>
              <p className="text-gray-700 leading-relaxed">The Primary Academics Department oversees all academic and co-curricular activities, ensuring a balanced and enriching environment for every student.</p>
            </div>

            <div className="mb-8">
              <p className="text-2xl font-semibold text-gray-800 mb-2">Core Values</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li className="font-medium">Integrity: Upholding honesty and strong moral principles.</li>
                <li className="font-medium">Charity: Encouraging kindness and generosity towards others.</li>
                <li className="font-medium">Faith: Nurturing spiritual growth and a sense of purpose.</li>
                <li className="font-medium">Environmentalism: Promoting awareness and responsibility for our planet.</li>
              </ul>
            </div>
          </section>

          {/* Sidebar - Dean's Message */}
          <aside className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col space-y-8">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-800 mb-4 border-b-2 border-blue-200 pb-2">Dean's Message</p>
              <img
                src={trrodgers}
                alt="Dean Academics (Primary)"
                className="w-40 h-40 object-cover rounded-full mx-auto mb-4 shadow-md border-4 border-blue-200"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x400/222222/cccccc?text=Image+Error"; }}
              />
              <p className="text-xl font-semibold text-gray-900">Mr. Rodgers</p>
              <p className="text-sm text-gray-600 mb-4">Dean Academics | Consolata School - (Primary & JS)</p>
              <p className="text-gray-700 text-sm italic">"We are committed to providing a nurturing environment where every child can discover their potential and flourish academically and personally."</p>
            </div>
          </aside>
        </div>

        {/* Academic Streams Section */}
        <section className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 mt-10">
          <h2 className="text-3xl font-bold text-blue-800 mb-6 pb-2 border-b-2 border-blue-200">Academic Streams</h2>
          <p className="text-gray-700 mb-4">Students are grouped into manageable class sizes to ensure personalized attention. Currently, we offer two main streams per grade:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li className="font-medium">Stream A: Focus on comprehensive curriculum delivery.</li>
            <li className="font-medium">Stream B: Emphasizes project-based learning and practical application.</li>
          </ul>
          <p className="text-sm text-gray-600 mt-2">Class assignments are based on a balanced approach considering student needs and teacher-student ratios.</p>
        </section>

        {/* Upcoming Events Section */}
        <section className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 mt-10">
          <h2 className="text-3xl font-bold text-blue-800 mb-6 pb-2 border-b-2 border-blue-200">Upcoming Events</h2>
          <ul className="text-gray-700 space-y-3">
            <li>
              <span className="font-bold">July 15, 2025:</span> Annual Science Fair - <span className="text-sm text-gray-600">Showcasing student innovations.</span>
            </li>
            <li>
              <span className="font-bold">August 20, 2025:</span> Parents' Day - <span className="text-sm text-gray-600">Interactive sessions and student performances.</span>
            </li>
            <li>
              <span className="font-bold">September 10, 2025:</span> Sports Day - <span className="text-sm text-gray-600">Inter-house competitions and athletic events.</span>
            </li>
          </ul>
          <p className="text-sm text-gray-600 mt-4">Stay tuned to our school calendar for more details and event updates!</p>
        </section>

        {/* How to Join Section */}
        <section className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 mt-10">
          <h2 className="text-3xl font-bold text-blue-800 mb-6 pb-2 border-b-2 border-blue-200">How to Join Our School</h2>
          <p className="text-gray-700 mb-4">Joining the Consolata School family is a simple process:</p>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li><span className="font-bold">Inquire:</span> Contact our admissions office via phone or email for initial information and prospectus.</li>
            <li><span className="font-bold">Visit:</span> Schedule a school tour to experience our facilities and environment firsthand.</li>
            <li><span className="font-bold">Apply:</span> Complete the application form available on our website or at the admissions office.</li>
            <li><span className="font-bold">Assessment:</span> Prospective students may undergo a brief assessment to determine their readiness for their respective grade level.</li>
            <li><span className="font-bold">Enroll:</span> Upon successful admission, complete the enrollment process and prepare for an exciting journey with us!</li>
          </ol>
          <p className="text-sm text-gray-600 mt-4">For detailed admissions criteria and important dates, please visit the Admissions section of our official website or contact us directly.</p>
        </section>

        {/* Gallery Section */}
        <section className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 mt-10">
          <h2 className="text-3xl font-bold text-blue-800 mb-6 pb-2 border-b-2 border-blue-200">Our Gallery: Glimpses of Past Events</h2>
          <p className="text-gray-700 mb-6">Explore moments from our vibrant school life, showcasing student achievements, events, and daily activities.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryImages.map((image) => (
              <div key={image.id} className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-48 object-cover rounded-t-lg"
                  onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/cccccc/333333?text=Image+Error"; }}
                />
                <div className="p-4 bg-gray-50 text-center rounded-b-lg">
                  <p className="text-sm font-semibold text-gray-800">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}

export default App;

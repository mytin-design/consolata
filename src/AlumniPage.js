import React, { useState } from 'react';
import director from './images/newDirectorSteve.jpg';
import hoi from './images/hoi.jpg';
import hod from './images/den.png';
const Alumni = () => {
  const [showModal, setShowModal] = useState(false); // State to control modal visibility

  const alumniMessages = [
    {
      name: 'Dr. Stella Mwangi (Class of 1998)',
      message: "Consolata Primary School laid the foundation for my career in medicine. The dedicated teachers and supportive environment fostered a love for learning that has stayed with me. Forever grateful!",
    },
    {
      name: 'Eng. David Kimani (Class of 2005)',
      message: "The values instilled in me at CPS-Nyeri — integrity, hard work, and community — have been crucial to my success as an engineer. It's a privilege to be part of such a vibrant alumni network.",
    },
    {
      name: 'Ms. Sarah Chege (Class of 2010)',
      message: "I cherish the memories and friendships made at Consolata. The mentorship I received from my teachers truly shaped my path. It's wonderful to see the school continue to thrive.",
    },
  ];

  const upcomingEvents = [
    {
      event: 'Annual Alumni Dinner',
      date: 'November 15, 2025',
      time: '6:00 PM EAT',
      location: 'School Auditorium',
      description: 'A night of reunion, networking, and celebrating our shared history.',
    },
    {
      event: 'Mentorship Workshop',
      date: 'February 20, 2026',
      time: '9:00 AM EAT',
      location: 'School Library',
      description: 'Alumni sharing career insights and guidance with current students.',
    },
    {
      event: 'Alumni Sports Day',
      date: 'April 10, 2026',
      time: '10:00 AM EAT',
      location: 'School Grounds',
      description: 'Friendly competitions and team building for alumni.',
    },
  ];

  const pastEvents = [
    {
      event: 'Tree Planting Initiative',
      date: 'April 22, 2024',
      description: 'Alumni and students planted over 500 trees on school grounds.',
    },
    {
      event: 'Career Day',
      date: 'March 10, 2024',
      description: 'Various alumni shared their professional journeys with senior students.',
    },
    {
      event: 'Alumni Mentorship Launch',
      date: 'January 15, 2024',
      description: 'Official launch of the alumni mentorship program with initial pairings.',
    },
  ];

  // Dummy function for form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend.
    console.log("Registration form submitted!");
    setShowModal(false); // Close modal after submission (or show success message)
    alert("Thank you for registering! We'll be in touch soon.");
  };

  return (
    // Main container with white background and navy text
    <div className="min-h-screen bg-white text-blue-900 font-inter">
      {/* Hero Section */}
      <div className="relative h-64 md:h-96 flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: 'url(https://placehold.co/1920x600/E0F7FA/004080?text=ALUMNI+NETWORK)' }}>
        <div className="absolute inset-0 bg-blue-900 opacity-70"></div> {/* Darker overlay */}
        <div className="relative z-10 text-center p-4">
          <h2 className="text-4xl md:text-7xl font-extrabold italic drop-shadow-lg animate-pulse text-white">ALUMNI</h2>
          <p className="text-xl md:text-3xl font-light text-cyan-300 tracking-wide uppercase mt-2">Tunakumbuka</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Department Info */}
          <div className="bg-blue-50 p-8 rounded-xl shadow-lg border border-cyan-300">
            <h3 className="text-3xl font-bold text-cyan-700 mb-6">DEPARTMENT OF ALUMNI</h3>
            <p className="text-lg text-blue-800 mb-6 leading-relaxed">
              As the Alumni of CPS-Nyeri, we understand the importance of our roots. These roots include the school, the teachers, the non-teaching staff, and the current students. They molded us, and even when apart, we are always together with a bond that is unbreakable.
            </p>

            <h4 className="text-2xl font-semibold text-cyan-600 mb-3">Our Mission</h4>
            <p className="text-lg text-blue-800 mb-6 leading-relaxed">To give back and foster a strong, supportive network among Consolata Primary School graduates.</p>

            <h4 className="text-2xl font-semibold text-cyan-600 mb-3">Our Vision</h4>
            <p className="text-lg text-blue-800 mb-6 leading-relaxed">To be an exemplary community of lifelong learners and contributors, inspiring current students and supporting the continued excellence of Consolata Primary School.</p>

            <h4 className="text-2xl font-semibold text-cyan-600 mb-3">Core Values</h4>
            <ul className="list-disc list-inside text-lg text-blue-800 space-y-2">
              <li className="flex items-center"><span className="text-cyan-600 mr-2">•</span> Integrity</li>
              <li className="flex items-center"><span className="text-cyan-600 mr-2">•</span> Charity</li>
              <li className="flex items-center"><span className="text-cyan-600 mr-2">•</span> Faith</li>
              <li className="flex items-center"><span className="text-cyan-600 mr-2">•</span> Environmentalism</li>
              <li className="flex items-center"><span className="text-cyan-600 mr-2">•</span> Community</li>
            </ul>
          </div>

          {/* Key Personnel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 bg-blue-50 p-8 rounded-xl shadow-lg border border-cyan-300">
            <div className="flex flex-col items-center text-center">
              <img src={director} alt="Director CPS" className="rounded-full w-36 h-36 object-cover mb-4 ring-4 ring-cyan-500 transform hover:scale-105 transition-transform duration-300" onError={(e) => e.target.src = 'https://placehold.co/150x150/81D4FA/004080?text=DIRECTOR'} />
              <p className="font-semibold text-xl text-blue-700">Fr. Stephen Munyogo.</p>
              <p className="text-sm text-blue-600">Director, Consolata School - (Primary & JS).</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <img src={hoi} alt="Head Teacher, CPS" className="rounded-full w-36 h-36 object-cover mb-4 ring-4 ring-cyan-500 transform hover:scale-105 transition-transform duration-300" onError={(e) => e.target.src = 'https://placehold.co/150x150/81D4FA/004080?text=HEAD+TEACHER'} />
              <p className="font-semibold text-xl text-blue-700">Mr. King'ori</p>
              <p className="text-sm text-blue-600">Head Teacher, Consolata School-Nyeri.</p>
            </div>

            <div className="flex flex-col items-center text-center sm:col-span-2">
              <img src={hod} alt="HR Manager, CPS" className="rounded-full w-36 h-36 object-cover mb-4 ring-4 ring-cyan-500 transform hover:scale-105 transition-transform duration-300" onError={(e) => e.target.src = 'https://placehold.co/150x150/81D4FA/004080?text=HOD'} />
              <p className="font-semibold text-xl text-blue-700">Mr. Denis M.K</p>
              <p className="text-sm text-blue-600">H.O.D Mentorship, Clubs, & Societies</p>
            </div>
          </div>
        </div>

        {/* Alumni Messages */}
        <section className="my-16">
          <h2 className="text-4xl font-bold text-center text-cyan-700 mb-10 drop-shadow-md">Messages from Our Alumni</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {alumniMessages.map((alumni, index) => (
              <div key={index} className="bg-blue-50 p-6 rounded-xl shadow-lg border border-cyan-300 hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <h3 className="text-xl font-semibold text-cyan-600 mb-3">{alumni.name}</h3>
                <p className="text-blue-800 italic">"{alumni.message}"</p>
              </div>
            ))}
          </div>
        </section>

        {/* How Alumni Help */}
        <section className="my-16">
          <h2 className="text-4xl font-bold text-center text-cyan-700 mb-10 drop-shadow-md">How Alumni Help the School and Community</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-6 rounded-xl shadow-lg border border-cyan-300 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold text-cyan-600 mb-3">Mentorship Programs</h3>
              <p className="text-lg text-blue-800 leading-relaxed">Alumni offer guidance and career advice to current students, sharing their experiences and helping shape future leaders.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl shadow-lg border border-cyan-300 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold text-cyan-600 mb-3">Fundraising Initiatives</h3>
              <p className="text-lg text-blue-800 leading-relaxed">Through various campaigns, alumni contribute to school development projects, scholarships for needy students, and improving facilities.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl shadow-lg border border-cyan-300 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold text-cyan-600 mb-3">Networking Opportunities</h3>
              <p className="text-lg text-blue-800 leading-relaxed">Our alumni network provides valuable connections for professional growth, job placements, and collaborative projects.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl shadow-lg border border-cyan-300 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold text-cyan-600 mb-3">Community Outreach</h3>
              <p className="text-lg text-blue-800 leading-relaxed">Alumni participate in social responsibility projects, extending the school's values beyond its gates into the wider community.</p>
            </div>
          </div>
        </section>

        {/* Alumni Registration */}
        <section className="my-16 text-center bg-blue-50 p-8 rounded-xl shadow-lg border border-cyan-300">
          <h2 className="text-4xl font-bold text-cyan-700 mb-6 drop-shadow-md">Register to Be a Consolata Primary School Alumni</h2>
          <p className="text-lg text-blue-800 mb-8 max-w-3xl mx-auto leading-relaxed">
            We invite all former students of Consolata Primary School-Nyeri to register and become an active part of our growing alumni community. By registering, you'll gain access to exclusive events, networking opportunities, and a chance to contribute to the school's continued success.
          </p>
          <button
            className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:from-cyan-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50"
            onClick={() => setShowModal(true)} // Open modal on click
          >
            Register Now
          </button>
        </section>

        {/* Alumni Events */}
        <section className="my-16">
          <h2 className="text-4xl font-bold text-center text-cyan-700 mb-10 drop-shadow-md">Alumni Events</h2>

          <h3 className="text-3xl font-semibold text-cyan-600 mb-6">Upcoming Events</h3>
          <div className="overflow-x-auto rounded-xl shadow-lg border border-cyan-300">
            <table className="w-full text-left table-auto bg-blue-50">
              <thead className="bg-blue-100">
                <tr>
                  <th className="px-6 py-4 text-blue-800 text-lg font-semibold">Event</th>
                  <th className="px-6 py-4 text-blue-800 text-lg font-semibold">Date</th>
                  <th className="px-6 py-4 text-blue-800 text-lg font-semibold">Time</th>
                  <th className="px-6 py-4 text-blue-800 text-lg font-semibold">Location</th>
                  <th className="px-6 py-4 text-blue-800 text-lg font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                {upcomingEvents.map((event, index) => (
                  <tr key={index} className={`${index % 2 === 0 ? 'bg-blue-50' : 'bg-blue-100'} hover:bg-blue-200 transition-colors duration-200`}>
                    <td className="px-6 py-4 text-blue-900 font-medium">{event.event}</td>
                    <td className="px-6 py-4 text-blue-800">{event.date}</td>
                    <td className="px-6 py-4 text-blue-800">{event.time}</td>
                    <td className="px-6 py-4 text-blue-800">{event.location}</td>
                    <td className="px-6 py-4 text-blue-800">{event.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-3xl font-semibold text-cyan-600 mt-16 mb-6">Past Events</h3>
          <div className="overflow-x-auto rounded-xl shadow-lg border border-cyan-300">
            <table className="w-full text-left table-auto bg-blue-50">
              <thead className="bg-blue-100">
                <tr>
                  <th className="px-6 py-4 text-blue-800 text-lg font-semibold">Event</th>
                  <th className="px-6 py-4 text-blue-800 text-lg font-semibold">Date</th>
                  <th className="px-6 py-4 text-blue-800 text-lg font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                {pastEvents.map((event, index) => (
                  <tr key={index} className={`${index % 2 === 0 ? 'bg-blue-50' : 'bg-blue-100'} hover:bg-blue-200 transition-colors duration-200`}>
                    <td className="px-6 py-4 text-blue-900 font-medium">{event.event}</td>
                    <td className="px-6 py-4 text-blue-800">{event.date}</td>
                    <td className="px-6 py-4 text-blue-800">{event.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Registration Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-lg w-full relative border-2 border-cyan-500 max-h-[90vh] overflow-y-auto"> {/* Added max-h-[90vh] and overflow-y-auto */}
            <button
              className="absolute top-4 right-4 text-blue-900 hover:text-cyan-600 text-3xl font-bold transition-colors duration-200"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
            <h2 className="text-3xl font-bold text-cyan-700 mb-6 text-center">Alumni Registration</h2>
            <p className="text-blue-800 mb-6 text-center">Follow these steps to become a registered Consolata Primary School alumni:</p>

            <div className="space-y-6">
              {/* Step 1 */}
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500 text-white flex items-center justify-center font-bold mr-4">1</div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-900 mb-2">Step 1: Personal Information</h3>
                  <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium text-blue-700">Full Name</label>
                      <input type="text" id="fullName" name="fullName" className="mt-1 block w-full px-3 py-2 border border-blue-300 rounded-md shadow-sm focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 text-blue-900" required />
                    </div>
                    <div>
                      <label htmlFor="graduationYear" className="block text-sm font-medium text-blue-700">Graduation Year</label>
                      <input type="number" id="graduationYear" name="graduationYear" className="mt-1 block w-full px-3 py-2 border border-blue-300 rounded-md shadow-sm focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 text-blue-900" required />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="email" className="block text-sm font-medium text-blue-700">Email Address</label>
                      <input type="email" id="email" name="email" className="mt-1 block w-full px-3 py-2 border border-blue-300 rounded-md shadow-sm focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 text-blue-900" required />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="phone" className="block text-sm font-medium text-blue-700">Phone Number (Optional)</label>
                      <input type="tel" id="phone" name="phone" className="mt-1 block w-full px-3 py-2 border border-blue-300 rounded-md shadow-sm focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 text-blue-900" />
                    </div>
                  </form>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500 text-white flex items-center justify-center font-bold mr-4">2</div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-900 mb-2">Step 2: Professional Details (Optional)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="occupation" className="block text-sm font-medium text-blue-700">Occupation</label>
                      <input type="text" id="occupation" name="occupation" className="mt-1 block w-full px-3 py-2 border border-blue-300 rounded-md shadow-sm focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 text-blue-900" />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-blue-700">Company/Organization</label>
                      <input type="text" id="company" name="company" className="mt-1 block w-full px-3 py-2 border border-blue-300 rounded-md shadow-sm focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 text-blue-900" />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="linkedin" className="block text-sm font-medium text-blue-700">LinkedIn Profile URL</label>
                      <input type="url" id="linkedin" name="linkedin" className="mt-1 block w-full px-3 py-2 border border-blue-300 rounded-md shadow-sm focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 text-blue-900" placeholder="https://linkedin.com/in/yourprofile" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500 text-white flex items-center justify-center font-bold mr-4">3</div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-900 mb-2">Step 3: Interests & Contributions (Optional)</h3>
                  <label htmlFor="interests" className="block text-sm font-medium text-blue-700">How would you like to contribute or what are your interests?</label>
                  <textarea id="interests" name="interests" rows="3" className="mt-1 block w-full px-3 py-2 border border-blue-300 rounded-md shadow-sm focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 text-blue-900"></textarea>
                  <div className="mt-4 flex items-center">
                    <input type="checkbox" id="newsletter" name="newsletter" className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-blue-300 rounded" />
                    <label htmlFor="newsletter" className="ml-2 block text-sm text-blue-800">Subscribe to our alumni newsletter</label>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8 text-center">
              <button
                type="submit" // This button will submit the form within the modal
                className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:from-cyan-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50"
                onClick={handleSubmit} // Trigger dummy submission and close
              >
                Complete Registration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Alumni;

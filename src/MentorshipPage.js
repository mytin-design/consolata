import React, { useState, useEffect, useRef } from 'react';
import { Users, Mic, Activity, Calendar, BookOpen, Lightbulb, GraduationCap, XCircle } from 'lucide-react'; // Added XCircle for modal close

import prefectone from './images/mentorship3.JPG'; // Placeholder for the logo image
import mentorshipimg from './images/mentorship1.JPG'; // Placeholder for the video content
import mentorshipImage from './images/mentorship2.JPG'; // Placeholder for the mentorship image
// Main App component
const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideIntervalRef = useRef(null);
  const totalSlides = 3; // Based on the number of images in the carousel
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStatus, setBookingStatus] = useState(null); // 'success' or 'error'

  // Carousel images - replaced with placeholders for demonstration
  const carouselImages = [
    { src: prefectone, alt: "Mentorship Carousel Image 1" },
    { src: mentorshipimg, alt: "Mentorship Carousel Image 2" },
    { src: mentorshipImage, alt: "Mentorship Carousel Image 3" },
  ];

  // Dummy data for upcoming mentorship programs
  const upcomingPrograms = [
    {
      id: 1,
      program: "Leadership & Vision",
      mentor: "Dr. Elena Petrova",
      date: "Jul 15, 2025",
      time: "10:00 AM - 11:00 AM",
      location: "School Auditorium (Block A)",
      link: null,
      status: "Open"
    },
    {
      id: 2,
      program: "Effective Public Speaking",
      mentor: "Mr. David Chen",
      date: "Jul 20, 2025",
      time: "02:00 PM - 03:00 PM",
      location: "Online",
      link: "https://meet.google.com/abc-xyz", // Placeholder link
      status: "Open"
    },
    {
      id: 3,
      program: "Career Planning Workshop",
      mentor: "Ms. Sarah Khan",
      date: "Aug 01, 2025",
      time: "09:00 AM - 12:00 PM",
      location: "Library Conference Room",
      link: null,
      status: "Filling Fast"
    },
    {
      id: 4,
      program: "Coding Fundamentals",
      mentor: "Dr. Alex Johnson",
      date: "Aug 10, 2025",
      time: "04:00 PM - 05:00 PM",
      location: "Online",
      link: "https://zoom.us/j/123456789", // Placeholder link
      status: "Open"
    },
    {
      id: 5,
      program: "Mindfulness & Well-being",
      mentor: "Ms. Emily White",
      date: "Aug 12, 2025",
      time: "11:00 AM - 12:00 PM",
      location: "School Garden (Outdoor)",
      link: null,
      status: "New"
    },
  ];

  // Function to change slide
  const addSlide = (n) => {
    setCurrentSlide((prevSlide) => (prevSlide + n + totalSlides) % totalSlides);
    resetSlideInterval();
  };

  // Autoplay function
  const startSlideInterval = () => {
    slideIntervalRef.current = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % totalSlides);
    }, 5000); // Change slide every 5 seconds
  };

  // Reset and restart autoplay
  const resetSlideInterval = () => {
    if (slideIntervalRef.current) {
      clearInterval(slideIntervalRef.current);
    }
    startSlideInterval();
  };

  // Effect for autoplay on mount and cleanup on unmount
  useEffect(() => {
    startSlideInterval();
    return () => {
      if (slideIntervalRef.current) {
        clearInterval(slideIntervalRef.current);
      }
    };
  }, []);

  // Handle booking form submission
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend
    console.log("Booking form submitted!");
    // Simulate API call success/failure
    const success = Math.random() > 0.3; // 70% chance of success
    if (success) {
      setBookingStatus('success');
    } else {
      setBookingStatus('error');
    }

    setTimeout(() => {
      setShowBookingModal(false);
      setBookingStatus(null);
      e.target.reset(); // Clear form fields
    }, 3000); // Close modal and reset status after 3 seconds
  };

  // Component for mentorship highlights
  const MentorshipHighlightCard = ({ icon: Icon, title, imageUrl, isVideo }) => (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="relative w-20 h-20 mb-4 flex items-center justify-center bg-indigo-100 rounded-full shadow-inner">
        {isVideo ? (
          // Placeholder for video content
          <video
            src="https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4" // Placeholder video URL
            controls
            className="w-full h-full object-cover rounded-full"
            aria-label={`Video for ${title}`}
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200x200/cccccc/000000?text=Video+Error"; }}
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          <img
            src={imageUrl}
            alt={`${title} image`}
            className="w-full h-full object-cover rounded-full"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200x200/cccccc/000000?text=Image+Error"; }}
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-indigo-600 bg-opacity-75 rounded-full p-2">
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
      <span className="text-xl font-semibold text-gray-800 mt-2">{title}</span>
    </div>
  );

  return (
    <div className="font-inter bg-gray-50 min-h-screen">
      {/* Tailwind CSS CDN - Ensure this is loaded in the actual HTML file */}
      {/* <script src="https://cdn.tailwindcss.com"></script> */}

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {/* Mentorship Highlights */}
        <section className="py-12">
          <h2 className="text-4xl font-extrabold text-center text-indigo-800 mb-12 animate-fade-in-up">
            Our Mentorship Pillars
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            <MentorshipHighlightCard
              icon={Users}
              title="Leadership"
              imageUrl="https://placehold.co/200x200/FFD700/000000?text=Leadership"
              isVideo={false}
            />
            <MentorshipHighlightCard
              icon={Mic}
              title="Public Speaking"
              imageUrl="https://placehold.co/200x200/90EE90/000000?text=Public+Speaking"
              isVideo={false}
            />
            <MentorshipHighlightCard
              icon={Activity}
              title="Activities"
              imageUrl="https://placehold.co/200x200/ADD8E6/000000?text=Activities"
              isVideo={true} // Indicates this card is for video content
            />
          </div>
        </section>

        {/* Mentorship Intro */}
        <section className="py-12 bg-indigo-700 text-white rounded-2xl shadow-xl flex flex-col lg:flex-row items-center justify-between p-6 sm:p-8 lg:p-12 mb-16">
          <div className="lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0">
            <p className="text-5xl font-extrabold mb-6 leading-tight animate-slide-in-left">
              Join a Mentorship Team
            </p>
            <p className="text-lg mb-8 max-w-md mx-auto lg:mx-0 opacity-90 animate-fade-in">
              The school invites all students to identify with a Mentor. All mentorship teams have clear objectives
              towards fulfilling the needs of contemporary society, fostering growth and personal development.
            </p>
            <button
              className="bg-white text-indigo-800 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-100 transition duration-300 transform hover:scale-105 animate-bounce-in"
              onClick={() => setShowBookingModal(true)}
            >
              Book Your Session Now!
            </button>
          </div>

          <div className="lg:w-1/2 relative flex justify-center items-center h-80 lg:h-96 w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl">
            <div className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {carouselImages.map((image, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/cccccc/000000?text=Image+Load+Error"; }}
                  />
                </div>
              ))}
            </div>
            <button
              className="absolute left-4 bg-black bg-opacity-50 text-white p-2 rounded-full z-10 hover:bg-opacity-75 transition-colors duration-200"
              onClick={() => addSlide(-1)}
              aria-label="Previous slide"
            >
              &#10094;
            </button>
            <button
              className="absolute right-4 bg-black bg-opacity-50 text-white p-2 rounded-full z-10 hover:bg-opacity-75 transition-colors duration-200"
              onClick={() => addSlide(1)}
              aria-label="Next slide"
            >
              &#10095;
            </button>
          </div>
        </section>

        {/* Steps to Book Mentorship */}
        <section className="py-12 bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-16">
          <h2 className="text-4xl font-extrabold text-center text-indigo-800 mb-12">
            How to Book Your Mentorship Session
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 list-decimal list-inside">
            <li className="flex items-start bg-indigo-50 p-6 rounded-lg shadow-sm">
              <span className="text-indigo-600 font-bold text-2xl mr-4 flex-shrink-0">1.</span>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
                  <BookOpen className="w-6 h-6 mr-3 text-indigo-600" />Explore Mentors
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Browse our directory of experienced mentors. Filter by area of expertise, interests, or availability to find the perfect match for your needs.
                </p>
              </div>
            </li>
            <li className="flex items-start bg-indigo-50 p-6 rounded-lg shadow-sm">
              <span className="text-indigo-600 font-bold text-2xl mr-4 flex-shrink-0">2.</span>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
                  <Calendar className="w-6 h-6 mr-3 text-indigo-600" />Check Availability
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  View each mentor's schedule directly from their profile. Our system displays real-time availability to help you pick a convenient slot.
                </p>
              </div>
            </li>
            <li className="flex items-start bg-indigo-50 p-6 rounded-lg shadow-sm">
              <span className="text-indigo-600 font-bold text-2xl mr-4 flex-shrink-0">3.</span>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
                  <BookOpen className="w-6 h-6 mr-3 text-indigo-600" />Submit Request
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Fill out a simple booking form, outlining your goals for the session. Your mentor will review and confirm the appointment.
                </p>
              </div>
            </li>
            <li className="flex items-start bg-indigo-50 p-6 rounded-lg shadow-sm">
              <span className="text-indigo-600 font-bold text-2xl mr-4 flex-shrink-0">4.</span>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
                  <Users className="w-6 h-6 mr-3 text-indigo-600" />Attend Session
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Join your mentorship session at the scheduled time and location (or virtual link). Prepare your questions to make the most of it!
                </p>
              </div>
            </li>
          </ol>
        </section>

        {/* Upcoming Mentorship Schedule */}
        <section className="py-12 bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-16">
          <h2 className="text-4xl font-extrabold text-center text-indigo-800 mb-12">
            Upcoming Mentorship Programs
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg shadow-md overflow-hidden">
              <thead className="bg-indigo-700 text-white">
                <tr>
                  <th className="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider rounded-tl-lg">Program</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Mentor</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Date</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Time</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Location/Link</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider rounded-tr-lg">Status</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Book</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {upcomingPrograms.map((program) => (
                  <tr key={program.id} className="hover:bg-indigo-50 transition-colors duration-200">
                    <td className="py-3 px-4 text-gray-800 font-medium">{program.program}</td>
                    <td className="py-3 px-4 text-gray-700">{program.mentor}</td>
                    <td className="py-3 px-4 text-gray-700">{program.date}</td>
                    <td className="py-3 px-4 text-gray-700">{program.time}</td>
                    <td className="py-3 px-4 text-gray-700">
                      {program.link ? (
                        <a href={program.link} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                          {program.location} <span className="text-xs">(Online)</span>
                        </a>
                      ) : (
                        program.location
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold
                        ${program.status === 'Open' ? 'bg-green-100 text-green-800' : ''}
                        ${program.status === 'Filling Fast' ? 'bg-yellow-100 text-yellow-800' : ''}
                        ${program.status === 'New' ? 'bg-blue-100 text-blue-800' : ''}
                      `}>
                        {program.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {program.status !== 'Full' ? (
                        <button
                          className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition duration-300 transform hover:scale-105"
                          onClick={() => setShowBookingModal(true)}
                        >
                          Book
                        </button>
                      ) : (
                        <span className="text-gray-500 text-sm">Full</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>


        {/* Mentorship Schedule & Planning */}
        <section className="py-12 bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-16">
          <h2 className="text-4xl font-extrabold text-center mb-12">
            Design Your Mentorship Journey
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 flex items-center">
                <Calendar className="w-8 h-8 mr-4 text-white" />Flexible Scheduling Options
              </h3>
              <p className="text-lg leading-relaxed mb-6 opacity-90">
                We understand that student schedules can be busy. Our mentorship program offers flexible scheduling to accommodate your academic and personal commitments. You can choose from various slots throughout the week.
              </p>
              <ul className="space-y-3 text-lg opacity-95">
                <li className="flex items-center">
                  <span className="font-semibold text-xl mr-3 text-yellow-300">&bull;</span>
                  <span className="font-medium">In-Person Sessions:</span> Available at dedicated mentorship hubs within the school campus.
                </li>
                <li className="flex items-center">
                  <span className="font-semibold text-xl mr-3 text-yellow-300">&bull;</span>
                  <span className="font-medium">Virtual Meetings:</span> Convenient online sessions via video conferencing tools.
                </li>
                <li className="flex items-center">
                  <span className="font-semibold text-xl mr-3 text-yellow-300">&bull;</span>
                  <span className="font-medium">Flexible Durations:</span> Choose from 30-minute quick checks to 60-minute in-depth discussions.
                </li>
              </ul>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-6 shadow-inner">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <Lightbulb className="w-7 h-7 mr-3 text-yellow-300" />Making Your Mentorship Plan
              </h3>
              <p className="text-lg leading-relaxed mb-4 opacity-90">
                A successful mentorship journey starts with a clear plan. Consider these points when setting your goals:
              </p>
              <ul className="list-disc list-inside space-y-2 text-lg opacity-95">
                <li>What specific skills do you want to develop?</li>
                <li>What academic or career goals do you aim to achieve?</li>
                <li>How often would you like to meet (weekly, bi-weekly)?</li>
                <li>What format works best for you (one-on-one, group sessions)?</li>
                <li>Be open to feedback and new perspectives.</li>
              </ul>
              <p className="text-lg leading-relaxed mt-4 opacity-90">
                Your mentor will help you refine these plans and track your progress.
              </p>
            </div>
          </div>
        </section>

        {/* Importance of Mentorship */}
        <section className="py-12 bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12">
          <h2 className="text-4xl font-extrabold text-center text-indigo-800 mb-12">
            Why Mentorship Matters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div className="bg-indigo-50 p-8 rounded-xl shadow-md">
              <h3 className="text-3xl font-bold text-gray-800 mb-4 flex items-center">
                <GraduationCap className="w-8 h-8 mr-4 text-indigo-600" />Academic & Career Growth
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Mentors provide invaluable guidance on academic challenges, helping you navigate complex subjects, study techniques, and project management. They also offer insights into career paths, internship opportunities, and professional networking, setting you up for future success.
              </p>
            </div>
            <div className="bg-indigo-50 p-8 rounded-xl shadow-md">
              <h3 className="text-3xl font-bold text-gray-800 mb-4 flex items-center">
                <Users className="w-8 h-8 mr-4 text-indigo-600" />Personal Development & Well-being
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Beyond academics, mentors serve as role models, offering emotional support and advice on personal challenges, self-confidence, and life skills. They help you build resilience, improve communication, and develop a growth mindset, contributing to your overall well-being.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-start justify-center p-4 z-50 animate-fade-in"> {/* Changed items-center to items-start, added p-4 for padding */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-xl relative mt-20 max-h-[calc(100vh-100px)] overflow-y-auto animate-zoom-in"> {/* Changed max-w-md to max-w-xl, added mt-20, max-h, and overflow-y-auto */}
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              onClick={() => setShowBookingModal(false)}
              aria-label="Close modal"
            >
              <XCircle className="w-8 h-8" />
            </button>
            <h2 className="text-3xl font-bold text-indigo-800 mb-6 text-center">Book Your Mentorship Session</h2>

            {bookingStatus === 'success' && (
              <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4 rounded" role="alert">
                <p className="font-bold">Booking Confirmed!</p>
                <p>Your mentorship session has been successfully booked. Check your email for details.</p>
              </div>
            )}
            {bookingStatus === 'error' && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded" role="alert">
                <p className="font-bold">Booking Failed!</p>
                <p>There was an issue with your booking. Please try again or contact support.</p>
              </div>
            )}
            {bookingStatus === null && (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label htmlFor="fullName" className="block text-gray-700 text-sm font-bold mb-2">
                    Full Name:
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Your Full Name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                    Email Address:
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="mentor" className="block text-gray-700 text-sm font-bold mb-2">
                    Preferred Mentor (Optional):
                  </label>
                  <select
                    id="mentor"
                    className="shadow border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Any Mentor</option>
                    <option value="Dr. Elena Petrova">Dr. Elena Petrova (Leadership)</option>
                    <option value="Mr. David Chen">Mr. David Chen (Public Speaking)</option>
                    <option value="Ms. Sarah Khan">Ms. Sarah Khan (Career Planning)</option>
                    <option value="Dr. Alex Johnson">Dr. Alex Johnson (Coding)</option>
                    <option value="Ms. Emily White">Ms. Emily White (Well-being)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="sessionDate" className="block text-gray-700 text-sm font-bold mb-2">
                    Preferred Date:
                  </label>
                  <input
                    type="date"
                    id="sessionDate"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    min={new Date().toISOString().split('T')[0]} // Min date is today
                    required
                  />
                </div>
                <div>
                  <label htmlFor="sessionTime" className="block text-gray-700 text-sm font-bold mb-2">
                    Preferred Time:
                  </label>
                  <input
                    type="time"
                    id="sessionTime"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="topic" className="block text-gray-700 text-sm font-bold mb-2">
                    Topic / Goals for Session:
                  </label>
                  <textarea
                    id="topic"
                    rows="4"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    placeholder="Briefly describe what you'd like to discuss..."
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-bold py-3 px-4 rounded-full focus:outline-none focus:shadow-outline transition duration-300 transform hover:scale-105"
                >
                  Confirm Booking
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Custom Tailwind CSS animations - include these in your CSS setup */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

        .font-inter {
            font-family: 'Inter', sans-serif;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }

        @keyframes zoomIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-zoom-in {
          animation: zoomIn 0.3s ease-out forwards;
        }

        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        .animate-fade-out {
            animation: fadeOut 0.3s ease-out forwards;
        }

        @keyframes zoomOut {
            from { transform: scale(1); opacity: 1; }
            to { transform: scale(0.9); opacity: 0; }
        }
        .animate-zoom-out {
            animation: zoomOut 0.3s ease-out forwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in-left {
          animation: slideInLeft 1s ease-out forwards;
        }

        .animate-bounce-in {
            animation: bounceIn 1s ease-out forwards;
        }

        @keyframes bounceIn {
            0% {
                transform: scale(0.1);
                opacity: 0;
            }
            60% {
                transform: scale(1.1);
                opacity: 1;
            }
            80% {
                transform: scale(0.9);
            }
            100% {
                transform: scale(1);
            }
        }
      `}</style>
    </div>
  );
};

export default App;

import React, { useRef, useState, useEffect } from 'react';
import './OpeningDatesSlider.css'; // make sure this CSS file is imported


import swimming from './images/swimming.JPG';
import chess from './images/chess-1.JPG';
import games from './images/games-2.JPG';
import lab from './images/lab001.jpg';
import newbus from './images/newbus.jpeg';
import dancers from './images/dancers.jpg';
// Main App Component

const campusImages = [
    { src: swimming, alt: "Swimming" },
    { src: chess, alt: "Chess" },
    { src: games, alt: "Games and Sports" },
    { src: lab, alt: "Science Lab" },
    { src: newbus, alt: "New Bus!" },
    { src: dancers, alt: "Music Festivals" },
  ];
const App = () => {
  // State to manage the current page view
  const [currentPage, setCurrentPage] = useState('home'); // 'home' or 'admissions'

  return (
    <div className="min-h-screen bg-white text-blue-900 font-inter">
      <style>{`
        /* Custom Keyframes for animations */
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.03); /* Slightly reduced pulse for subtlety */
          }
        }
        @keyframes ping-slow {
          0% {
            transform: scale(0.2);
            opacity: 0.8;
          }
          80%, 100% {
            transform: scale(1.2);
            opacity: 0;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s infinite ease-in-out;
        }
        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        /* Custom gradient for titles */
        .title-gradient {
            background: linear-gradient(to right, #0a0a2a, #1a1a4a); /* Darker navy gradient for headings */
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-fill-color: transparent;
        }
      `}</style>

      {/* Conditional rendering based on currentPage state */}
      {currentPage === 'home' ? (
        <>
          <HeroSection setCurrentPage={setCurrentPage} />
          <OpeningDatesSlider />
          <AdmissionsProcessSection />
          <WhyChooseConsolataSection />
          <ProgramsAndCurriculumSection />
          <EventsSection />
          <FAQSection />
        </>
      ) : (
        <AdmissionsPage setCurrentPage={setCurrentPage} />
      )}
    </div>
  );
};

// NavLink Helper Component (not used in current App, but kept for consistency if Header were re-added)
const NavLink = ({ href, children }) => (
  <a href={href} className="text-blue-800 hover:text-blue-900 transition duration-300">
    {children}
  </a>
);

// Hero Section Component
const HeroSection = ({ setCurrentPage }) => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-center min-h-[calc(100vh)] p-4 md:p-8 overflow-hidden bg-gradient-to-br from-white to-gray-50">
      {/* Background circles - purely decorative, adjusted colors for subtlety */}
      <div className="absolute inset-0 flex items-center justify-center opacity-15">
        <div className="w-[650px] h-[650px] bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse-slow"></div>
        <div className="w-[550px] h-[550px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse-slow animation-delay-2000"></div>
        <div className="w-[450px] h-[450px] bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse-slow animation-delay-4000"></div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto py-12 md:py-20">
        {/* Left Content */}
        <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-blue-900 drop-shadow-lg">
            WELCOME TO <br className="hidden md:block" /> CONSOLATA SCHOOL - NYERI
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-gray-700 max-w-md mx-auto md:mx-0">
            To provide a fully formed and informed learner who can solve contemporary issues of the society.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center md:justify-start">
            <button
              className="bg-gradient-to-r from-cyan-500 to-cyan-700 hover:from-cyan-600 hover:to-cyan-800 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 active:scale-95 border-b-4 border-cyan-800"
              onClick={() => setCurrentPage('admissions')} // Navigate to admissions page
            >
              Explore Programs
            </button>
            <button
              className="bg-transparent border-2 border-blue-600 text-blue-800 hover:border-blue-900 hover:text-blue-900 font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
              onClick={() => setCurrentPage('admissions')} // Navigate to admissions page
            >
              Admissions Guide
            </button>
          </div>
        </div>

        {/* Right Visual - School Emblem/Icon */}
        <div className="md:w-1/2 flex items-center justify-center p-4">
          <div className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            {/* Inner school crest circle */}
            <div className="absolute w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 bg-gradient-to-br from-blue-800 to-blue-900 rounded-full flex items-center justify-center shadow-2xl">
              <span className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white transform rotate-3 scale-105">🎓</span> {/* More impactful school icon */}
            </div>
            {/* Radiating circles (decorative) */}
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`absolute bg-cyan-500 opacity-20 rounded-full animate-ping-slow`}
                style={{
                  width: `${200 + i * 50}px`, // Gradually larger
                  height: `${200 + i * 50}px`,
                  animationDelay: `${i * 0.5}s`, // Staggered animation
                  zIndex: -1, // Behind the main icon
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};



const dateCards = [
  '🏫 Opening Dates for Boarders: 26th August 2025 by 3PM',
  '🛏️ Opening Dates for Day-Scholars: 27th August 2025',
  'Grades 4-6 Trip: 10th October 2025',
  'Boarders Day Out: 12th October 2025',
];

const OpeningDatesSlider = () => {
  const sliderRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setAnimate(entry.isIntersecting);
      },
      {
        threshold: 0.1,
      }
    );

    if (sliderRef.current) {
      observer.observe(sliderRef.current);
    }

    return () => {
      if (sliderRef.current) {
        observer.unobserve(sliderRef.current);
      }
    };
  }, []);

  return (
    <section className="bg-white py-10">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-[#001F3F]">Important Dates</h2>
        <p className="text-[#AFEEEE] text-lg">Please note the following:</p>
      </div>

      <div className="slider-container" ref={sliderRef}>
        <div className={`slider-track ${animate ? 'animate' : ''}`}>
          {[...dateCards, ...dateCards].map((text, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 bg-[#AFEEEE] text-[#001F3F] px-8 py-3 mx-4 rounded-xl shadow-md font-semibold whitespace-nowrap"
            >
              {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};





// Admissions Process Section
const AdmissionsProcessSection = () => {
  const steps = [
    {
      number: 1,
      title: "Inquire Online",
      description: "Submit an online inquiry form or contact our admissions office to learn more.",
    },
    {
      number: 2,
      title: "School Visit",
      description: "Schedule a personalized school tour and meet our dedicated faculty and staff.",
    },
    {
      number: 3,
      title: "Complete Application",
      description: "Fill out and submit the application form along with all required supporting documents.",
    },
    {
      number: 4,
      title: "Enroll & Join",
      description: "Upon acceptance, finalize enrollment procedures and proudly join our school family.",
    },
  ];

  return (
    <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-gray-50 to-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-16 title-gradient">
          OUR SEAMLESS ADMISSIONS PROCESS
        </h2>
        {/* New Image for Admissions Process */}
        <img
          src="https://placehold.co/1200x400/e0f2f7/0369a1?text=Welcome+to+Our+Admissions"
          alt="Admissions Process"
          className="rounded-xl shadow-xl mb-12 mx-auto w-full max-w-4xl object-cover h-auto"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/1200x400/e0f2f7/0369a1?text=Admissions+Guide"; }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white p-8 rounded-xl shadow-xl flex flex-col items-center border border-blue-100 hover:border-cyan-400 transition duration-300 ease-in-out transform hover:-translate-y-3 hover:shadow-2xl group"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-cyan-500 to-cyan-700 text-white text-3xl font-bold rounded-full mb-6 shadow-md group-hover:scale-110 transition duration-300">
                {step.number}
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">{step.title}</h3>
              <p className="text-gray-700 text-center leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Choose Consolata Section
const WhyChooseConsolataSection = () => {
  const benefits = [
    {
      imgSrc: "https://placehold.co/80x80/e0f2f7/0369a1?text=Academics",
      altText: "Academic Excellence Icon",
      title: "Academic Excellence",
      description: "A rigorous curriculum fostering critical thinking, creativity, and problem-solving skills for future leaders.",
    },
    {
      imgSrc: "https://placehold.co/80x80/e0f2f7/0369a1?text=Growth",
      altText: "Holistic Development Icon",
      title: "Holistic Development",
      description: "Our approach emphasizes spiritual, emotional, social, and physical growth, shaping well-rounded individuals.",
    },
    {
      imgSrc: "https://placehold.co/80x80/e0f2f7/0369a1?text=Care",
      altText: "Nurturing Environment Icon",
      title: "Nurturing Environment",
      description: "A safe, supportive, and stimulating learning community where every child feels valued and inspired.",
    },
  ];

  const keyHighlights = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.3.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      description: "Highly experienced and dedicated faculty committed to student success.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      description: "Modern, safe, and well-equipped facilities supporting dynamic learning.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 14v6m-3-3h6M6 10h2m00V6a2 2 0 012-2h5a2 2 0 012 2v8a2 2 0 01-2 2h-5a2 2 0 01-2-2v-2m0-4H9" />
        </svg>
      ),
      description: "Diverse and enriching co-curricular activities for all interests and talents.",
    },
  ];


  return (
    <section className="py-20 md:py-32 px-4 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-16 title-gradient">
          WHY CHOOSE CONSOLATA SCHOOL?
        </h2>

        {/* Top Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-xl flex flex-col items-center border border-blue-100 hover:border-cyan-400 transition duration-300 ease-in-out transform hover:-translate-y-3 hover:shadow-2xl group"
            >
              <div className="mb-6 group-hover:scale-110 transition duration-300">
                <img
                  src={benefit.imgSrc}
                  alt={benefit.altText}
                  className="w-20 h-20 rounded-full object-cover shadow-md"
                  onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/80x80/e0f2f7/0369a1?text=${benefit.altText.replace(/\s/g, '+')}`; }}
                />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-700 text-center leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Key Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {keyHighlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-xl flex flex-col items-center border border-blue-100 hover:border-cyan-400 transition duration-300 ease-in-out transform hover:-translate-y-3 hover:shadow-2xl group"
            >
              <div className="mb-6 group-hover:scale-110 transition duration-300">{highlight.icon}</div>
              <p className="text-gray-700 text-center leading-relaxed">{highlight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Programs and Curriculum Section
const ProgramsAndCurriculumSection = () => {
  const programs = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13.622c0 .966-.777 1.745-1.743 1.745H5.43c-.966 0-1.743-.779-1.743-1.745V6.253m8.57 0a4.502 4.502 0 00-4.5-4.5h-.75c-2.485 0-4.5 2.015-4.5 4.5v13.622c0 .966-.777 1.745-1.743 1.745H5.43c-.966 0-1.743-.779-1.743-1.745V6.253m8.57 0h.75a4.502 4.502 0 014.5 4.5v13.622c0 .966-.777 1.745-1.743 1.745h-4.085c-.966 0-1.743-.779-1.743-1.745V6.253" />
        </svg>
      ),
      title: "Primary School",
      description: "Our engaging and comprehensive curriculum builds foundational learning and essential life skills.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-2.414-2.414A1 1 0 0015.586 6H7a2 2 0 00-2 2v11a2 2 0 002 2z" />
        </svg>
      ),
      title: "Junior School",
      description: "Advanced studies and specialized programs prepare students for a smooth transition to senior school education.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.05 16.05L8.25 18.85M13.95 7.05L16.75 4.25M17.75 6.25l-2 2M6.25 17.75l-2 2M12 21a9 9 0 110-18 9 9 0 010 18z" />
        </svg>
      ),
      title: "Co-curricular Activities",
      description: "A wide array of clubs, sports, and arts programs to foster talents and build character beyond academics.",
    },
  ];

  

  return (
    <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-white to-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-16 title-gradient">
          OUR PROGRAMS & CURRICULUM
        </h2>

        {/* Top Programs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-xl flex flex-col items-center border border-blue-100 hover:border-cyan-400 transition duration-300 ease-in-out transform hover:-translate-y-3 hover:shadow-2xl group"
            >
              <div className="mb-6 group-hover:scale-110 transition duration-300">{program.icon}</div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">{program.title}</h3>
              <p className="text-gray-700 text-center leading-relaxed">{program.description}</p>
            </div>
          ))}
        </div>

        {/* Campus Images / Facilities */}
        <div className="bg-white p-10 rounded-xl shadow-2xl border border-blue-100">
          <p className="text-xl text-gray-700 mb-8 font-semibold">
            Explore our state-of-the-art facilities designed for optimal learning and growth.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {campusImages.map((image, index) => (
              <div key={index} className="flex flex-col items-center group">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="rounded-lg shadow-md border border-blue-200 object-cover w-full h-[200px] group-hover:scale-105 transition duration-300"
                  onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/280x200/e0f2f7/0369a1?text=${image.alt.replace(/\s/g, '+')}`; }}
                />
                <p className="mt-3 text-lg font-medium text-blue-800">{image.alt}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Events Section Component
const EventsSection = () => {
  const upcomingEvents = [
    {
      title: "Boarders Day Out",
      date: "Weekend Special",
      description: "An exciting day out for boarders and their parents to catch up and bond.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400 group-hover:text-cyan-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 4m0 16l4.003-2.001M9 20V4m0 16a2 2 0 100-4 2 2 0 000 4zm7.5-2.5V9.75M13.5 13.5h.008v.008H13.5zm0 0H12a2 2 0 00-2 2v4a2 2 0 002 2h2m-4.5 1.5l1.5-1.5M16.5 20l-1.5-1.5M17.5 12h.008v.008H17.5zm0 0H16a2 2 0 00-2 2v4a2 2 0 002 2h2m-4.5 1.5l1.5-1.5M20.5 12l-1.5-1.5" />
        </svg>
      )
    },
    {
      title: "Grade 4-6 Trip to Nairobi",
      date: "October 10th, 2025",
      description: "A fun and interactive learning experience for Grade 4-6 students visiting educational sites in Nairobi.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400 group-hover:text-cyan-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: "KPSEA/KJSEA",
      date: "November 5th 2025",
      description: "We wish our candindates well.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400 group-hover:text-cyan-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h.01M17 11h.01M9 15h.01M15 15h.01M3 21h18a2 2 0 002-2V8a2 2 0 00-2-2H3a2 2 0 00-2 2v11a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Talanta Shuleni",
      date: "End of September, 2025",
      description: "A unique way to end the year in style by exploring our talents.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400 group-hover:text-cyan-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path d="M9 17L15 7M9 17L4 12V4M15 7L20 12V20" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      )
    },
  ];

  const pastEvents = [
    {
      title: "Annual Music Festivals",
      date: "May 2025",
      description: "Our talented students showcased their musical prowess in various categories, winning accolades and proceeding to Regionals at Mang'u High School.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400 group-hover:text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c-4.418 0-8-1.79-8-4s3.582-4 8-4 8 1.79 8 4-3.582 4-8 4zm0 0v-8c-4.418 0-8-1.79-8-4s3.582-4 8-4 8 1.79 8 4-3.582 4-8 4z" />
        </svg>
      )
    },
    {
      title: "Inter-House Games and Sports Day",
      date: "July 2025",
      description: "An exhilarating day of sports competitions, fostering teamwork and healthy rivalry among houses.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400 group-hover:text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      )
    },
    {
      title: "Chess Tournament at Nanyuki",
      date: "March 2025",
      description: "Students went for a mind challenge at St. Christopher's School - Nanyuki this July.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400 group-hover:text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17H21v-2a2 2 0 00-2-2H8.67l-2.67-3a2 2 0 00-2-2H3V9h-.5a.5.5 0 000 1h.5v2h-1a.5.5 0 000 1h1v2h-.5a.5.5 0 000 1h.5v2h-.5a.5.5 0 000 1h.5V21" />
        </svg>
      )
    },
  ];

  return (
    <section className="py-20 md:py-32 px-4 bg-gradient-to-br from-white to-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-16 title-gradient">
          SCHOOL EVENTS & HAPPENINGS
        </h2>

        {/* Upcoming Events */}
        <div className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold mb-10 text-cyan-700">Upcoming Events</h3>
          <img
            src="https://placehold.co/800x250/e0f2f7/0369a1?text=Upcoming+School+Events"
            alt="Upcoming Events Banner"
            className="rounded-xl shadow-lg mb-12 mx-auto w-full max-w-2xl object-cover h-auto"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x250/e0f2f7/0369a1?text=Upcoming+Events+Banner"; }}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="relative bg-white p-8 rounded-xl shadow-2xl text-left border border-blue-200 hover:border-cyan-500 transition duration-300 ease-in-out transform hover:-translate-y-4 hover:shadow-cyan-300/50 group overflow-hidden"
              >
                {/* Cyan top bar for visual accent */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0 mr-4 transform group-hover:scale-110 transition-transform duration-300">
                    {event.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-blue-900 mb-1 leading-tight group-hover:text-cyan-700 transition-colors duration-300">{event.title}</h4>
                    <p className="text-cyan-600 font-semibold text-lg">{event.date}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed text-md">{event.description}</p>

                {/* Subtle gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-cyan-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div>
          <h3 className="text-3xl md:text-4xl font-bold mb-10 text-cyan-700">Past Events Highlights</h3>
          <img
            src="https://placehold.co/800x250/e0f2f7/0369a1?text=Past+School+Memories"
            alt="Past Events Banner"
            className="rounded-xl shadow-lg mb-12 mx-auto w-full max-w-2xl object-cover h-auto"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x250/e0f2f7/0369a1?text=Past+Events+Banner"; }}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {pastEvents.map((event, index) => (
              <div
                key={index}
                className="relative bg-white p-8 rounded-xl shadow-2xl text-left border border-blue-200 hover:border-blue-500 transition duration-300 ease-in-out transform hover:-translate-y-4 hover:shadow-blue-300/50 group overflow-hidden"
              >
                {/* Blue top bar for visual accent */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0 mr-4 transform group-hover:scale-110 transition-transform duration-300">
                    {event.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-blue-900 mb-1 leading-tight group-hover:text-blue-700 transition-colors duration-300">{event.title}</h4>
                    <p className="text-cyan-600 font-semibold text-lg">{event.date}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed text-md">{event.description}</p>

                {/* Subtle gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};


// FAQ Section
const FAQSection = () => {
  const faqs = [
    {
      question: "What are the specific admission requirements for each grade level?",
      answer: "Admission requirements vary. For Primary School (Grade 1-6), we generally require a birth certificate, previous school reports, and a brief assessment. For Junior School (Grade 7-9), additional requirements may include national examination results and an interview. Please refer to our detailed Admissions Guide or contact the office for specifics.",
    },
    {
      question: "Can I get a detailed breakdown of the fee structure?",
      answer: "Our comprehensive fee structure, which includes tuition, activity fees, and other charges, is available upon request from the admissions office. We encourage a school visit to discuss this in detail.",
    },
    {
      question: "Which curriculum does Consolata School Nyeri implement?",
      answer: "Consolata School proudly implements the Competency-Based Curriculum (CBC) as prescribed by the Ministry of Education, Kenya. Our focus is on nurturing competencies and skills for the 21st century.",
    },
    {
      question: "What range of extra-curricular activities are available for students?",
      answer: "We offer a diverse range of extra-curricular activities including various sports (football, basketball, swimming), clubs (Debate, Science, Environmental), and arts programs (choir, drama, drawing) to ensure holistic development.",
    },
    {
      question: "What is the typical class size at Consolata School?",
      answer: "To ensure personalized attention and effective learning, we maintain optimal class sizes. Our student-to-teacher ratio allows for individualized support and a conducive learning environment for every child.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-32 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-16 text-center title-gradient">
          FREQUENTLY ASKED QUESTIONS
        </h2>
        {/* New Image for FAQ Section */}
        <img
          src="https://placehold.co/100x100/e0f2f7/0369a1?text=FAQ+Icon"
          alt="FAQ Icon"
          className="rounded-full shadow-lg mb-12 mx-auto w-24 h-24 object-cover"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/100x100/e0f2f7/0369a1?text=FAQ+Icon"; }}
        />
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-xl border border-blue-100 hover:border-cyan-400 transition duration-300 ease-in-out group"
            >
              <button
                className="w-full text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-xl md:text-2xl font-semibold text-blue-800 group-hover:text-blue-900 transition duration-300">{faq.question}</h3>
                <svg
                  className={`w-7 h-7 transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''} text-cyan-500`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <p className="mt-5 text-gray-700 leading-relaxed transition-all duration-300 ease-in-out">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


// Admissions Page Component (Simulated as a "page")
const AdmissionsPage = ({ setCurrentPage }) => {
  const admissionsInfo = {
    primary: [
      "Application Form (online or physical)",
      "Copy of Birth Certificate",
      "Previous school report card (if applicable)",
      "Two passport-sized photos",
      "Brief assessment/interview for student",
      "Parents' identification documents (ID/Passport)",
    ],
    junior: [
      "Application Form (online or physical)",
      "Copy of Birth Certificate",
      "Previous school report cards (last two years)",
      "National examination results (if applicable)",
      "Two passport-sized photos",
      "Student interview",
      "Parents' identification documents (ID/Passport)",
    ],
    general: [
      "We encourage all prospective parents and students to visit our campus.",
      "Scholarships and financial aid options are available; please inquire at the admissions office.",
      "Our admissions team is available to guide you through every step of the application process.",
    ]
  };

  return (
    <div className="min-h-screen bg-white text-blue-900 p-8 md:p-12">
      <div className="max-w-6xl mx-auto bg-gray-50 rounded-xl shadow-2xl p-8 md:p-12">
        <button
          onClick={() => setCurrentPage('home')}
          className="inline-flex items-center px-6 py-3 bg-blue-800 hover:bg-blue-900 text-white font-semibold rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 active:scale-95 mb-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </button>

        <h1 className="text-5xl md:text-6xl font-extrabold mb-10 text-center title-gradient">
          Admissions Information
        </h1>

        <p className="text-xl text-gray-700 text-center mb-12 max-w-2xl mx-auto">
          Welcome to Consolata School! We are delighted you are considering our school for your child's education. Below you will find essential information regarding our admissions process and requirements.
        </p>

        {/* Primary School Admissions */}
        <div className="mb-12 bg-white p-8 rounded-xl shadow-lg border border-blue-100">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-cyan-700 text-center">Primary School Admissions (Grade 1-6)</h2>
          <ul className="list-disc list-inside text-lg text-gray-800 space-y-3">
            {admissionsInfo.primary.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-cyan-500 mr-3 mt-1">●</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Junior School Admissions */}
        <div className="mb-12 bg-white p-8 rounded-xl shadow-lg border border-blue-100">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-cyan-700 text-center">Junior School Admissions (Grade 7-9)</h2>
          <ul className="list-disc list-inside text-lg text-gray-800 space-y-3">
            {admissionsInfo.junior.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-cyan-500 mr-3 mt-1">●</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* General Admissions Information */}
        <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-100">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-cyan-700 text-center">General Information</h2>
          <ul className="list-disc list-inside text-lg text-gray-800 space-y-3">
            {admissionsInfo.general.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-cyan-500 mr-3 mt-1">●</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};


export default App;

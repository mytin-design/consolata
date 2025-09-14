import React, { useState, useEffect } from 'react';
import { BookOpen, GraduationCap, Users, CalendarDays, FlaskConical, Gavel, Handshake, Church, Brain, Palette, School, Award } from 'lucide-react'; // Importing relevant icons

// Hero Section Component for School Departments
const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white text-blue-900 py-16 px-4 md:py-20">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left Content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-in-down">
            Explore Our Diverse <br className="hidden md:block" /> Academic Departments.
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg mx-auto lg:mx-0 animate-fade-in-left">
            Dive into the heart of our learning community, where each department fosters specialized knowledge and growth.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-10 animate-fade-in-up">
            <button className="bg-cyan-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-cyan-700 transition duration-300 ease-in-out shadow-xl transform hover:scale-105">
              View All Departments
            </button>
            <button className="bg-transparent text-blue-900 border border-blue-300 hover:border-cyan-400 py-3 px-8 rounded-lg transition duration-300 ease-in-out shadow-md transform hover:scale-105">
              Contact Us
            </button>
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-6 animate-fade-in-up">
            <div className="flex -space-x-2 overflow-hidden">
              <img className="inline-block h-10 w-10 rounded-full ring-2 ring-blue-300" src="https://placehold.co/40x40/ADD8E6/000000?text=D1" alt="Department Icon 1" />
              <img className="inline-block h-10 w-10 rounded-full ring-2 ring-blue-300" src="https://placehold.co/40x40/ADD8E6/000000?text=D2" alt="Department Icon 2" />
              <img className="inline-block h-10 w-10 rounded-full ring-2 ring-blue-300" src="https://placehold.co/40x40/ADD8E6/000000?text=D3" alt="Department Icon 3" />
            </div>
            <span className="text-lg font-semibold text-gray-700">
              <span className="text-cyan-600">+10</span> Dedicated Departments
            </span>
          </div>
        </div>

        {/* Right Image Showcase - Department themed */}
        <div className="lg:w-1/2 relative flex justify-center items-center p-8 animate-fade-in-right">
          {/* Main larger image */}
          <div className="relative bg-gray-100 rounded-3xl p-6 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 ease-in-out border border-blue-200">
            <img src="https://placehold.co/350x300/A0B2E1/2D3748?text=Classroom+Learning" alt="Classroom Learning" className="w-full h-auto rounded-2xl object-cover" />
            <div className="absolute bottom-4 left-4 right-4 bg-white bg-opacity-80 backdrop-blur-sm rounded-xl p-3 flex justify-between items-center border border-gray-200">
              <div>
                <p className="text-gray-700 text-sm">Interactive Learning</p>
                <p className="text-blue-900 font-bold">In Every Department</p>
              </div>
              <button className="bg-cyan-600 text-white rounded-full p-2 text-sm">
                <GraduationCap className="h-4 w-4" />
              </button>
            </div>
          </div>
          {/* Smaller overlapping images */}
          <div className="absolute -bottom-8 left-0 transform -rotate-6 bg-gray-100 rounded-3xl p-4 shadow-xl opacity-90 hover:rotate-0 transition-transform duration-500 ease-in-out hidden sm:block border border-blue-200">
            <img src="https://placehold.co/180x150/B8D2F8/2D3748?text=Science+Dept" alt="Science Department" className="w-full h-auto rounded-lg object-cover" />
            <div className="absolute bottom-2 left-2 right-2 bg-white bg-opacity-80 backdrop-blur-sm rounded-md p-1 text-xs text-blue-900 border border-gray-200">
              <p className="text-gray-700">Science Department</p>
              <p className="font-bold">Innovation</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 transform rotate-12 bg-gray-100 rounded-3xl p-4 shadow-xl opacity-90 hover:rotate-0 transition-transform duration-500 ease-in-out hidden sm:block border border-blue-200">
            <img src="https://placehold.co/180x150/C8E1FF/2D3748?text=Sports+Dept" alt="Sports Department" className="w-full h-auto rounded-lg object-cover" />
            <div className="absolute bottom-2 left-2 right-2 bg-white bg-opacity-80 backdrop-blur-sm rounded-md p-1 text-xs text-blue-900 border border-gray-200">
              <p className="text-gray-700">Sports Department</p>
              <p className="font-bold">Athletics</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// School Departments Section
const SchoolDepartments = () => {
  const departments = [
    { name: "Primary School", icon: <School className="inline-block mr-2 h-5 w-5" /> },
    { name: "Junior Secondary", icon: <School className="inline-block mr-2 h-5 w-5" /> },
    { name: "Mathematics", icon: <Brain className="inline-block mr-2 h-5 w-5" /> },
    { name: "Languages", icon: <BookOpen className="inline-block mr-2 h-5 w-5" /> },
    { name: "Academics", icon: <GraduationCap className="inline-block mr-2 h-5 w-5" /> },
    { name: "Sports and Games", icon: <Award className="inline-block mr-2 h-5 w-5" /> },
    { name: "Clubs and Societies", icon: <Users className="inline-block mr-2 h-5 w-5" /> },
    { name: "Chapel", icon: <Church className="inline-block mr-2 h-5 w-5" /> },
    { name: "Guidance & Counselling", icon: <Handshake className="inline-block mr-2 h-5 w-5" /> },
    { name: "Science", icon: <FlaskConical className="inline-block mr-2 h-5 w-5" /> },
    { name: "Humanities", icon: <Gavel className="inline-block mr-2 h-5 w-5" /> },
    { name: "Arts & Creativity", icon: <Palette className="inline-block mr-2 h-5 w-5" /> }, // Renamed from "Other Departments"
  ];

  return (
    <section className="bg-gray-50 py-8 px-4 border-t border-b border-gray-200 overflow-x-auto scrollbar-hide">
      <div className="flex space-x-6 justify-center py-2">
        {departments.map((dept, index) => (
          <button key={index} className="flex items-center bg-blue-100 text-blue-800 hover:text-cyan-800 hover:bg-cyan-100 px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition duration-300 ease-in-out shadow-sm">
            {dept.icon} {dept.name}
          </button>
        ))}
      </div>
    </section>
  );
};

// Featured Department Program/Initiative Component
const FeaturedProgram = () => {
  const calculateTimeLeft = () => {
    // Example target date for a department event/registration
    const difference = +new Date("2025-09-01T09:00:00") - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = [];
  Object.keys(timeLeft).forEach((interval) => {
    if (!timeLeft[interval]) {
      return;
    }
    timerComponents.push(
      <div key={interval} className="flex flex-col items-center bg-blue-100 rounded-lg p-3 w-20 text-center shadow-inner">
        <span className="text-2xl font-bold text-blue-900">{timeLeft[interval] < 10 && interval !== 'days' ? '0' + timeLeft[interval] : timeLeft[interval]}</span>
        <span className="text-xs text-gray-700">{interval}</span>
      </div>
    );
  });

  return (
    <section className="bg-gradient-to-br from-white to-blue-50 text-blue-900 py-16 px-4 md:py-20">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-center gap-12">
        {/* Left: Department Program Image */}
        <div className="lg:w-1/2 flex justify-center">
          <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-blue-300 transform hover:scale-105 transition-transform duration-300 ease-in-out">
            <img
              src="https://placehold.co/600x600/D0E0FF/000000?text=Math+Olympiad"
              alt="Featured Department Program"
              className="w-full h-auto object-cover rounded-3xl"
            />
            {/* Optional Overlay / Tag */}
            <div className="absolute top-4 left-4 bg-white bg-opacity-80 backdrop-blur-sm text-blue-900 text-xs px-3 py-1 rounded-full font-semibold border border-gray-200">
              FEATURED DEPARTMENT INITIATIVE
            </div>
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <p className="text-gray-700 mb-2">Registration Closes: Aug 31, 2025</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Mathematics Department: Annual Olympiad</h2>

          <p className="text-gray-700 text-lg mb-4">Registration closes in</p>
          <div className="flex justify-center lg:justify-start space-x-4 mb-8">
            {timerComponents.length ? timerComponents : <span className="text-lg text-gray-700">Registration closed!</span>}
          </div>

          <div className="flex items-center justify-center lg:justify-start mb-8 space-x-3">
            <img src="https://placehold.co/40x40/ADD8E6/000000?text=M" alt="Department Head" className="w-10 h-10 rounded-full ring-2 ring-cyan-500" />
            <div>
              <p className="text-gray-700 text-sm">Department Head</p>
              <p className="text-blue-900 font-semibold text-lg">Prof. E. Davies</p>
            </div>
          </div>

          <div className="flex justify-center lg:justify-start gap-4">
            <button className="bg-cyan-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-cyan-700 transition duration-300 ease-in-out shadow-lg transform hover:scale-105">
              Register Now
            </button>
            <button className="bg-transparent text-blue-900 border border-blue-300 hover:border-cyan-400 p-3 rounded-lg transition duration-300 ease-in-out shadow-md">
              <span className="sr-only">Next</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Program Card Component (Reusable for Department Offerings)
const ProgramCard = ({ imageUrl, category, title, coordinator, highlights }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden p-4 border border-gray-200 transform hover:scale-105 transition-transform duration-300 ease-in-out group">
      <div className="relative mb-4">
        <img src={imageUrl} alt={title} className="w-full h-auto rounded-xl object-cover aspect-square" />
        <div className="absolute top-2 right-2 bg-white bg-opacity-80 backdrop-blur-sm text-blue-900 text-xs px-3 py-1 rounded-full font-semibold flex items-center border border-gray-200">
          <CalendarDays className="h-3 w-3 mr-1" /> {category}
        </div>
      </div>
      <h3 className="text-xl font-bold text-blue-900 mb-2">{title}</h3>
      <div className="flex items-center mb-4 text-gray-700 text-sm">
        <img src={`https://placehold.co/24x24/ADD8E6/000000?text=${coordinator.charAt(1)}`} alt={coordinator} className="w-6 h-6 rounded-full mr-2 ring-1 ring-cyan-500" />
        <span>{coordinator}</span>
        <button className="ml-auto text-gray-500 hover:text-cyan-600">
          <Award className="h-5 w-5" />
        </button>
        <span className="text-gray-500 text-sm ml-1">{highlights}</span>
      </div>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">Learn More</p>
          <p className="text-cyan-600 font-bold text-lg">Explore</p>
        </div>
        <button className="bg-cyan-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-cyan-700 transition duration-300 ease-in-out shadow-md">
          Details
        </button>
      </div>
    </div>
  );
};

// Department Spotlights Section (now showcasing specific initiatives/courses)
const DepartmentSpotlights = () => {
  const departmentOfferings = [
    {
      id: 1,
      imageUrl: "https://placehold.co/300x300/D0E0FF/000000?text=Advanced+Algebra",
      category: "Mathematics",
      title: "Advanced Algebra Course",
      coordinator: "Ms. A. Sharma",
      highlights: "Critical Thinking",
    },
    {
      id: 2,
      imageUrl: "https://placehold.co/300x300/D0E0FF/000000?text=Creative+Writing",
      category: "Languages",
      title: "Creative Writing Workshop",
      coordinator: "Mr. D. Lee",
      highlights: "Expressive Skills",
    },
    {
      id: 3,
      imageUrl: "https://placehold.co/300x300/D0E0FF/000000?text=Basketball+Camp",
      category: "Sports & Games",
      title: "Summer Basketball Camp",
      coordinator: "Coach E. Brown",
      highlights: "Skill Development",
    },
    {
      id: 4,
      imageUrl: "https://placehold.co/300x300/D0E0FF/000000?text=Physics+Research",
      category: "Science",
      title: "Physics Research Program",
      coordinator: "Dr. K. Patel",
      highlights: "Scientific Inquiry",
    },
    {
      id: 5,
      imageUrl: "https://placehold.co/300x300/D0E0FF/000000?text=Debate+Team",
      category: "Clubs & Societies",
      title: "Inter-School Debate Team",
      coordinator: "Ms. L. Green",
      highlights: "Public Speaking",
    },
    {
      id: 6,
      imageUrl: "https://placehold.co/300x300/D0E0FF/000000?text=Career+Guidance",
      category: "Guidance & Counselling",
      title: "Career Pathway Guidance",
      coordinator: "Mr. S. Khan",
      highlights: "Future Planning",
    },
  ];

  return (
    <section className="bg-gradient-to-br from-white to-blue-50 text-blue-900 py-16 px-4 md:py-20">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Departmental Initiatives & Programs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {departmentOfferings.map((program) => (
            <ProgramCard
              key={program.id}
              imageUrl={program.imageUrl}
              category={program.category}
              title={program.title}
              coordinator={program.coordinator}
              highlights={program.highlights}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Tailwind CSS Script - Always include this for Tailwind to work */}
      <script src="https://cdn.tailwindcss.com"></script>
      {/* Google Font Inter */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"></link>

      {/* Custom Tailwind CSS Configuration for animations (optional, can be moved to tailwind.config.js in a real project) */}
      <style>{`
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in-down { animation: fadeInDown 0.8s ease-out; }
        .animate-fade-in-left { animation: fadeInLeft 0.8s ease-out; }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out; }
        .animate-fade-in-right { animation: fadeInRight 0.8s ease-out; }

        /* Hide scrollbar for department categories */
        .scrollbar-hide {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
        }
      `}</style>

      <HeroSection />
      <SchoolDepartments />
      <FeaturedProgram />
      <DepartmentSpotlights />
    </div>
  );
};

export default App;

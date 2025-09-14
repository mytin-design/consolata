// App.jsx
import React from 'react';
import trdenis from './images/den.png'; // Importing the image for the science guide profile
// Main App component for the primary/junior school science lab section
function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-inter p-4 sm:p-8">
      {/* Header section with a scientific theme for young learners */}
      <header className="relative py-8 sm:py-12 bg-gradient-to-r from-cyan-100 to-blue-200 rounded-lg shadow-lg mb-8 text-center overflow-hidden">
        {/* Abstract background pattern for a fun, scientific feel */}
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 L 0 10" fill="none" stroke="#A0D8E6" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <circle cx="50" cy="50" r="40" stroke="#00BCD4" strokeWidth="2" className="animate-pulse" />
            <circle cx="50" cy="50" r="30" stroke="#00ACC1" strokeWidth="1.5" className="animate-spin-slow" />
          </svg>
        </div>
        <h1 className="relative text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-wider">
          <span className="block text-cyan-600 text-lg sm:text-2xl mb-2">The Little Scientists' Lab</span>
          Exploring the Wonders of Science
        </h1>
        <p className="relative mt-2 text-gray-700 text-sm sm:text-lg">
          Where Young Minds Discover and Grow
        </p>
      </header>

      {/* Main content container */}
      <div className="container mx-auto px-4">
        {/* Introduction section */}
        <section className="bg-blue-50 p-6 sm:p-8 rounded-lg shadow-xl mb-10 border border-cyan-400">
          <h2 className="text-2xl sm:text-4xl font-bold text-cyan-600 mb-4 border-b-2 border-cyan-400 pb-2">
            Our Learning Spaces: Fun, Safe, and Engaging!
          </h2>
          <p className="text-gray-800 leading-relaxed text-base sm:text-lg">
            At our school, we believe in hands-on learning! Our science labs are super fun places,
            filled with amazing tools and experiments designed to help primary and junior school
            students explore the world around them. We focus on making science exciting, safe,
            and easy to understand for everyone.
          </p>
        </section>

        {/* Gallery section for laboratory types */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {/* Breathing & Respiration Corner */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-cyan-400 transform hover:scale-105 transition-transform duration-300 ease-in-out">
            <img 
              src="https://placehold.co/600x400/E0F7FA/004D40?text=Breathing+Lab" 
              alt="Breathing & Respiration Corner" 
              className="w-full h-48 object-cover border-b border-cyan-300"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/E0F7FA/004D40?text=Image+Error"; }}
            />
            <div className="p-4 sm:p-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Breathing & Respiration Corner</h3>
              <p className="text-gray-700 text-sm">
                Discover how we breathe and how our bodies use air to get energy.
              </p>
            </div>
          </div>

          {/* Plant Life & Growth Study Area */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-cyan-400 transform hover:scale-105 transition-transform duration-300 ease-in-out">
            <img 
              src="https://placehold.co/600x400/E0F7FA/004D40?text=Plant+Growth" 
              alt="Plant Life & Growth Study Area" 
              className="w-full h-48 object-cover border-b border-cyan-300"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/E0F7FA/004D40?text=Image+Error"; }}
            />
            <div className="p-4 sm:p-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Plant Life & Growth Study Area</h3>
              <p className="text-gray-700 text-sm">
                Explore how plants grow, make their own food, and help our planet.
              </p>
            </div>
          </div>

          {/* Mixtures & Solutions Station */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-cyan-400 transform hover:scale-105 transition-transform duration-300 ease-in-out">
            <img 
              src="https://placehold.co/600x400/E0F7FA/004D40?text=Mixtures+Lab" 
              alt="Mixtures & Solutions Station" 
              className="w-full h-48 object-cover border-b border-cyan-300"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/E0F7FA/004D40?text=Image+Error"; }}
            />
            <div className="p-4 sm:p-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Mixtures & Solutions Station</h3>
              <p className="text-gray-700 text-sm">
                Learn about mixing things together and how some things dissolve.
              </p>
            </div>
          </div>

          {/* Simple Machines & Forces Zone */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-cyan-400 transform hover:scale-105 transition-transform duration-300 ease-in-out">
            <img 
              src="https://placehold.co/600x400/E0F7FA/004D40?text=Simple+Machines" 
              alt="Simple Machines & Forces Zone" 
              className="w-full h-48 object-cover border-b border-cyan-300"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/E0F7FA/004D40?text=Image+Error"; }}
            />
            <div className="p-4 sm:p-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Simple Machines & Forces Zone</h3>
              <p className="text-gray-700 text-sm">
                See how levers, pulleys, and ramps help us do work more easily.
              </p>
            </div>
          </div>

          {/* SI Units & Measurement Workshop */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-cyan-400 transform hover:scale-105 transition-transform duration-300 ease-in-out">
            <img 
              src="https://placehold.co/600x400/E0F7FA/004D40?text=SI+Units" 
              alt="SI Units & Measurement Workshop" 
              className="w-full h-48 object-cover border-b border-cyan-300"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/E0F7FA/004D40?text=Image+Error"; }}
            />
            <div className="p-4 sm:p-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">SI Units & Measurement Workshop</h3>
              <p className="text-gray-700 text-sm">
                Practice measuring length, weight, and time using standard units.
              </p>
            </div>
          </div>

          {/* Safety First! Area */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-cyan-400 transform hover:scale-105 transition-transform duration-300 ease-in-out">
            <img 
              src="https://placehold.co/600x400/E0F7FA/004D40?text=Safety+Gear" 
              alt="Safety First! Area" 
              className="w-full h-48 object-cover border-b border-cyan-300"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/E0F7FA/004D40?text=Image+Error"; }}
            />
            <div className="p-4 sm:p-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Safety First! Area</h3>
              <p className="text-gray-700 text-sm">
                Learn how to be safe and responsible during all our cool science activities.
              </p>
            </div>
          </div>
        </section>

        {/* Science Explorer Guide Profile Section */}
        <section className="bg-blue-50 p-6 sm:p-8 rounded-lg shadow-xl mb-10 border border-cyan-400">
          <h2 className="text-2xl sm:text-4xl font-bold text-cyan-600 mb-4 border-b-2 border-cyan-400 pb-2">
            Meet Our Science Explorer Guide
          </h2>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <img 
              src={trdenis}
              alt="Mr. King'ori Denis" 
              className="w-40 h-40 rounded-full object-cover border-4 border-cyan-500 shadow-md flex-shrink-0"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/180x180/0A192F/E0F7FA?text=Image+Error"; }}
            />
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-blue-800 mb-2">Mr. King'ori Denis</h3>
              <p className="text-gray-700 text-base sm:text-lg mb-3">
                <span className="font-bold text-cyan-600">Role:</span> Science Facilitator & Fun Experimenter
              </p>
              <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                Mr. Denis King'ori is our friendly science guide who loves making learning fun! With years of experience
                working with young scientists, he helps students explore amazing topics like breathing, plants, and how things mix.
                He makes sure everyone learns safely and has a fantastic time discovering the wonders of science.
              </p>
            </div>
          </div>
        </section>

        {/* Lab Images Section */}
        <section className="bg-blue-50 p-6 sm:p-8 rounded-lg shadow-xl mb-10 border border-cyan-400">
          <h2 className="text-2xl sm:text-4xl font-bold text-cyan-600 mb-4 border-b-2 border-cyan-400 pb-2">
            Adventures in Learning: Our Science Exploratorium
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-md border border-blue-200">
              <img 
                src="https://placehold.co/600x400/E0F7FA/004D40?text=Microscope+Fun" 
                alt="Microscope Marvels" 
                className="w-full h-48 object-cover border-b border-blue-100"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/E0F7FA/004D40?text=Image+Error"; }}
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-blue-800 mb-1">Microscope Marvels</h3>
                <p className="text-gray-700 text-sm">Peeking at tiny things, like cells and insect wings!</p>
              </div>
            </div>
            <div className="bg-white rounded-lg overflow-hidden shadow-md border border-blue-200">
              <img 
                src="https://placehold.co/600x400/E0F7FA/004D40?text=Energy+Motion" 
                alt="Energy & Motion Fun" 
                className="w-full h-48 object-cover border-b border-blue-100"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/E0F7FA/004D40?text=Image+Error"; }}
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-blue-800 mb-1">Energy & Motion Fun</h3>
                <p className="text-gray-700 text-sm">Playing with pushes and pulls, and how things move.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg overflow-hidden shadow-md border border-blue-200">
              <img 
                src="https://placehold.co/600x400/E0F7FA/004D40?text=Water+Cycle" 
                alt="Water Cycle Wonders" 
                className="w-full h-48 object-cover border-b border-blue-100"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/E0F7FA/004D40?text=Image+Error"; }}
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-blue-800 mb-1">Water Cycle Wonders</h3>
                <p className="text-gray-700 text-sm">Understanding how water goes up and comes down as rain!</p>
              </div>
            </div>
          </div>
        </section>

        {/* Previous Experiments Videos Section */}
        <section className="bg-blue-50 p-6 sm:p-8 rounded-lg shadow-xl mb-10 border border-cyan-400">
          <h2 className="text-2xl sm:text-4xl font-bold text-cyan-600 mb-4 border-b-2 border-cyan-400 pb-2">
            See Our Science Adventures in Action!
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-md border border-blue-200">
              <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
                {/* Placeholder for YouTube Embed - Please replace with actual relevant videos */}
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/g2J03bH9C8Y" // Example: "How plants grow" for kids
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-blue-800 mb-1">Our Plant Growth Experiment</h3>
                <p className="text-gray-700 text-sm">
                  Watch our seeds sprout and grow into amazing plants!
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg overflow-hidden shadow-md border border-blue-200">
              <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
                {/* Placeholder for YouTube Embed - Please replace with actual relevant videos */}
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/S2C_PqL7eR4" // Example: "States of Matter" for kids
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-blue-800 mb-1">Making Magical Mixtures</h3>
                <p className="text-gray-700 text-sm">
                  See how we mix different things and what happens!
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;

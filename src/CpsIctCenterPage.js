import React from 'react';
import trdenis from './images/den.png'; // Importing the image for the science guide profile

const App = () => {
  return (
    // Main container for the entire page, setting a white background and navy text styles.
    <div className="min-h-screen bg-white text-blue-900 font-sans antialiased">
      {/* Header section with a bright title and subtle sci-fi background */}
      <header className="relative py-24 text-center overflow-hidden rounded-b-3xl shadow-lg bg-blue-50 border-b-4 border-cyan-500/60">
        {/* Subtle background image for a sci-fi feel, with low opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10" 
          style={{ backgroundImage: "url('https://placehold.co/1920x1080/00FFFF/000000?text=KIDS+TECH+LAB')" }} // Cyan background with black text for kids
          role="img"
          aria-label="Kids Tech Lab Background"
        ></div>
        {/* Content of the header, positioned above the background image */}
        <div className="relative z-10 p-4">
          <h1 className="text-6xl md:text-8xl font-extrabold italic text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-cyan-700 drop-shadow-md leading-tight">
            YOUNG INNOVATORS' CYBER LAB
          </h1>
          <p className="text-3xl md:text-4xl text-blue-800 uppercase mt-4 tracking-wider font-light">
            CODING & ROBOTICS ADVENTURE ZONE
          </p>
          <p className="text-lg md:text-xl text-gray-700 mt-6 max-w-4xl mx-auto px-4">
            Get ready to explore, build, and code! We're creating the future with awesome robots, clever apps, and super cool digital worlds. Come join the adventure!
          </p>
        </div>
      </header>

      {/* Main content area, structured in a responsive grid */}
      <main className="container mx-auto p-6 lg:p-12 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left column: Our Tech Adventures */}
          <section className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-xl border border-cyan-400/50 hover:border-blue-700 transition duration-300 ease-in-out transform hover:-translate-y-1">
            <h2 className="text-4xl font-semibold text-blue-800 mb-8 pb-4 border-b border-cyan-500">Our Tech Adventures!</h2>

            {/* Past Creations & Discoveries section */}
            <div className="mb-10">
              <p className="text-2xl font-bold text-cyan-700 mb-3 flex items-center">
                <svg className="w-7 h-7 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>
                Our Coolest Creations & Discoveries
              </p>
              <ul className="list-disc list-inside text-gray-700 leading-relaxed text-lg pl-10 space-y-2">
                <li><span className="font-semibold">Robot Race Day:</span> We built and programmed mini-robots to race through mazes!</li>
                <li><span className="font-semibold">Secret Code Missions:</span> Learned to write secret messages with computer code, like a spy!</li>
                <li><span className="font-semibold">Game Design Challenge:</span> Created our own mini-games using Scratch and other fun tools.</li>
                <li><span className="font-semibold">Space Explorer Simulators:</span> Designed simple programs to simulate flying rockets to new planets!</li>
              </ul>
            </div>

            {/* Future Tech Missions section */}
            <div className="mb-10">
              <p className="text-2xl font-bold text-cyan-700 mb-3 flex items-center">
                <svg className="w-7 h-7 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Your Next Big Tech Missions!
              </p>
              <ul className="list-disc list-inside text-gray-700 leading-relaxed text-lg pl-10 space-y-2">
                <li><span className="font-semibold">Build a Weather Bot:</span> Program a robot to tell us about the weather using sensors!</li>
                <li><span className="font-semibold">Eco-Friendly City Design:</span> Use computer tools to design a smart city that helps the Earth.</li>
                <li><span className="font-semibold">Alien Language Decoders:</span> Learn how computers can translate strange patterns into messages!</li>
                <li><span className="font-semibold">Super Secure Digital Forts:</span> Discover how to protect your digital secrets with clever cyber locks.</li>
              </ul>
            </div>

            {/* How We Learn section */}
            <div className="mb-10">
              <p className="text-2xl font-bold text-cyan-700 mb-3 flex items-center">
                <svg className="w-7 h-7 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 4a1 1 0 010 2H6a1 1 0 110-2h8zm-1 4a1 1 0 11-2 0V7a1 1 0 112 0v3zm-4 3a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm-4 3a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm8 0a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1z" clipRule="evenodd"></path></svg>
                How We Explore & Build
              </p>
              <p className="text-gray-700 leading-relaxed text-lg pl-10">
                We learn by doing super cool things! Our lab is a safe and exciting place where we:
              </p>
              <ul className="list-disc list-inside text-gray-700 leading-relaxed text-lg pl-10 space-y-2 mt-2">
                <li>Play with robots and learn how to make them move and talk!</li>
                <li>Discover the secrets of how computers think and solve problems.</li>
                <li>Work together with friends to build amazing digital projects.</li>
                <li>Use our imaginations to invent new tech that helps people and the planet!</li>
              </ul>
            </div>

            {/* Our Lab Superpowers! section */}
            <div className="mb-8">
              <p className="text-2xl font-bold text-cyan-700 mb-3 flex items-center">
                <svg className="w-7 h-7 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 1000-2H7z" clipRule="evenodd"></path></svg>
                Our Lab Superpowers!
              </p>
              <ul className="value-list text-gray-700 list-disc list-inside space-y-3 text-lg pl-10">
                <li><span className="font-semibold text-blue-700">Creativity:</span> We love new ideas, no matter how wild!</li>
                <li><span className="font-semibold text-blue-700">Problem-Solving:</span> We're super good at figuring things out when they're tricky.</li>
                <li><span className="font-semibold text-blue-700">Teamwork:</span> We help each other learn and build together.</li>
                <li><span className="font-semibold text-blue-700">Curiosity:</span> We always ask "Why?" and "What if?"</li>
                <li><span className="font-semibold text-blue-700">Safety First:</span> We make sure everyone stays safe while having fun with tech!</li>
              </ul>
            </div>
          </section>

          {/* Right column: Meet Our Tech Guides */}
          <aside className="bg-white p-8 rounded-3xl shadow-xl border border-blue-600/50 hover:border-cyan-500 transition duration-300 ease-in-out transform hover:-translate-y-1 flex flex-col items-center text-center">
            <h2 className="text-3xl font-semibold text-blue-800 mb-8 pb-4 border-b border-cyan-500 w-full">Meet Our Tech Guides!</h2>

            {/* Profile image with a friendly, sci-fi ring effect */}
            <div className="bg-blue-100 rounded-full p-2 ring-4 ring-cyan-500/70 shadow-md mb-6">
              <img
                src={trdenis} 
                alt="Tr Denis, Chief Tech Adventure Guide"
                className="rounded-full w-48 h-48 object-cover border-4 border-blue-200"
              />
            </div>

            {/* Personnel details */}
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-700 mb-2">Tr. Denis</p>
              <p className="text-xl text-cyan-700 leading-tight">Chief Tech Adventure Guide</p>
              <p className="text-gray-600 mt-2 text-lg italic">Head of Young Innovators' Cyber Lab</p>
              <p className="text-gray-700 text-sm mt-4 px-4">
                Tr. Denis loves all things tech and can't wait to help you discover the magic of coding, robotics, and digital creation! They make learning about computers exciting and easy for everyone.
              </p>
            </div>

            {/* Parent & Guardian Comms Link section */}
            <div className="mt-10 pt-6 border-t border-gray-300/60 w-full">
                <h3 className="text-2xl font-semibold text-blue-800 mb-5">Parents & Guardians: Get in Touch!</h3>
                <p className="text-gray-700 mb-3 text-lg"><span className="text-cyan-700 font-medium">Lab Hotkey:</span> YI.CYBER.LAB.007</p>
                <p className="text-gray-700 mb-3 text-lg"><span className="text-cyan-700 font-medium">Direct Comms Channel:</span> (123) 456-7890</p>
                <p className="text-gray-700 mb-6 text-lg"><span className="text-cyan-700 font-medium">Data Uplink:</span> contact@younginnovators.edu</p>
                
                <button className="mt-4 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl shadow-lg hover:from-blue-700 hover:to-cyan-700 transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50">
                    ACTIVATE PARENT PORTAL
                </button>
            </div>
          </aside>
        </div>
      </main>

     
    </div>
  );
};

export default App;

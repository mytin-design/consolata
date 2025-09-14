import React, { useState, useRef, useEffect } from 'react';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa6'; // Renamed FaXTwitter to FaTwitter for clarity in name
import { FaXTwitter } from 'react-icons/fa6'; // Explicitly import FaXTwitter for the new Twitter logo
import { IoLogoWhatsapp } from 'react-icons/io5';
import { LuMessageSquare } from 'react-icons/lu'; // Using Lucide icon for chat bubble
import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from 'react-router-dom'; // Import Router components

const Footer = () => {
  const [showChatbot, setShowChatbot] = useState(false);
  const [messages, setMessages] = useState([]); // Stores [{ sender: 'user' | 'bot', text: '...' }]
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to the latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (userInput.trim() === '') return;

    const newMessage = { sender: 'user', text: userInput.trim() };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
      // Define the chatbot's persona and initial prompt for context
      const chatHistory = [
        { role: "user", parts: [{ text: "You are a helpful and friendly chatbot for a school called 'Consolata School - Nyeri (Primary & Js)'. Your purpose is to provide information about the school, its programs, admissions, and general inquiries. Always maintain a polite and informative tone. If you don't know the answer, politely state that you can't provide that information and suggest checking the official school website or contacting the school directly." }] },
        { role: "model", parts: [{ text: "Hello! I'm your virtual assistant for Consolata School - Nyeri. How can I help you today?" }] },
        { role: "user", parts: [{ text: newMessage.text }] } // User's actual message
      ];

      // Replace with your Gemini API Key if you have one, otherwise leave blank for Canvas
      const apiKey = "AIzaSyAST-bCIsmA2wT_DZJEv6iOFNrxOqZe8gU";
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

      const payload = { contents: chatHistory };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (result.candidates && result.candidates.length > 0 &&
          result.candidates[0].content && result.candidates[0].content.parts &&
          result.candidates[0].content.parts.length > 0) {
        const botResponse = result.candidates[0].content.parts[0].text;
        setMessages((prevMessages) => [...prevMessages, { sender: 'bot', text: botResponse }]);
      } else {
        setMessages((prevMessages) => [...prevMessages, { sender: 'bot', text: 'I apologize, but I could not get a response. Please try again later or contact the school directly.' }]);
      }
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      setMessages((prevMessages) => [...prevMessages, { sender: 'bot', text: 'There was an error connecting to the chatbot. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-200 font-mono tracking-wide py-12 px-6 relative overflow-hidden">
      {/* Futuristic background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob top-10 left-10"></div>
        <div className="absolute w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000 top-0 right-10"></div>
        <div className="absolute w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000 bottom-10 left-20"></div>
      </div>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">
        {/* Important Links */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-teal-400 uppercase border-b-2 border-teal-400 pb-2">Important Links</h4>
         <nav className="flex flex-col space-y-2">
  {/* Phone number should remain a normal <a> tag */}
  <a href="tel:0719444041" className="text-gray-300 hover:text-teal-400 transition-colors duration-300 transform hover:translate-x-1">
    Online Support
  </a>

  {/* Internal pages using NavLink */}
  <NavLink
    to="/cpsPrimary"
    className={({ isActive }) =>
      `text-gray-300 hover:text-teal-400 transition-colors duration-300 transform hover:translate-x-1 ${isActive ? 'font-semibold text-teal-400' : ''}`
    }
  >
    Lower School
  </NavLink>

  <NavLink
    to="/cpsPrimary"
    className={({ isActive }) =>
      `text-gray-300 hover:text-teal-400 transition-colors duration-300 transform hover:translate-x-1 ${isActive ? 'font-semibold text-teal-400' : ''}`
    }
  >
    Middle School
  </NavLink>

  <NavLink
    to="/cpsJs"
    className={({ isActive }) =>
      `text-gray-300 hover:text-teal-400 transition-colors duration-300 transform hover:translate-x-1 ${isActive ? 'font-semibold text-teal-400' : ''}`
    }
  >
    Junior Secondary School
  </NavLink>

  {/* External PHP link should remain a normal <a> tag */}
 <NavLink
    to="/privacyPolicy"
    className={({ isActive }) =>
      `text-gray-300 hover:text-teal-400 transition-colors duration-300 transform hover:translate-x-1 ${isActive ? 'font-semibold text-teal-400' : ''}`
    }
  >
    Privacy Policy
  </NavLink>
</nav>
        </div>

        {/* Get In Touch */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-teal-400 uppercase border-b-2 border-teal-400 pb-2">Get In Touch</h4>
          <div className="flex flex-col space-y-2">
            <span className="text-gray-300">General Enquiries: <a href="tel:0799009363" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">0799009363</a></span>
            <span className="text-gray-300">Email: <a href="mailto:adnconsolataps@gmail.com" className="text-blue-400 hover:text-blue-300 transition-colors duration-300 break-all">adnconsolataps@gmail.com</a></span>
            <span className="text-gray-300">Admissions: <a href="tel:0799009363" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">0799009363</a></span>
            <span className="text-gray-300">Security: <a href="tel:0799009363" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">0799009363</a></span>
            <span className="text-gray-300">Legal Office: <a href="mailto:adnconsolataps@gmail.com" className="text-blue-400 hover:text-blue-300 transition-colors duration-300 break-all">adnconsolataps@gmail.com</a></span>
            <span className="text-gray-300">Marketing: <a href="tel:0719444041" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">0719444041</a></span>
          </div>
        </div>

        {/* Follow Us */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-teal-400 uppercase border-b-2 border-teal-400 pb-2">Follow Us</h4>
          <div className="flex space-x-4">
            {/* Social icons using react-icons */}
            <a href="#" title="Facebook" className="text-gray-400 hover:text-blue-600 transition-colors duration-300 text-3xl"> {/* text-3xl for icon size */}
              <FaFacebookF />
            </a>
            <a href="#" title="Instagram" className="text-gray-400 hover:text-pink-500 transition-colors duration-300 text-3xl">
              <FaInstagram />
            </a>
            <a title="X (Twitter)" href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-3xl">
              <FaXTwitter />
            </a>
            <a href="#" title="Youtube" className="text-gray-400 hover:text-red-600 transition-colors duration-300 text-3xl">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Message Form */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-teal-400 uppercase border-b-2 border-teal-400 pb-2">Leave us a message</h4>
          <p className="text-gray-400 text-sm">Your input about our school matters a lot. Let us know what you think.</p>
          <form action="./php/feedback.php" method="GET" className="flex flex-col space-y-3">
            <input
              type="email"
              placeholder="myemail@example.com"
              name="cpsdatamail"
              className="p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-200 placeholder-gray-500"
            />
            <input
              type="text"
              placeholder="I would like to..."
              name="cpsmessage"
              className="p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-200 placeholder-gray-500"
            />
            <button
              type="submit"
              className="self-end px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-md hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-black"
            >
              &rArr;
            </button>
          </form>
        </div>
      </div>

      <hr className="my-10 border-t-2 border-gray-700 relative z-10" />

      {/* Copyright */}
      <div className="text-center text-gray-500 text-sm relative z-10">
        <p>&copy;2025 Consolata School - Nyeri (Primary & Js). All Rights Reserved. <span>Designed by <a className='text-teal-400' href='tel:+254719444041'>Presence</a></span></p>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-4 z-50">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/254719444041?text=Hello%20Consolata%20School,%20I%20have%20a%20question%20about..."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
          title="Chat on WhatsApp"
        >
          <IoLogoWhatsapp className="w-8 h-8" /> {/* WhatsApp icon */}
        </a>

        {/* Chatbot Button */}
        <button
          onClick={() => setShowChatbot(!showChatbot)}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
          title="Open Chatbot"
        >
          <LuMessageSquare className="w-8 h-8" /> {/* Chat icon */}
        </button>
      </div>

      {/* Chatbot Window */}
      <div className={`fixed bottom-24 right-6 w-80 h-96 bg-gray-800 border border-blue-600 rounded-lg shadow-xl flex flex-col transition-all duration-500 ease-in-out z-50 ${showChatbot ? 'scale-100 opacity-100' : 'scale-75 opacity-0 pointer-events-none'}`}>
        {/* Chat Header */}
        <div className="flex justify-between items-center bg-gradient-to-r from-blue-700 to-purple-700 text-white p-4 rounded-t-lg">
          <h5 className="font-bold text-lg">School Chatbot</h5>
          <button onClick={() => setShowChatbot(false)} className="text-white hover:text-gray-200 text-xl transition-colors duration-200">&times;</button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto custom-scrollbar" style={{ scrollbarWidth: 'thin' }}>
          {messages.length === 0 && (
            <div className="text-center text-gray-400 mt-10">
              <p>Hello! I'm your virtual assistant for Consolata School - Nyeri. How can I help you today?</p>
            </div>
          )}
          {messages.map((msg, index) => (
            <div key={index} className={`mb-3 flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`rounded-lg p-3 max-w-[80%] ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="mb-3 flex justify-start">
              <div className="rounded-lg p-3 max-w-[80%] bg-gray-700 text-gray-200 animate-pulse">
                Thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} /> {/* For auto-scrolling */}
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700 flex">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 p-2 bg-gray-700 border border-gray-600 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-200 placeholder-gray-400"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-r-md transition-colors duration-200 flex-shrink-0"
            disabled={isLoading}
          >
            <svg className="w-6 h-6 transform rotate-45 -mt-1 -mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
            </svg>
          </button>
        </form>
      </div>

    

      {/* Add custom CSS for scrollbar styling specific to the chat messages div */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #333;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #60a5fa; /* blue-400 */
          border-radius: 10px;
          border: 2px solid #333;
        }
        .custom-scrollbar {
          scrollbar-color: #60a5fa #333; /* For Firefox */
          scrollbar-width: thin; /* For Firefox */
        }
        /* Keyframe animations for the blob effect */
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
import React, { useState, useEffect, useRef, useCallback } from 'react';
import chess1Img from './images/chess-1.JPG';
import programmingMotivationMp4 from './videos/Computer Programming Motivation.mp4';
import scouts001Img from './images/scouts001.jpg';
import dancersImg from './images/dancers.jpg';
import swimmingMov from './videos/swimming.MOV';
import karate1Img from './images/karate-1.JPG';
import karate11Img from './images/karate11.jpg';
import clubsMov from './videos/clubs.MOV';
import lab001Img from './images/lab001.jpg';
import grade4scienceMov from './videos/grade4science.MOV';
import parade001Img from './images/parade001.jpg';
import karateImg from './images/karate.jpg';
import lab3Img from './images/lab-3.JPG';
import consofun2Img from './images/consofun2.jpg';
import lab2Img from './images/lab2.JPG';
import lab3bImg from './images/lab3.JPG';
import mentorship2Img from './images/mentorship2.JPG';
import mentorship1Img from './images/mentorship1.JPG';
import parade3Img from './images/parade-3.JPG';
import parade1Img from './images/parade1.jpg';
import exam from './images/cpsclass4.jpg'; // Placeholder for exam image
import juniorsch from './images/cpsimg5.jpg'
import prytrip from './images/grade4-5trip.jpg'; // Placeholder for primary school trip image
import contest from './images/exam-2.JPG';



  const mediaItems = [
    { src: chess1Img, type: 'image' },
    { src: programmingMotivationMp4, type: 'video' },
    { src: scouts001Img, type: 'image' },
    { src: dancersImg, type: 'image' },
    { src: swimmingMov, type: 'video' },
    { src: karate1Img, type: 'image' },
    { src: karate11Img, type: 'image' },
    { src: clubsMov, type: 'video' },
    { src: lab001Img, type: 'image' },
    { src: scouts001Img, type: 'image' },
    { src: grade4scienceMov, type: 'video' },
    { src: parade001Img, type: 'image' },
    { src: dancersImg, type: 'image' },
    { src: programmingMotivationMp4, type: 'video' },
    { src: karateImg, type: 'image' },
    { src: lab3Img, type: 'image' },
    { src: programmingMotivationMp4, type: 'video' },
    { src: consofun2Img, type: 'image' },
    { src: lab001Img, type: 'image' },
    { src: programmingMotivationMp4, type: 'video' },
    { src: lab2Img, type: 'image' },
    { src: lab3bImg, type: 'image' },
    { src: programmingMotivationMp4, type: 'video' },
    { src: mentorship2Img, type: 'image' },
    { src: mentorship1Img, type: 'image' },
    { src: programmingMotivationMp4, type: 'video' },
    { src: parade3Img, type: 'image' },
    { src: parade1Img, type: 'image' },
    { src: programmingMotivationMp4, type: 'video' },
    { src: parade001Img, type: 'image' },
  ];

  const EventsPage = () => {
  // Lightbox state
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const lightboxContentRef = useRef(null);

  // Chat popover state
  const [isChatPopoverOpen, setIsChatPopoverOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const chatPopoverRef = useRef(null);
  const chatResultRef = useRef(null);
  const chatTextareaRef = useRef(null);

  // Function to open the lightbox
  const openLightbox = useCallback((src, type) => {
    const index = mediaItems.findIndex(item => item.src === src && item.type === type);
    if (index !== -1) {
      setCurrentMediaIndex(index);
      setIsLightboxOpen(true);
    }
  }, []);

  // Effect to update lightbox content when currentMediaIndex or isLightboxOpen changes
  useEffect(() => {
    if (isLightboxOpen && lightboxContentRef.current) {
      const item = mediaItems[currentMediaIndex];
      lightboxContentRef.current.innerHTML = ''; // Clear previous content

      let mediaElement;
      if (item.type === 'image') {
        mediaElement = document.createElement('img');
        mediaElement.src = item.src;
        mediaElement.alt = 'Gallery Image';
        mediaElement.className = 'max-w-full max-h-[80vh] object-contain rounded-lg shadow-xl';
      } else if (item.type === 'video') {
        mediaElement = document.createElement('video');
        mediaElement.src = item.src;
        mediaElement.controls = true;
        mediaElement.muted = false; // Unmute video in lightbox
        mediaElement.autoplay = true; // Autoplay video
        mediaElement.className = 'max-w-full max-h-[80vh] object-contain rounded-lg shadow-xl';
      }
      if (mediaElement) {
        lightboxContentRef.current.appendChild(mediaElement);
      }
    }
  }, [isLightboxOpen, currentMediaIndex]);

  // Function to close the lightbox
  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
    if (lightboxContentRef.current) {
      // Stop any playing video when closing
      const videoElement = lightboxContentRef.current.querySelector('video');
      if (videoElement) {
        videoElement.pause();
        videoElement.currentTime = 0;
      }
      lightboxContentRef.current.innerHTML = ''; // Clear content
    }
  }, []);

  // Navigate to previous media in lightbox
  const prevMedia = useCallback(() => {
    setCurrentMediaIndex(prevIndex => (prevIndex - 1 + mediaItems.length) % mediaItems.length);
  }, []);

  // Navigate to next media in lightbox
  const nextMedia = useCallback(() => {
    setCurrentMediaIndex(prevIndex => (prevIndex + 1) % mediaItems.length);
  }, []);

  // Handle chat message submission
  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = { text: chatInput, sender: 'user' };
    setChatMessages(prevMessages => [...prevMessages, userMessage]);
    setChatInput('');

    // Scroll to bottom after adding message
    if (chatResultRef.current) {
      chatResultRef.current.scrollTop = chatResultRef.current.scrollHeight;
    }

    // Simulate a bot response using Gemini API
    try {
      const chatHistory = [{ role: "user", parts: [{ text: chatInput }] }];
      const payload = { contents: chatHistory };
      const apiKey = "AIzaSyAST-bCIsmA2wT_DZJEv6iOFNrxOqZe8gU"; // Canvas will automatically provide the API key
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.candidates && result.candidates.length > 0 &&
          result.candidates[0].content && result.candidates[0].content.parts &&
          result.candidates[0].content.parts.length > 0) {
        const botResponseText = result.candidates[0].content.parts[0].text;
        const botMessage = { text: botResponseText, sender: 'bot' };
        setChatMessages(prevMessages => [...prevMessages, botMessage]);
      } else {
        const errorMessage = { text: 'Bot: Sorry, I could not generate a response.', sender: 'bot' };
        setChatMessages(prevMessages => [...prevMessages, errorMessage]);
      }
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      const errorMessage = { text: 'Bot: There was an error processing your request.', sender: 'bot' };
      setChatMessages(prevMessages => [...prevMessages, errorMessage]);
    }

    // Scroll to bottom again after bot response
    if (chatResultRef.current) {
      chatResultRef.current.scrollTop = chatResultRef.current.scrollHeight;
    }
  };

  // Effect for auto-scrolling chat to bottom
  useEffect(() => {
    if (chatResultRef.current) {
      chatResultRef.current.scrollTop = chatResultRef.current.scrollHeight;
    }
  }, [chatMessages]);

  // Effect to focus on textarea when popover opens
  useEffect(() => {
    if (isChatPopoverOpen && chatTextareaRef.current) {
      chatTextareaRef.current.focus();
    }
  }, [isChatPopoverOpen]);

  // Effect for clicking outside the chat popover to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatPopoverRef.current && !chatPopoverRef.current.contains(event.target) &&
          !event.target.closest('[data-popover-target="chat-popover"]')) { // Exclude buttons that open the popover
        setIsChatPopoverOpen(false);
      }
    };

    if (isChatPopoverOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isChatPopoverOpen]);


  return (
    <main className="vn-wrapper min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 font-inter">
      {/* Academic Events Section */}
      <section className="section mb-12">
        <div className="section-container mx-auto max-w-7xl">
          <div className="section-wrapper bg-white shadow-lg rounded-xl p-6 sm:p-8">
            <header className="section-header mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <hgroup className="hgroup">
                <h1 className="headline-1 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  CPS Event Calendar Year 2025
                </h1>
              </hgroup>
              <div className="cta-group mt-4 sm:mt-0 flex flex-wrap gap-3">
                <a
                  href="#"
                  className="btn filled primary bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition duration-300 ease-in-out shadow-md"
                >
                  <span className="state-layer text-sm font-medium">Junior School</span>
                </a>
                <a
                  href="#"
                  className="btn filled secondary bg-gray-200 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-300 transition duration-300 ease-in-out shadow-md"
                >
                  <span className="state-layer text-sm font-medium">Primary School</span>
                </a>
              </div>
            </header>
            <hgroup className="hgroup mb-8">
              <p className="subheading text-xl font-semibold text-gray-700">
                UPCOMING TERM II ACADEMIC EVENTS
              </p>
            </hgroup>
            <ul className="section-cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <li className="card bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out">
                <button
                  onClick={() => setIsChatPopoverOpen(true)}
                  data-popover-target="chat-popover"
                  className="card-wrap w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
                >
                  <figure className="figure">
                    <div className="visual">
                      <img
                        className="img w-full h-44 object-cover rounded-t-lg"
                        src={exam}
                        alt="cps students doing an exam"
                      />
                    </div>
                    <div className="figcaption p-4 text-gray-800 font-medium">
                      End Term II Exams 2025 | End of July 2025
                    </div>
                  </figure>
                </button>
              </li>
              <li className="card bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out">
                <button
                  onClick={() => setIsChatPopoverOpen(true)}
                  data-popover-target="chat-popover"
                  className="card-wrap w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
                >
                  <figure className="figure">
                    <div className="visual">
                      <img
                        className="img w-full h-44 object-cover rounded-t-lg"
                        src={juniorsch}
                        alt="Junior School Academic Trip"
                      />
                    </div>
                    <div className="figcaption p-4 text-gray-800 font-medium">
                      Junior School Academic Trip | August Holiday 2025
                    </div>
                  </figure>
                </button>
              </li>
              <li className="card bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out">
                <button
                  onClick={() => setIsChatPopoverOpen(true)}
                  data-popover-target="chat-popover"
                  className="card-wrap w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
                >
                  <figure className="figure">
                    <div className="visual">
                      <img
                        className="img w-full h-44 object-cover rounded-t-lg"
                        src={prytrip}
                        alt="Scouts"
                      />
                    </div>
                    <div className="figcaption p-4 text-gray-800 font-medium">
                      Lower Primary School (1,2,& 3) Academic Trip. | 11 July 2025
                    </div>
                  </figure>
                </button>
              </li>
              <li className="card bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out">
                <button
                  onClick={() => setIsChatPopoverOpen(true)}
                  data-popover-target="chat-popover"
                  className="card-wrap w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
                >
                  <figure className="figure">
                    <div className="visual">
                      <img
                        className="img w-full h-44 object-cover rounded-t-lg"
                        src={contest}
                        alt="Contest"
                      />
                    </div>
                    <div className="figcaption p-4 text-gray-800 font-medium">
                      Mathematics Contest | 5 July 2025
                    </div>
                  </figure>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <hr className="my-12 border-gray-300" />

      {/* Co-Curricular Events Section */}
      <div id="upevents" className="upevents mb-12">
        <div className="uptitlebox text-center mb-8">
          <p className="uptitle somefont text-2xl sm:text-3xl font-bold text-gray-800 uppercase">
            UPCOMING TERM II CO-CURRICULAR EVENTS
          </p>
        </div>
        <div className="upevbox mx-auto max-w-7xl">
          <div className="up-evs grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Ball Games */}
            <div className="upevmain upev1main bg-white shadow-lg rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="up-ev-1 up-box flex-shrink-0 relative">
                <img
                  src={karate11Img}
                  width="80"
                  height="80"
                  alt="CPS Games"
                  className="up-ev-img ev1-img rounded-full object-cover w-20 h-20 border-2 border-blue-600"
                />
                <div className="up-ev-abs ev1-abs absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-2 shadow-md flex items-center justify-center">
                  <svg
                    width="20px"
                    height="20px"
                    viewBox="0 0 20 20"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                    className="text-white"
                  >
                    <path d="M0 0L20 0L20 20L0 20L0 0Z" id="path_1" fill="none" />
                    <clipPath id="mask_1">
                      <use xlinkHref="#path_1" />
                    </clipPath>
                    <g id="Calendar-icon">
                      <path d="M0 0L20 0L20 20L0 20L0 0Z" id="Background" fill="#FFFFFF" fillOpacity="0" fillRule="evenodd" stroke="none" />
                      <g clipPath="url(#mask_1)">
                        <path d="M3.75 1.25L3.75 2.5L3.125 2.5C2.09473 2.5 1.25 3.34473 1.25 4.375L1.25 15.625C1.25 16.6553 2.09473 17.5 3.125 17.5L15.625 17.5C16.6553 17.5 17.5 16.6553 17.5 15.625L17.5 4.375C17.5 3.34473 16.6553 2.5 15.625 2.5L15 2.5L15 1.25L13.75 1.25L13.75 2.5L5 2.5L5 1.25L3.75 1.25ZM3.125 3.75L3.75 3.75L3.75 5L5 5L5 3.75L13.75 3.75L13.75 5L15 5L15 3.75L15.625 3.75C15.9766 3.75 16.25 4.02344 16.25 4.375L16.25 6.25L2.5 6.25L2.5 4.375C2.5 4.02344 2.77344 3.75 3.125 3.75L3.125 3.75ZM2.5 7.5L16.25 7.5L16.25 15.625C16.25 15.9766 15.9766 16.25 15.625 16.25L3.125 16.25C2.77344 16.25 2.5 15.9766 2.5 15.625L2.5 7.5ZM6.25 8.75L6.25 10L7.5 10L7.5 8.75L6.25 8.75ZM8.75 8.75L8.75 10L10 10L10 8.75L8.75 8.75ZM11.25 8.75L11.25 10L12.5 10L12.5 8.75L11.25 8.75ZM13.75 8.75L13.75 10L15 10L15 8.75L13.75 8.75ZM3.75 11.25L3.75 12.5L5 12.5L5 11.25L3.75 11.25ZM6.25 11.25L6.25 12.5L7.5 12.5L7.5 11.25L6.25 11.25ZM8.75 11.25L8.75 12.5L10 12.5L10 11.25L8.75 11.25ZM11.25 11.25L11.25 12.5L12.5 12.5L12.5 11.25L11.25 11.25ZM13.75 11.25L13.75 12.5L15 12.5L15 11.25L13.75 11.25ZM3.75 13.75L3.75 15L5 15L5 13.75L3.75 13.75ZM6.25 13.75L6.25 15L7.5 15L7.5 13.75L6.25 13.75ZM8.75 13.75L8.75 15L10 15L10 13.75L8.75 13.75Z" id="Shape" fill="currentColor" fillRule="evenodd" stroke="none" />
                      </g>
                    </g>
                  </svg>
                  <span className="upev-abstitle ev1-title text-white text-xs ml-1">Thur 15/1/25</span>
                </div>
              </div>
              <div className="up-ev-mains up-ev1-main flex-grow">
                <div className="upevmaintitle upev1maintitle mb-2">
                  <p className="evmaint ev1maint text-orange-600 font-bold text-lg uppercase">
                    Karate Tournament
                  </p>
                  <p className="evmaintimes ev1maintimes text-blue-800 text-sm">
                    July 12th July 2025
                  </p>
                </div>
                <div className="evmaintext ev1maintext">
                  <p className="evmaintxt ev1maintxt text-gray-700">
                    At TumuTumu girls high school, we will have a Karate tournament for all students ...
                  </p>
                </div>
              </div>
            </div>

            {/* Drama Festivals */}
            <div className="upevmain upev2main bg-white shadow-lg rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="up-ev-1 up-box flex-shrink-0 relative">
                <img
                  src={karate1Img}
                  width="80"
                  height="80"
                  alt="CPS Games"
                  className="up-ev-img up2-img rounded-full object-cover w-20 h-20 border-2 border-blue-600"
                />
                <div className="up-ev-abs ev2-abs absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-2 shadow-md flex items-center justify-center">
                  <svg
                    width="20px"
                    height="20px"
                    viewBox="0 0 20 20"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                    className="text-white"
                  >
                    <path d="M0 0L20 0L20 20L0 20L0 0Z" id="path_1" fill="none" />
                    <clipPath id="mask_1">
                      <use xlinkHref="#path_1" />
                    </clipPath>
                    <g id="Calendar-icon">
                      <path d="M0 0L20 0L20 20L0 20L0 0Z" id="Background" fill="#FFFFFF" fillOpacity="0" fillRule="evenodd" stroke="none" />
                      <g clipPath="url(#mask_1)">
                        <path d="M3.75 1.25L3.75 2.5L3.125 2.5C2.09473 2.5 1.25 3.34473 1.25 4.375L1.25 15.625C1.25 16.6553 2.09473 17.5 3.125 17.5L15.625 17.5C16.6553 17.5 17.5 16.6553 17.5 15.625L17.5 4.375C17.5 3.34473 16.6553 2.5 15.625 2.5L15 2.5L15 1.25L13.75 1.25L13.75 2.5L5 2.5L5 1.25L3.75 1.25ZM3.125 3.75L3.75 3.75L3.75 5L5 5L5 3.75L13.75 3.75L13.75 5L15 5L15 3.75L15.625 3.75C15.9766 3.75 16.25 4.02344 16.25 4.375L16.25 6.25L2.5 6.25L2.5 4.375C2.5 4.02344 2.77344 3.75 3.125 3.75L3.125 3.75ZM2.5 7.5L16.25 7.5L16.25 15.625C16.25 15.9766 15.9766 16.25 15.625 16.25L3.125 16.25C2.77344 16.25 2.5 15.9766 2.5 15.625L2.5 7.5ZM6.25 8.75L6.25 10L7.5 10L7.5 8.75L6.25 8.75ZM8.75 8.75L8.75 10L10 10L10 8.75L8.75 8.75ZM11.25 8.75L11.25 10L12.5 10L12.5 8.75L11.25 8.75ZM13.75 8.75L13.75 10L15 10L15 8.75L13.75 8.75ZM3.75 11.25L3.75 12.5L5 12.5L5 11.25L3.75 11.25ZM6.25 11.25L6.25 12.5L7.5 12.5L7.5 11.25L6.25 11.25ZM8.75 11.25L8.75 12.5L10 12.5L10 11.25L8.75 11.25ZM11.25 11.25L11.25 12.5L12.5 12.5L12.5 11.25L11.25 11.25ZM13.75 11.25L13.75 12.5L15 12.5L15 11.25L13.75 11.25ZM3.75 13.75L3.75 15L5 15L5 13.75L3.75 13.75ZM6.25 13.75L6.25 15L7.5 15L7.5 13.75L6.25 13.75ZM8.75 13.75L8.75 15L10 15L10 13.75L8.75 13.75Z" id="Shape" fill="currentColor" fillRule="evenodd" stroke="none" />
                      </g>
                    </g>
                  </svg>
                  <span className="upev-abstitle upev-title text-white text-xs ml-1">Sat 5/7/25</span>
                </div>
              </div>
              <div className="up-ev-mains up-ev2-main flex-grow">
                <div className="upevmaintitle upev2maintitle mb-2">
                  <p className="evmaint ev2maint text-orange-600 font-bold text-lg uppercase">
                    Mathematics Contest
                  </p>
                  <p className="evmaintimes ev2maintimes text-blue-800 text-sm">
                    
                  </p>
                </div>
                <div className="evmaintext ev2maintext">
                  <p className="evmaintxt ev2maintxt text-gray-700">
                    Join us for the Mathematics contest preparations Term II year 2025 ...
                  </p>
                </div>
              </div>
            </div>

            {/* Chess Tournaments */}
            <div className="upevmain upev3main bg-white shadow-lg rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="up-ev-1 up-box flex-shrink-0 relative">
                <img
                  src={chess1Img}
                  width="80"
                  height="80"
                  alt="CPS Games"
                  className="up-ev-img up3-img rounded-full object-cover w-20 h-20 border-2 border-blue-600"
                />
                <div className="up-ev-abs ev3-abs absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-2 shadow-md flex items-center justify-center">
                  <svg
                    width="20px"
                    height="20px"
                    viewBox="0 0 20 20"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                    className="text-white"
                  >
                    <path d="M0 0L20 0L20 20L0 20L0 0Z" id="path_1" fill="none" />
                    <clipPath id="mask_1">
                      <use xlinkHref="#path_1" />
                    </clipPath>
                    <g id="Calendar-icon">
                      <path d="M0 0L20 0L20 20L0 20L0 0Z" id="Background" fill="#FFFFFF" fillOpacity="0" fillRule="evenodd" stroke="none" />
                      <g clipPath="url(#mask_1)">
                        <path d="M3.75 1.25L3.75 2.5L3.125 2.5C2.09473 2.5 1.25 3.34473 1.25 4.375L1.25 15.625C1.25 16.6553 2.09473 17.5 3.125 17.5L15.625 17.5C16.6553 17.5 17.5 16.6553 17.5 15.625L17.5 4.375C17.5 3.34473 16.6553 2.5 15.625 2.5L15 2.5L15 1.25L13.75 1.25L13.75 2.5L5 2.5L5 1.25L3.75 1.25ZM3.125 3.75L3.75 3.75L3.75 5L5 5L5 3.75L13.75 3.75L13.75 5L15 5L15 3.75L15.625 3.75C15.9766 3.75 16.25 4.02344 16.25 4.375L16.25 6.25L2.5 6.25L2.5 4.375C2.5 4.02344 2.77344 3.75 3.125 3.75L3.125 3.75ZM2.5 7.5L16.25 7.5L16.25 15.625C16.25 15.9766 15.9766 16.25 15.625 16.25L3.125 16.25C2.77344 16.25 2.5 15.9766 2.5 15.625L2.5 7.5ZM6.25 8.75L6.25 10L7.5 10L7.5 8.75L6.25 8.75ZM8.75 8.75L8.75 10L10 10L10 8.75L8.75 8.75ZM11.25 8.75L11.25 10L12.5 10L12.5 8.75L11.25 8.75ZM13.75 8.75L13.75 10L15 10L15 8.75L13.75 8.75ZM3.75 11.25L3.75 12.5L5 12.5L5 11.25L3.75 11.25ZM6.25 11.25L6.25 12.5L7.5 12.5L7.5 11.25L6.25 11.25ZM8.75 11.25L8.75 12.5L10 12.5L10 11.25L8.75 11.25ZM11.25 11.25L11.25 12.5L12.5 12.5L12.5 11.25L11.25 11.25ZM13.75 11.25L13.75 12.5L15 12.5L15 11.25L13.75 11.25ZM3.75 13.75L3.75 15L5 15L5 13.75L3.75 13.75ZM6.25 13.75L6.25 15L7.5 15L7.5 13.75L6.25 13.75ZM8.75 13.75L8.75 15L10 15L10 13.75L8.75 13.75Z" id="Shape" fill="currentColor" fillRule="evenodd" stroke="none" />
                      </g>
                    </g>
                  </svg>
                  <span className="upev-abstitle upev-title text-white text-xs ml-1">Wed 24/2/25</span>
                </div>
              </div>
              <div className="up-ev-mains up-ev3-main flex-grow">
                <div className="upevmaintitle upev3maintitle mb-2">
                  <p className="evmaint ev3maint text-orange-600 font-bold text-lg uppercase">
                    Chess Tournaments
                  </p>
                  <p className="evmaintimes ev3maintimes text-blue-800 text-sm">
                    Mondays, 2:15 PM - 5:00 PM
                  </p>
                </div>
                <div className="evmaintext ev3maintext">
                  <p className="evmaintxt ev3maintxt text-gray-700">
                    From Quo Vadis, to Bishop Gatimu Girls, to proceeding to Nationals at Mang'u ...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="my-12 border-gray-300" />

      {/* Dynamic Gallery Section */}
      <section className="dynamic-gallery-section py-12 px-4">
        <h2 className="dynamic-gallery-title text-center text-4xl font-bold text-gray-900 mb-10">
          Experience the Moments
        </h2>
        <div className="dynamic-gallery-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-auto max-w-7xl">
          {mediaItems.map((item, index) => (
            <div
              key={index}
              className="dynamic-gallery-item rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => openLightbox(item.src, item.type)}
            >
              {item.type === 'image' ? (
                <img src={item.src} alt={`Gallery Photo ${index + 1}`} className="dynamic-gallery-media w-full h-48 object-cover" />
              ) : (
                <video className="dynamic-gallery-media w-full h-48 object-cover" controls muted>
                  <source src={item.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <div
          className={`dynamic-lightbox fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 transition-opacity duration-300 ease-in-out ${isLightboxOpen ? 'opacity-100' : 'opacity-0 pointer-events-none hidden'}`}
          onClick={closeLightbox}
        >
          <span
            className="dynamic-lightbox-close absolute top-4 right-6 text-white text-5xl cursor-pointer hover:text-gray-300"
            onClick={closeLightbox}
          >
            &times;
          </span>
          <div
            ref={lightboxContentRef}
            className="dynamic-lightbox-content max-w-4xl max-h-[90vh] flex items-center justify-center relative p-4"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on content
          ></div>
          <div className="dynamic-lightbox-controls absolute bottom-4 flex gap-4">
            <button
              onClick={(e) => { e.stopPropagation(); prevMedia(); }}
              className="bg-gray-700 text-white p-3 rounded-full text-2xl hover:bg-gray-600 focus:outline-none shadow-lg"
            >
              &larr;
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextMedia(); }}
              className="bg-gray-700 text-white p-3 rounded-full text-2xl hover:bg-gray-600 focus:outline-none shadow-lg"
            >
              &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Chat Popover */}
      <div
        ref={chatPopoverRef}
        className={`chat fixed bottom-4 right-4 z-50 bg-white rounded-lg shadow-xl w-80 h-[450px] flex flex-col transition-all duration-300 ease-in-out ${isChatPopoverOpen ? 'block' : 'hidden'}`}
      >
        <div className="chat-content-wrapper flex flex-col h-full">
          <header className="chat-header p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">Chat with us!</h3>
            <button
              onClick={() => setIsChatPopoverOpen(false)}
              className="chat-popover-close-btn text-gray-500 hover:text-gray-700 transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full p-1"
              aria-label="Close Chat"
              title="Close Chat"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z"></path>
              </svg>
            </button>
          </header>

          <section className="chat-section flex flex-col flex-grow p-4">
            <div ref={chatResultRef} className="result flex-grow overflow-y-auto mb-4 bg-gray-100 p-3 rounded-md border border-gray-200 shadow-inner custom-scrollbar">
              {/* Chat messages will appear here */}
              {chatMessages.map((msg, index) => (
                <p
                  key={index}
                  className={`mb-1 p-2 rounded-lg max-w-[80%] ${msg.sender === 'user' ? 'bg-blue-500 text-white self-end ml-auto' : 'bg-gray-300 text-gray-800 self-start mr-auto'}`}
                >
                  {msg.text}
                </p>
              ))}
            </div>
            <form onSubmit={handleChatSubmit} className="flex-shrink-0">
              <div className="chat-input-container flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500 shadow-sm">
                <textarea
                  ref={chatTextareaRef}
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleChatSubmit(e);
                    }
                  }}
                  className="chat-textarea flex-grow p-3 outline-none resize-none h-16 rounded-l-lg bg-white text-gray-800 placeholder-gray-500"
                  placeholder="Ask me anything..."
                  rows="1" // Start with one row
                ></textarea>
                <button
                  type="submit"
                  className="chat-submit-btn p-3 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md"
                  aria-label="Chat Submit"
                  title="Chat Submit"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <g clipPath="url(#clip0_208_691)">
                      <path d="M2.5664 3.26059C2.32007 2.76794 2.51587 2.5663 3.02256 2.81964L21.0172 11.8169C21.5155 12.0661 21.5206 12.4896 21.0494 12.7513L3.69739 22.3914C3.21698 22.6582 2.98859 22.4559 3.18594 21.9427L6.36304 13.6822L16.2625 12.268L6.36306 10.8538L2.5664 3.26059Z" />
                    </g>
                    <defs>
                      <clipPath id="clip0_208_691">
                        <rect width="24" height="24" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
};

export default EventsPage;

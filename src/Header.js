// Header.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from 'react-router-dom'; // Import Router components
import { Search, X, Menu, ChevronDown, ChevronUp, User } from 'lucide-react';


//images import
import cpslogo from './images/cpslogomain.png'; // Import CPS logo image
const Header = () => { // Removed onNavigate prop as Router handles navigation
  const [isMobile, setIsMobile] = useState(false);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // Stores the ID of the open dropdown for mobile
  const [hideDescription, setHideDescription] = useState(false); // State for hiding description on scroll
  const [currentSearchQuery, setCurrentSearchQuery] = useState(''); // State for search input value
  const [filteredSearchResults, setFilteredSearchResults] = useState([]); // State for filtered search results
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false); // New state for auth modal

  const navigate = useNavigate(); // Initialize useNavigate hook

  // --- All Searchable Content Data ---
  const allSearchContent = [
    { name: "Results/Marks/Grades", link: "/downloads", description: "View and or download marks and grades of your child ..." },
    { name: "About Consolata", link: "/aboutcps", description: "The Corner Stone was laid by H.E the Vice President of the Republic of Kenya Hon. Mwai Kibaki, E.G.H., M.P. and blessed by..." },
    { name: "Academics", link: "/deanacademics", description: "The Consolata School academics department is headed by Mr. Rodgers and Madam Catherine. Find..." },
    { name: "Accounts", link: "/admissions", description: "The official school account numbers are ....You can call 0799009363 for more details." },
    { name: "Admissions", link: "/admissions", description: "Get admission requirements here or visit the school offices from 8AM to 5PM" },
    { name: "Arch-Diocese", link: "/aboutcps", description: "The Consolata School is a subsidiary of the Arch-diocese of ..." },
    { name: "Balance", link: "/balance", description: "Click here to check your child's balance." },
    { name: "Careers", link: "/cpscareers", description: "Visit our careers page to check for available job vacancies." },
    { name: "Dates", link: "/events", description: "View our important dates and upcoming events." },
    { name: "Boarding", link: "/admissions", description: "Check boarding requirements and so much more." },
    { name: "Events", link: "/events", description: "The school will hold the following events as ..." },
    { name: "Staff", link: "/ourstaff", description: "See our professionals and your children's guardians at ..." },
  ];

  // Function to update isMobile state based on window width
  const checkMobile = () => {
    setIsMobile(window.innerWidth <= 1024); // Breakpoint for mobile/desktop
  };

  useEffect(() => {
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleScroll = () => {
      if (window.scrollY > 80) { // Adjust this value for when the description hides
        setHideDescription(true);
      } else {
        setHideDescription(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Effect to close side panel if screen resized to desktop
  useEffect(() => {
    if (!isMobile && isSidePanelOpen) {
      setIsSidePanelOpen(false);
      setOpenDropdown(null);
    }
  }, [isMobile, isSidePanelOpen]);

  const openNav = () => {
    setIsSidePanelOpen(true);
    setIsSearchOpen(false); // Close search when opening side panel
    setIsAuthModalOpen(false); // Close auth modal when opening side panel
  };

  const closeNav = () => {
    setIsSidePanelOpen(false);
    setOpenDropdown(null);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSidePanelOpen) {
      setIsSidePanelOpen(false); // Close side panel if search is opened
    }
    if (isAuthModalOpen) {
      setIsAuthModalOpen(false); // Close auth modal if search is opened
    }
    setCurrentSearchQuery(''); // Clear search on toggle
    setFilteredSearchResults([]); // Clear results on toggle
  };

  const handleSearchInput = (e) => {
    const query = e.target.value.toLowerCase();
    setCurrentSearchQuery(query);

    if (query.length > 0) {
      const results = allSearchContent.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
      setFilteredSearchResults(results);
      setIsSearchOpen(true); // Ensure results panel is open
    } else {
      setFilteredSearchResults([]);
      // setIsSearchOpen(false); // Optionally close if query is empty
    }
  };

  const closeSearchResults = () => {
    setIsSearchOpen(false);
    setCurrentSearchQuery('');
    setFilteredSearchResults([]);
  };

  // Function to toggle mobile dropdowns
  const toggleMobileDropdown = (dropdownId) => {
    setOpenDropdown(openDropdown === dropdownId ? null : dropdownId);
  };

  // Function to open the auth modal
  const openAuthModal = () => {
    setIsAuthModalOpen(true);
    setIsSidePanelOpen(false); // Close side panel if auth modal is opened
    setIsSearchOpen(false); // Close search if auth modal is opened
  };

  // Function to close the auth modal
  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  // Modified DropdownLink to use NavLink or a regular anchor for external links/downloads
  const DropdownLink = ({ to, href, children, onClick }) => {
    const handleClick = (e) => {
      if (onClick) {
        onClick(e); // Allow specific onClick behavior (e.g., openAuthModal)
      }
      closeNav(); // Close side panel or dropdown after navigation
      closeAuthModal(); // Ensure auth modal is closed
    };

    if (to) {
      return (
        <li>
          <NavLink
            to={to}
            onClick={handleClick}
            className={({ isActive }) =>
              `block px-6 py-2 text-gray-700 hover:bg-cyan-50 hover:text-cyan-800 transition-colors duration-200 ${
                isActive ? 'bg-cyan-50 text-cyan-800 font-semibold' : ''
              }`
            }
          >
            {children}
          </NavLink>
        </li>
      );
    } else if (href) { // Fallback for external or file downloads or PHP links
      return (
        <li>
          <a
            href={href}
            onClick={handleClick} // Still call handleClick to close menus
            className="block px-6 py-2 text-gray-700 hover:bg-cyan-50 hover:text-cyan-800 transition-colors duration-200"
            target={href.startsWith('http') || href.endsWith('.php') ? '_blank' : '_self'} // Open external/PHP in new tab
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            {children}
          </a>
        </li>
      );
    }
    return null; // Should not happen if `to` or `href` is provided
  };

  const MobileDropdownToggle = ({ id, label, children }) => (
    <div className="relative">
      <button
        onClick={(e) => { e.preventDefault(); toggleMobileDropdown(id); }}
        className="flex items-center justify-between w-full px-6 py-3 text-lg font-semibold text-gray-800 hover:bg-gray-100 transition-colors duration-200"
      >
        {label}
        {openDropdown === id ? <ChevronUp className="ml-2 text-xl" /> : <ChevronDown className="ml-2 text-xl" />}
      </button>
      {openDropdown === id && (
        <ul className="bg-gray-50 py-2 transition-all duration-300 ease-in-out origin-top scale-y-100 opacity-100">
          {children}
        </ul>
      )}
    </div>
  );

  const DesktopDropdown = ({ label, children }) => (
    <div className="relative group">
      <button className="flex items-center px-4 py-2 text-lg font-medium text-gray-700 hover:text-cyan-600 transition-colors duration-200 focus:outline-none">
        {label} <ChevronDown className="ml-1 text-xl transition-transform duration-200 group-hover:rotate-180" />
      </button>
      <ul className="absolute left-0 mt-0 w-56 bg-white border border-gray-200 rounded-md shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 transform -translate-y-2 z-50">
        {children}
      </ul>
    </div>
  );

  // Login/Signup Modal Component (Remains unchanged)
  const LoginSignupModal = ({ isOpen, onClose }) => {
    const [isLoginView, setIsLoginView] = useState(true); // true for login, false for signup

    useEffect(() => {
      const handleEscape = (event) => {
        if (event.key === 'Escape') {
          onClose();
        }
      };
      if (isOpen) {
        document.addEventListener('keydown', handleEscape);
      } else {
        document.removeEventListener('keydown', handleEscape);
      }
      return () => {
        document.removeEventListener('keydown', handleEscape);
      };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-gray-950 bg-opacity-75 flex items-center justify-center z-[110] p-4 font-inter">
        <div className="relative bg-white rounded-lg shadow-2xl p-6 md:p-8 w-full max-w-md border border-cyan-500 animate-fade-in-up">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 transition-colors duration-200"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Title */}
          <h2 className="text-3xl font-bold text-center mb-6 bg-clip-text bg-gradient-to-r from-cyan-500 to-teal-600 text-transparent">
            {isLoginView ? 'Welcome Back!' : 'Join Us Today!'}
          </h2>

          {/* Tab Switcher */}
          <div className="flex justify-center mb-6">
            <button
              onClick={() => setIsLoginView(true)}
              className={`px-6 py-2 rounded-l-lg font-semibold transition-all duration-300 ${
                isLoginView
                  ? 'bg-cyan-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Log In
            </button>
            <button
              onClick={() => setIsLoginView(false)}
              className={`px-6 py-2 rounded-r-lg font-semibold transition-all duration-300 ${
                !isLoginView
                  ? 'bg-cyan-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Forms */}
          {isLoginView ? (
            // Login Form
            <form className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-gray-700 text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="login-email"
                  className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:border-transparent placeholder-gray-500"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="login-password" className="block text-gray-700 text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="login-password"
                  className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:border-transparent placeholder-gray-500"
                  placeholder="Enter your password"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-600 to-teal-700 text-white py-3 rounded-md font-bold text-lg hover:from-cyan-700 hover:to-teal-800 transition-all duration-300 shadow-lg transform hover:scale-105"
              >
                Log In
              </button>
              <p className="text-center text-gray-600 text-sm mt-4">
                Forgot password? <a href="#" className="text-cyan-600 hover:underline">Reset here</a>
              </p>
            </form>
          ) : (
            // Signup Form
            <form className="space-y-4">
              <div>
                <label htmlFor="signup-name" className="block text-gray-700 text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="signup-name"
                  className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:border-transparent placeholder-gray-500"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label htmlFor="signup-email" className="block text-gray-700 text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="signup-email"
                  className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:border-transparent placeholder-gray-500"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="signup-password" className="block text-gray-700 text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="signup-password"
                  className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:border-transparent placeholder-gray-500"
                  placeholder="Create a password"
                  required
                />
              </div>
              <div>
                <label htmlFor="signup-confirm-password" className="block text-gray-700 text-sm font-medium mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="signup-confirm-password"
                  className="w-full p-3 bg-gray-50 text-gray-900 rounded-md border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:border-transparent placeholder-gray-500"
                  placeholder="Confirm your password"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-700 to-cyan-600 text-white py-3 rounded-md font-bold text-lg hover:from-teal-800 hover:to-cyan-700 transition-all duration-300 shadow-lg transform hover:scale-105"
              >
                Sign Up
              </button>
            </form>
          )}

          {/* Click outside to close */}
          <div className="absolute inset-0 -z-10" onClick={onClose}></div>
        </div>
      </div>
    );
  };


  return (
    <header className="fixed w-full top-0 left-0 bg-white shadow-md z-50 transition-all duration-300 ease-in-out">
       <ScrollProgressSlider />
      {/* Top Description Bar */}
      <div className={`relative px-4 py-3 bg-gradient-to-r from-cyan-600 to-teal-700 text-white flex items-center justify-center space-x-3 transition-all duration-300 ease-in-out overflow-hidden ${hideDescription ? 'h-0 opacity-0 py-0' : 'h-auto opacity-100'}`}>
        <p className="font-light text-md md:text-lg whitespace-nowrap">Consolata School-Nyeri</p>
        {/* Replaced image import with placehold.co URL */}
        <img src={cpslogo} alt="CPS Logo" className="w-8 h-8 md:w-10 md:h-10 animate-pulse rounded-full" />
        <p className="font-light text-md md:text-lg whitespace-nowrap">Primary & JS</p>
        {/* Futuristic glowing line */}
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-300 to-transparent animate-pulse-line"></div>
      </div>

      {/* Main Navigation Panel */}
      <nav className="flex items-center justify-between py-4 px-6 md:px-10 lg:px-16 relative">
        {/* Logo (visible on all screens) */}
        <NavLink to="/" className="flex items-center text-xl font-bold text-gray-900 tracking-wider">
          {/* Replaced image import with placehold.co URL */}
          <img src={cpslogo} alt="CPS Logo" className="w-10 h-10 mr-2 rounded-full border-4 border-cyan-400 shadow-md" />
          <span className="hidden md:block text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-teal-600">
            CONSOLATA
          </span>
        </NavLink>

        {/* Mobile/Tablet Menu Button & Search Toggle */}
        {isMobile && (
          <div className="flex items-center space-x-4">
            <button onClick={toggleSearch} className="text-gray-700 hover:text-cyan-600 transition-colors duration-200 focus:outline-none">
              <Search className="w-7 h-7" />
            </button>
            <button onClick={openNav} className="text-gray-700 hover:text-cyan-600 transition-colors duration-200 focus:outline-none">
              <Menu className="w-7 h-7" />
            </button>
          </div>
        )}

        {/* Desktop Navigation Links */}
        {!isMobile && (
          <div className="flex items-center space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-gray-700 hover:text-cyan-600 text-lg font-medium transition-colors duration-200 ${
                  isActive ? 'text-cyan-600 font-semibold' : ''
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/aboutcps"
              className={({ isActive }) =>
                `text-gray-700 hover:text-cyan-600 text-lg font-medium transition-colors duration-200 ${
                  isActive ? 'text-cyan-600 font-semibold' : ''
                }`
              }
            >
              About CPS
            </NavLink>

            <DesktopDropdown label="Students">
              <DropdownLink onClick={openAuthModal}>Student Portal</DropdownLink>
              <DropdownLink onClick={openAuthModal}>Accommodation</DropdownLink> {/* PHP link, keep as href */}
              <DropdownLink onClick={openAuthModal}>E-Learning</DropdownLink> {/* PHP link, keep as href */}
              <DropdownLink to="/events">Games and Sports</DropdownLink>
              <DropdownLink to="/mentorship">Mentorship Programmes</DropdownLink>
              <DropdownLink to="/alumni">Alumni</DropdownLink>
              <DropdownLink to="/studentsLeadership">Student's Leadership</DropdownLink>
              <DropdownLink to="/deanAcademics">Dean of Students</DropdownLink>
              <DropdownLink to="/downloads">View Marks</DropdownLink>
            </DesktopDropdown>

            <DesktopDropdown label="Academics">
              <DropdownLink onClick={openAuthModal}>Teachers Portal</DropdownLink>
              <DropdownLink to="/cpsPrimary">Primary School</DropdownLink>
              <DropdownLink to="/cpsJs">Junior Secondary School</DropdownLink>
              <DropdownLink to="/departments">Departments</DropdownLink>
              <DropdownLink to="/admissions">Fee Structure</DropdownLink>
              <DropdownLink onClick={openAuthModal}>Remedial/Tuition</DropdownLink> {/* PHP link, keep as href */}
              <DropdownLink to="/cpsLaboratory">Laboratory</DropdownLink>
              <DropdownLink to="/cpsIctCenter">ICT Center</DropdownLink>
              <DropdownLink to="/downloads">View Marks</DropdownLink>
            </DesktopDropdown>

            {/* Vertical Line for visual separation */}
            <div className="w-px h-8 bg-gray-300 mx-4"></div>

            {/* Account Icon with Login/Logout Dropdown */}
            <div className="relative group">
              <button
                onClick={openAuthModal} // Changed to open modal
                className="text-gray-700 hover:text-cyan-600 transition-colors duration-200 focus:outline-none"
              >
                <User size={32} />
              </button>
              <div className="absolute right-0 mt-0 w-36 bg-white border border-gray-200 rounded-md shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 transform -translate-y-2 z-50">
                <button
                  onClick={openAuthModal} // Changed to open modal
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-cyan-50 hover:text-cyan-800 transition-colors duration-200"
                >
                  Log In
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Desktop Bottom Navigation (Admissions, E-Resources etc.) */}
      {!isMobile && (
        <nav className="hidden lg:flex justify-center bg-gray-50 border-t border-gray-200 py-3 px-6 space-x-10 text-lg">
          <NavLink
            to="/admissions"
            className={({ isActive }) =>
              `text-gray-700 hover:text-cyan-600 font-medium transition-colors duration-200 ${
                isActive ? 'text-cyan-600 font-semibold' : ''
              }`
            }
          >
            Admissions
          </NavLink>
          <DesktopDropdown label="E-Resources">
            <DropdownLink to="/downloads">Downloads</DropdownLink>
            <DropdownLink href="tel:0719444041">Online Support</DropdownLink> {/* External link */}
            <DropdownLink onClick={openAuthModal}>E-Learning</DropdownLink>
            <DropdownLink onClick={openAuthModal}>Student Email</DropdownLink>
            <DropdownLink onClick={openAuthModal}>Accommodation Application</DropdownLink> {/* PHP link, keep as href */}
            <DropdownLink to="/cpsIctCenter">CPS Wifi</DropdownLink>
            <DropdownLink onClick={openAuthModal}>Online Books & Journals</DropdownLink>
            <DropdownLink to="/downloads">View Marks</DropdownLink>
          </DesktopDropdown>
          <NavLink
            to="/ourStaff"
            className={({ isActive }) =>
              `text-gray-700 hover:text-cyan-600 font-medium transition-colors duration-200 ${
                isActive ? 'text-cyan-600 font-semibold' : ''
              }`
            }
          >
            Our Staff
          </NavLink>
          <NavLink
            to="/events"
            className={({ isActive }) =>
              `text-gray-700 hover:text-cyan-600 font-medium transition-colors duration-200 ${
                isActive ? 'text-cyan-600 font-semibold' : ''
              }`
            }
          >
            Events
          </NavLink>
          <NavLink
            to="/cpsCareers"
            className={({ isActive }) =>
              `text-gray-700 hover:text-cyan-600 font-medium transition-colors duration-200 ${
                isActive ? 'text-cyan-600 font-semibold' : ''
              }`
            }
          >
            Careers
          </NavLink>
        </nav>
      )}

      {/* Sidepanel (Mobile View) */}
      <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-[100] ${isSidePanelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 bg-gray-100">
          <h4 className="text-xl font-bold text-gray-900">Menu</h4>
          <button onClick={closeNav} className="text-gray-600 hover:text-gray-900 transition-colors duration-200 focus:outline-none">
            <X className="w-8 h-8" />
          </button>
        </div>
        <nav className="flex flex-col py-4">
          <NavLink
            to="/"
            onClick={closeNav}
            className={({ isActive }) =>
              `px-6 py-3 text-lg font-semibold text-gray-800 hover:bg-gray-100 transition-colors duration-200 ${
                isActive ? 'bg-gray-100 text-cyan-800' : ''
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/aboutcps"
            onClick={closeNav}
            className={({ isActive }) =>
              `px-6 py-3 text-lg font-semibold text-gray-800 hover:bg-gray-100 transition-colors duration-200 ${
                isActive ? 'bg-gray-100 text-cyan-800' : ''
              }`
            }
          >
            About CPS
          </NavLink>

          <MobileDropdownToggle id="students" label="Students">
            <DropdownLink onClick={openAuthModal}>Student Portal</DropdownLink>
            <DropdownLink onClick={openAuthModal}>Accommodation</DropdownLink>
            <DropdownLink onClick={openAuthModal}>E-Learning</DropdownLink>
            <DropdownLink to="/events">Games and Sports</DropdownLink>
            <DropdownLink to="/mentorship">Mentorship Programmes</DropdownLink>
            <DropdownLink to="/alumni">Alumni</DropdownLink>
            <DropdownLink to="/studentsLeadership">Student's Leadership</DropdownLink>
            <DropdownLink to="/deanAcademics">Dean of Students</DropdownLink>
            <DropdownLink to="/downloads">View Marks</DropdownLink>
          </MobileDropdownToggle>

          <MobileDropdownToggle id="academics" label="Academics">
            <DropdownLink onClick={openAuthModal}>Teachers Portal</DropdownLink>
            <DropdownLink to="/cpsPrimary">Primary</DropdownLink>
            <DropdownLink to="/cpsJs">Junior Secondary School</DropdownLink>
            <DropdownLink to="/departments">Departments</DropdownLink>
            <DropdownLink to="/admissions">Fee Structure</DropdownLink>
            <DropdownLink href="./php/portal-login.php">Remedial/Tuition</DropdownLink>
            <DropdownLink to="/cpsLaboratory">Laboratory</DropdownLink>
            <DropdownLink to="/cpsIctCenter">ICT Center</DropdownLink>
            <DropdownLink to="/downloads">View Marks</DropdownLink>
          </MobileDropdownToggle>

          <NavLink
            to="/admissions"
            onClick={closeNav}
            className={({ isActive }) =>
              `px-6 py-3 text-lg font-semibold text-gray-800 hover:bg-gray-100 transition-colors duration-200 ${
                isActive ? 'bg-gray-100 text-cyan-800' : ''
              }`
            }
          >
            Admissions
          </NavLink>

          <MobileDropdownToggle id="eresources" label="E-Resources">
            <DropdownLink to="/downloads">Downloads</DropdownLink>
            <DropdownLink href="tel:0719444041">Online Support</DropdownLink>
            <DropdownLink onClick={openAuthModal}>E-Learning</DropdownLink>
            <DropdownLink onClick={openAuthModal}>Student Email</DropdownLink>
            <DropdownLink href="./php/portal-login.php">Accommodation Application</DropdownLink>
            <DropdownLink to="/cpsIctCenter">CPS Wifi</DropdownLink>
            <DropdownLink onClick={openAuthModal}>Online Books & Journals</DropdownLink>
            <DropdownLink to="/downloads">View Marks</DropdownLink>
          </MobileDropdownToggle>

          <DropdownLink onClick={openAuthModal}>Library</DropdownLink> {/* PHP link, keep as href */}
          <DropdownLink onClick={openAuthModal}>Curriculum Designs</DropdownLink> {/* PHP link, keep as href */}
          <NavLink
            to="/ourStaff"
            onClick={closeNav}
            className={({ isActive }) =>
              `px-6 py-3 text-lg font-semibold text-gray-800 hover:bg-gray-100 transition-colors duration-200 ${
                isActive ? 'bg-gray-100 text-cyan-800' : ''
              }`
            }
          >
            Our Staff
          </NavLink>
          <NavLink
            to="/events"
            onClick={closeNav}
            className={({ isActive }) =>
              `px-6 py-3 text-lg font-semibold text-gray-800 hover:bg-gray-100 transition-colors duration-200 ${
                isActive ? 'bg-gray-100 text-cyan-800' : ''
              }`
            }
          >
            Events
          </NavLink>
          <NavLink
            to="/events"
            onClick={closeNav}
            className={({ isActive }) =>
              `px-6 py-3 text-lg font-semibold text-gray-800 hover:bg-gray-100 transition-colors duration-200 ${
                isActive ? 'bg-gray-100 text-cyan-800' : ''
              }`
            }
          >
            Careers
          </NavLink>
           {/* Login Button for Mobile Side Panel */}
           <button
            onClick={openAuthModal}
            className="px-6 py-3 text-lg font-semibold text-cyan-600 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-start mt-4 border-t border-gray-200 pt-4"
          >
            <User className="mr-2 w-7 h-7" /> Log In / Sign Up
          </button>
        </nav>
      </div>

      {/* Search Overlay/Panel */}
      <div className={`fixed inset-0 bg-gray-950 bg-opacity-75 z-[90] flex flex-col p-4 md:p-8 transition-opacity duration-300 ease-in-out ${isSearchOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-700">
          <input
            type="search"
            value={currentSearchQuery}
            onChange={handleSearchInput}
            placeholder="Search for fee, uniform, homework..."
            className="w-full p-3 md:p-4 bg-white text-gray-900 rounded-lg border border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-500 text-lg"
          />
          <button onClick={closeSearchResults} className="ml-4 text-white hover:text-cyan-300 transition-colors duration-200 focus:outline-none">
            <X className="w-8 h-8 md:w-10 md:h-10" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto custom-scrollbar">
          {filteredSearchResults.length > 0 ? (
            <ul className="space-y-4">
              {filteredSearchResults.map((result, index) => (
                <li key={index} className="bg-white p-4 rounded-lg border border-gray-200 hover:border-cyan-500 transition-all duration-200">
                  {/* Updated link for search results to use NavLink */}
                  <NavLink to={result.link} onClick={closeSearchResults} className="block text-gray-900 text-xl font-semibold mb-1 hover:text-cyan-600 transition-colors duration-200">
                    {result.name}
                  </NavLink>
                  <p className="text-gray-600 text-sm">{result.description}</p>
                </li>
              ))}
            </ul>
          ) : (
            currentSearchQuery.length > 0 && (
              <p className="text-center text-gray-600 text-lg mt-10">No results found for "{currentSearchQuery}".</p>
            )
          )}
        </div>
      </div>

      {/* Render the Login/Signup Modal */}
      <LoginSignupModal isOpen={isAuthModalOpen} onClose={closeAuthModal} />

      {/* Custom Scrollbar Styling (for search results) */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #e0e0e0; /* Light gray track for white background */
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #06b6d4; /* Tailwind cyan-500 */
          border-radius: 10px;
          border: 2px solid #e0e0e0;
        }
        .custom-scrollbar {
          scrollbar-color: #06b6d4 #e0e0e0; /* For Firefox */
          scrollbar-width: thin; /* For Firefox */
        }
        @keyframes pulse-line {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            transform: translateX(0%);
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        .animate-pulse-line {
          animation: pulse-line 3s infinite ease-in-out;
        }
        @keyframes fade-in-up {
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
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </header>
  );
};

/**
 * ScrollProgressSlider Component
 *
 * This component displays a progress bar at the top of the page
 * that indicates the user's scroll position.
 * The bar fills from left to right as the user scrolls down.
 */
function ScrollProgressSlider() {
  // State to store the current scroll progress percentage.
  const [scrollProgress, setScrollProgress] = useState(0);

  /**
   * Calculates the scroll progress based on the current scroll position,
   * the total scrollable height of the document, and the viewport height.
   */
  const calculateScrollProgress = () => {
    // Current vertical scroll position of the document.
    const scrollTop = window.scrollY;
    // Total height of the document, including the non-visible parts.
    const scrollHeight = document.documentElement.scrollHeight;
    // Height of the browser viewport.
    const clientHeight = document.documentElement.clientHeight;

    // Calculate the total scrollable distance.
    // This is the total height of the document minus the visible viewport height.
    const totalScrollableDistance = scrollHeight - clientHeight;

    // If there's no scrollable distance (e.g., content fits on one screen),
    // set progress to 0 to avoid division by zero or incorrect values.
    if (totalScrollableDistance === 0) {
      setScrollProgress(0);
      return;
    }

    // Calculate the progress as a percentage.
    // The current scroll position divided by the total scrollable distance.
    const progress = (scrollTop / totalScrollableDistance) * 100;

    // Update the state with the calculated progress.
    // Ensure the progress is clamped between 0 and 100.
    setScrollProgress(Math.min(100, Math.max(0, progress)));
  };

  // useEffect hook to add and remove the scroll event listener.
  // This ensures the listener is set up when the component mounts
  // and cleaned up when it unmounts to prevent memory leaks.
  useEffect(() => {
    // Add the event listener for 'scroll' events.
    window.addEventListener('scroll', calculateScrollProgress);
    // Also calculate initial progress in case the page is loaded
    // with a scroll position already set (e.g., refreshing in the middle of a page).
    calculateScrollProgress();

    // Clean-up function: remove the event listener when the component unmounts.
    return () => {
      window.removeEventListener('scroll', calculateScrollProgress);
    };
  }, []); // Empty dependency array ensures this effect runs only once on mount and unmount.

  return (
    <div
      className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-blue-500 to-purple-600 shadow-md rounded-r-full"
      style={{ width: `${scrollProgress}%` }}
      aria-valuenow={scrollProgress}
      aria-valuemin="0"
      aria-valuemax="100"
      role="progressbar"
      title={`Scroll Progress: ${Math.round(scrollProgress)}%`}
    >
      {/* The actual progress bar element */}
    </div>
  );
}


export default Header;
import React, { useState } from 'react';

// Main App component
const App = () => {
  // State for the newsletter email input
  const [email, setEmail] = useState('');
  // State to control visibility of the custom message box
  const [showMessage, setShowMessage] = useState(false);
  // State to hold the content of the custom message
  const [messageContent, setMessageContent] = useState('');

  // Function to display a custom message that fades out
  const showCustomMessage = (message) => {
    setMessageContent(message);
    setShowMessage(true);
    // Set a timeout to hide the message after 3 seconds
    setTimeout(() => {
      setShowMessage(false);
      setMessageContent('');
    }, 3000);
  };

  // Handler for the newsletter subscription form submission
  const handleSubscribe = (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    console.log('Subscribed email:', email); // Log the email for demonstration
    showCustomMessage('Thank you for subscribing to our newsletter!'); // Display a custom success message
    setEmail(''); // Clear the email input field
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Custom Message Box - appears at the top center */}
      {showMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg z-50 transition-all duration-300 ease-out">
          {messageContent}
        </div>
      )}

      {/* Careers Introduction Section */}
      {/* Uses a blue background, rounded bottom corners, and shadow for visual appeal */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-700 text-white rounded-b-3xl shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          {/* Title and Introduction Text */}
          <div className="flex-1">
            <div className="mb-4">
              <h2 className="text-4xl sm:text-5xl font-extrabold">CPS TALENT</h2>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Explore professional areas that fit your skill and talent.</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto lg:mx-0">Consolata School offers a wide variety of career choices that are meant to nurture and grow your ability to solve current and upcoming problems.</p>
            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#" className="px-8 py-3 bg-white text-blue-700 font-semibold rounded-full shadow-md hover:bg-blue-100 transition duration-300">Go to Our Staff Page</a>
              <a href="tel:0799009363" className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-700 transition duration-300">Help</a>
            </div>
          </div>
        </div>
      </div>

      {/* Current Vacancies Section */}
      {/* This section indicates no current openings */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Vacancies available for now!</h2>
          <p className="text-gray-600">Please check soon!</p>
        </div>
      </div>

      {/* Filled Positions Section */}
      {/* Displays recently filled positions with a success indicator */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Recently Filled Positions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card for Kiswahili Teacher */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Kiswahili Teacher - Junior School</h3>
            <p className="text-green-600 font-medium mb-4">Status: Filled</p>
            <p className="text-gray-700 text-sm">We appreciate all applicants for this position. This role is crucial for our Junior School curriculum.</p>
          </div>
          {/* Card for Lower Primary Teacher */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Lower Primary Teacher</h3>
            <p className="text-green-600 font-medium mb-4">Status: Filled</p>
            <p className="text-gray-700 text-sm">Thank you to everyone who applied. This position is vital for nurturing our youngest learners.</p>
          </div>
        </div>
      </div>

      {/* Newsletter & Job Notification Section */}
      {/* Allows users to subscribe to a newsletter or request job vacancy notifications */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-50 p-8 rounded-lg shadow-lg text-center">
          <h2 className="text-3xl font-bold text-blue-800 mb-6">Stay Informed About Opportunities!</h2>

          {/* Newsletter Subscription Form */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">Subscribe to Our Newsletter</h3>
            <p className="text-blue-600 mb-4 max-w-xl mx-auto">Get updates about school news, events, and future career opportunities directly in your inbox.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 w-full sm:w-auto px-5 py-3 border border-blue-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-800"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Job Vacancy Notification Section */}
          <div>
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">Get Notified About Vacancies</h3>
            <p className="text-blue-600 mb-4 max-w-xl mx-auto">Want to be the first to know when a new position opens up? Leave your contact details, and we'll reach out.</p>
            {/* A mailto link is used for simplicity; in a real application, this would likely be a dedicated form. */}
            <a href="mailto:careers@consolata.org?subject=Job Vacancy Notification Request" className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition duration-300 inline-flex items-center gap-2">
              {/* Email icon using inline SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              Email Us for Notifications
            </a>
            <p className="text-sm text-blue-500 mt-2">Alternatively, you can visit "Our Staff" page for more options.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

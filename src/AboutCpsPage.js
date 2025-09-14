import React from 'react';
// Assume Tailwind CSS is configured and available globally or imported in your main CSS
import director from './images/newDirectorSteve.jpg'; // Importing the director's image
import hoi from './images/hoi.jpg';
import bishop from './images/archbishopnyeri.jpeg'; // Importing the bishop's image
import about from './images/cpsimg5.jpg'; // Importing the about image
const AboutCpsPage = () => {
  return (
    // Main container for the entire page, setting base styles
    <div className="min-h-screen bg-white text-blue-950 font-inter py-16">
      {/* Hero Section - Full width banner with background image and overlay */}
      <div
        className="relative w-full h-[350px] md:h-[450px] overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://placehold.co/1200x500/1e3a8a/bfdbfe?text=Welcome')" }}
      >
        {/* Semi-transparent overlay for a modern look */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950 to-transparent opacity-80 z-10"></div>
        {/* Content for the hero section (title and subtitle) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 px-4">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white italic tracking-wide animate-fade-in-down">
            ABOUT US
          </h2>
          <p className="text-xl md:text-3xl font-light text-cyan-200 uppercase mt-2 md:mt-4 animate-fade-in-up">
            HERE'S OUR STORY
          </p>
          {/* Decorative line below the title */}
          <div className="w-24 h-1 bg-cyan-400 rounded-full mt-4 animate-pulse"></div>
        </div>
      </div>

      {/* Director's Message Section - Added between banner and main content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-slide-up delay-600">
        <div className="flex flex-col md:flex-row items-center bg-white p-8 rounded-xl shadow-lg border border-cyan-100 gap-8">
          <div className="w-full md:w-1/3 flex justify-center items-center">
            <img
              src={director}
              alt="Director's Photo"
              className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full border-4 border-cyan-300 shadow-md"
            />
          </div>
          <div className="w-full md:w-2/3 text-center md:text-left">
            <h2 className="text-4xl font-bold text-blue-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-900">
              A Message from the Director
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              Dear Students, Parents, and Staff,
              <br /><br />
              Welcome to our school! It is my privilege to serve as the director of this vibrant and thriving educational institution.
              Our school is more than just a place for learning; it is a community where every student is valued and encouraged to
              achieve their fullest potential. Together, we are committed to excellence in academics, character development, and co-curricular activities.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              I invite you to explore our Primary & Junior Schools, engage with our dedicated staff, and experience the passion and commitment we have
              for nurturing young minds. Let us continue to work together to create an environment where every child can thrive.
            </p>
            <p className="text-gray-800 font-semibold text-lg mt-6">
              Warm regards,<br />
              <strong className="text-blue-900">Very Rev Fr. Stephen Munyogo</strong><br />
              Director
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-6">
              <a
                href="./aboutcps.html"
                className="px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-700 transition duration-300 transform hover:scale-105"
              >
                Learn More About the School
              </a>
              <a
                href="./404.html"
                className="px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition duration-300 transform hover:scale-105"
              >
                Contact the Director
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Principal's Message Section - Added below director's message */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-slide-up delay-700">
        <div className="flex flex-col md:flex-row items-center bg-white p-8 rounded-xl shadow-lg border border-cyan-100 gap-8">
          <div className="w-full md:w-1/3 flex justify-center items-center order-2 md:order-1"> {/* Order changed for mobile */}
            <img
              src={hoi}
              alt="Headteacher's Photo"
              className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full border-4 border-cyan-300 shadow-md"
            />
          </div>
          <div className="w-full md:w-2/3 text-center md:text-left order-1 md:order-2"> {/* Order changed for mobile */}
            <h2 className="text-4xl font-bold text-blue-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-700 to-indigo-900">
              Message from the Principal
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              Dear Parents, Guardians, and Students,
              <br /><br />
              Welcome to another year of excellence at our school! As the principal, I am committed to fostering an environment
              where every student is encouraged to dream big, work hard, and achieve their best. Together, with our dedicated team
              of teachers and staff, we strive to provide a holistic education that nurtures both academic and personal growth.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              Thank you for entrusting us with your child’s education. We are proud to partner with you in shaping a brighter future.
              Let’s make this year unforgettable, filled with learning, growth, and success!
            </p>
            <p className="text-gray-800 font-semibold text-lg mt-6">
              <strong className="text-blue-900">Yours sincerely,<br />Mr. King'ori T.W.</strong><br />
              Principal
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-6">
              <a
                href="./aboutcps.html"
                className="px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-700 transition duration-300 transform hover:scale-105"
              >
                Our Vision
              </a>
              <a
                href="./404.html"
                className="px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition duration-300 transform hover:scale-105"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>


      {/* Main Content Area - Centered and responsive container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Left Column - History, Mission, Vision, Values, Patron sections */}
          <div className="lg:w-2/3 space-y-10">
            {/* History Section */}
            <section className="bg-white p-8 rounded-xl shadow-lg border border-cyan-100 transform hover:scale-[1.01] transition-transform duration-300 animate-slide-up">
              <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-teal-700 mb-6 border-b-2 border-cyan-200 pb-2">
                Consolata School - Nyeri (Primary & JS) History
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg mb-4">
                The cornerstone of Consolata School was laid by His Excellency the Vice President of the Republic of Kenya, Hon. Mwai Kibaki, E.G.H., M.P., on 6th May 1979. This significant event was further blessed by the Right Reverend C.M. Gatimu, the then Bishop of Nyeri Diocese. From its inception, the school has been dedicated to providing holistic education, fostering intellectual growth, spiritual development, and community engagement. Over the decades, Consolata School has grown from strength to strength, adapting to educational reforms while upholding its core values and commitment to excellence.
              </p>
              <p className="text-gray-600 italic text-md">
                "Building on a strong foundation for a brighter future."
              </p>
            </section>

            {/* Mission Section */}
            <section className="bg-white p-8 rounded-xl shadow-lg border border-cyan-100 transform hover:scale-[1.01] transition-transform duration-300 animate-slide-up delay-100">
              <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-teal-700 mb-6 border-b-2 border-cyan-200 pb-2">
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                To produce a fully formed and informed learner who responds competitively and innovatively to the dynamic needs of the contemporary global society. We strive to cultivate critical thinkers, compassionate leaders, and responsible citizens equipped to make a positive impact.
              </p>
            </section>

            {/* Vision Section */}
            <section className="bg-white p-8 rounded-xl shadow-lg border border-cyan-100 transform hover:scale-[1.01] transition-transform duration-300 animate-slide-up delay-200">
              <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-teal-700 mb-6 border-b-2 border-cyan-200 pb-2">
                Our Vision
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                To develop essential skills that empower learners to successfully solve complex problems of everyday life, fostering resilience, adaptability, and a lifelong passion for learning. Our vision is to be a beacon of academic and moral excellence in the region.
              </p>
            </section>

            {/* Core Values Section */}
            <section className="bg-white p-8 rounded-xl shadow-lg border border-cyan-100 transform hover:scale-[1.01] transition-transform duration-300 animate-slide-up delay-300">
              <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-teal-700 mb-6 border-b-2 border-cyan-200 pb-2">
                Core Values
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg text-gray-700">
                {[
                  "Faith: Guiding our actions with spiritual conviction.",
                  "Hope: Inspiring optimism for a better future.",
                  "Charity: Cultivating compassion and selfless service.",
                  "Innovation: Embracing creativity and forward-thinking.",
                  "Integrity: Upholding honesty and strong moral principles.",
                  "Teamwork: Fostering collaboration and mutual respect.",
                  "Environmentalism: Promoting stewardship of our planet."
                ].map((value, index) => (
                  <li key={index} className="flex items-center space-x-3 bg-blue-50 p-3 rounded-lg shadow-sm">
                    <span className="text-cyan-600 text-2xl">•</span> {/* Cyan bullet */}
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Our Patron Section */}
            <section className="bg-gradient-to-br from-blue-950 to-blue-800 p-8 rounded-xl shadow-2xl text-white animate-slide-up delay-400 relative overflow-hidden">
                {/* Background image for the patron section with opacity */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Madonna_della_Consolata.jpg/800px-Madonna_della_Consolata.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
                ></div>
                {/* Content for the patron section */}
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-shrink-0">
                        {/* Example SVG icon for Mary or a religious symbol */}
                        <svg className="w-24 h-24 md:w-32 md:h-32 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 14c-2.67 0-5.33-.59-8-1.75v-1.95c0-1.1.9-2 2-2h12c1.1 0 2 .9 2 2v1.95c-2.67 1.16-5.33 1.75-8 1.75zM12 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM7 10c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1zm10 0c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1z"/>
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-4">
                            Our Patron: Consolata - Mary, Mother of Jesus
                        </h3>
                        <p className="text-lg leading-relaxed text-cyan-100">
                            Consolata School is deeply rooted in the Catholic faith, drawing inspiration from its patron, Mary, Mother of Jesus, under the title of Our Lady of Consolata. The name "Consolata" translates to "Comforter" or "Consoler," reflecting the school's commitment to nurturing students in a compassionate and supportive environment. This spiritual foundation guides our ethos, promoting values of empathy, humility, and service, and encouraging every student to find comfort, guidance, and inspiration in their educational journey.
                        </p>
                    </div>
                </div>
                {/* Subtle cyan glow animation */}
                <div className="absolute inset-0 border-4 border-cyan-500 rounded-xl opacity-20 animate-pulse-border"></div>
            </section>

          </div>

          {/* Right Column - Leadership section */}
          <div className="lg:w-1/3 flex flex-col space-y-8">
            <h3 className="text-3xl font-bold text-blue-950 mb-4 text-center lg:text-left">Our Leadership</h3>
            {/* Mapping through leadership data to render individual cards */}
            {[
              {
                img: bishop,
                name: "His Grace, The Arch-Bishop of Nyeri",
                title: "Anthony Muheria"
              },
              {
                img: director,
                name: "Fr. Steve Munyogo.",
                title: "Director, Consolata School - (Primary & JS)."
              },
              {
                img: hoi,
                name: "Mr. King'ori",
                title: "Principal, Consolata School-Nyeri."
              }
            ].map((officer, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-cyan-200 transform hover:scale-[1.02] transition-transform duration-300 overflow-hidden relative group animate-slide-up delay-500">
                <img
                  src={officer.img}
                  alt={officer.name}
                  className="w-full h-48 object-cover rounded-md mb-4 border-2 border-cyan-300 group-hover:border-cyan-500 transition-colors duration-300"
                />
                <div className="text-center">
                  <p className="text-lg font-semibold text-blue-800 group-hover:text-cyan-700 transition-colors duration-300">{officer.name}</p>
                  <p className="text-sm text-gray-600 mt-1">{officer.title}</p>
                </div>
                {/* Subtle border animation on hover */}
                <div className="absolute inset-0 border-2 border-transparent rounded-xl group-hover:border-cyan-400 transition-all duration-300 ease-out"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Animations - Defined using JSX style tag for direct inclusion */}
      <style>{`
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-border {
            0% {
                box-shadow: 0 0 0 0 rgba(6, 182, 212, 0.4);
            }
            70% {
                box-shadow: 0 0 0 10px rgba(6, 182, 212, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(6, 182, 212, 0);
            }
        }

        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }
        .animate-slide-up.delay-100 { animation-delay: 0.1s; }
        .animate-slide-up.delay-200 { animation-delay: 0.2s; }
        .animate-slide-up.delay-300 { animation-delay: 0.3s; }
        .animate-slide-up.delay-400 { animation-delay: 0.4s; }
        .animate-slide-up.delay-500 { animation-delay: 0.5s; }
        .animate-slide-up.delay-600 { animation-delay: 0.6s; } /* Added for new sections */
        .animate-slide-up.delay-700 { animation-delay: 0.7s; } /* Added for new sections */


        .animate-pulse-border {
            animation: pulse-border 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default AboutCpsPage;

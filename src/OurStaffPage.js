import React, { useState } from 'react';


// Directors
import dirDirector from './images/newDirectorSteve.jpg';
import dirBishop from './images/archbishopnyeri.jpeg';
import dirChaplain from './images/bisfrplain.jpg';

// Administrators
import adminHOI from './images/hoi.jpg';
import adminFaith from './images/faith.png';
import adminCate from './images/trcatherine.jpg';
import adminSrBetty from './images/sisterbetty.jpg';
import adminRodgers from './images/trrrodgers.jpg';

// Teaching Staff
import trDenis from './images/den.png';
import trAngela from './images/trangela.jpg';
import trDancan from './images/trdancan.jpg';
import trJennifer from './images/trjennifer.jpg';
import trIrene from './images/trirene.jpg';
import trJoseph from './images/trJoseph.jpg';
import trKelvin from './images/trkelvin.jpg';
import trMonica from './images/trmonica.jpg';

// Non-Teaching Staff
import staffJanet from './images/janet.jpg';
import staffMrKarani from './images/mrkarani.jpg';
import staffMrMichael from './images/mrmichael1.jpg';
import staffSteve from './images/steve.jpg';
import staffMrMwai from './images/mrmwai.jpg';
import staffMrsJanet from './images/mrsjanet.jpg';
import staffMrNdegwa from './images/mrndegwa.jpg';
import staffWaJulia from './images/wajulia.jpg';
import staffWambui from './images/wambu.jpg';
import stafftrizah from './images/trizah.jpg';



// Simplified SVG Icon for WhatsApp
const WhatsAppIcon = () => (
  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-message-circle">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

// Modal component for staff details
const StaffModal = ({ staff, onClose }) => {
  if (!staff) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white p-8 rounded-lg shadow-2xl max-w-md w-full relative transform transition-all duration-300 scale-100 opacity-100" onClick={(e) => e.stopPropagation()}>
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-3xl font-bold leading-none"
          onClick={onClose}
          title="Close"
        >
          &times;
        </button>
        <img
          src={staff.image}
          alt={`${staff.name} Profile`}
          className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-blue-300 mb-6"
        />
        <h3 className="text-3xl font-bold text-gray-800 text-center mb-2">{staff.name}</h3>
        <p className="text-xl text-blue-600 text-center mb-4">{staff.title}</p>
        <p className="text-gray-700 text-lg text-center leading-relaxed mb-6">{staff.description}</p>
        {staff.whatsapp && (
          <div className="text-center">
            <a
              href={`https://wa.me/${staff.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition duration-300 transform hover:scale-105"
            >
              <WhatsAppIcon className="mr-2" /> Chat on WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
};


function App() {
  const [showJoinerForm, setShowJoinerForm] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null); // State for modal data

  const openJoinerForm = () => {
    setShowJoinerForm(true);
  };

  const closeJoinerForm = () => {
    setShowJoinerForm(false);
  };

  const openStaffModal = (staff) => {
    setSelectedStaff(staff);
  };

  const closeStaffModal = () => {
    setSelectedStaff(null);
  };

 const directors = [
  {
    name: "Arch-Bishop Anthony Muheria",
    title: "Arch-Bishop of Nyeri",
    description:
      "The Arch-Bishop of Nyeri, Anthony Muheria is the director of all catholic institutions in Nyeri Arch-Diocese and thus graces our team by being one of us.",
    image: dirBishop,
    whatsapp: "+254712345678",
  },
  {
    name: "Fr. Steven Munyogo",
    title: "Director",
    description:
      "Fr. Steven Munyogo is the overall Director and Coordinator of the institution.",
    image: dirDirector,
    whatsapp: "+254712345679",
  },
  {
    name: "Fr. Ngachu",
    title: "Chaplain",
    description:
      "Fr. Ngachu ensures that the culture of the school, guided by our values is maintained and natured.",
    image: dirChaplain,
    whatsapp: "+254712345680",
  },
];

const administrators = [
  {
    name: "Mr. King'ori",
    title: "Principal",
    description:
      "Responsible for overseeing daily operations and administrative staff.",
    image: adminHOI,
    whatsapp: "+254712345681",
  },
  {
    name: "Md. Catherine Mwangi",
    title: "Deputy, Junior School",
    description:
      "Manages school facilities, maintenance, and infrastructure projects in Junior School.",
    image: adminCate,
    whatsapp: "+254712345682",
  },
  {
    name: "Md. Faith Nzangi",
    title: "Deputy, Primary School",
    description:
      "Handles student admissions and enrollment processes in primary section.",
    image: adminFaith,
    whatsapp: "+254712345683",
  },
  {
    name: "Mr. Rodgers Osano",
    title: "Senior Teacher",
    description:
      "Leads curriculum development and teacher training programs.",
    image: adminRodgers,
    whatsapp: "+254712345684",
  },
  {
    name: "Sr. Betty",
    title: "Administrative Secretary & Accountant",
    description:
      "Handles financial management, budgeting, and accounting for the school.",
    image: adminSrBetty,
    whatsapp: "+254712345685",
  },
];


const teachers = [
  {
    name: "Mr. Denis",
    title: "HOD Clubs & Societies | Grade 6Y Class Teacher",
    description: "Heads Clubs & Societies and leads Grade 6Y with dedication to student talent and leadership.",
    image: trDenis,
    whatsapp: "+254712345686"
  },
  {
    name: "Ms. Angela",
    title: "HOD Scouts | Grade 2Y Class Teacher",
    description: "Leads the Scouts movement and nurtures learners in Grade 2Y with care and discipline.",
    image: trAngela,
    whatsapp: "+254712345687"
  },
   {
    name: "Mr. Kelvin",
    title: "HOD Games & Sports | Grade 7Y Class Teacher",
    description: "Promotes athletic skills and classroom discipline in Grade 7Y as Games & Sports Head.",
    image: trKelvin,
    whatsapp: "+254712345693"
  },
  {
    name: "Mr. Dancan",
    title: "HOD Scouts | Grade 5Y Class Teacher",
    description: "Oversees Scouts activities and instills strong values in Grade 5Y learners.",
    image: trDancan,
    whatsapp: "+254712345688"
  },
  {
    name: "Ms. Jennifer",
    title: "HOD Guidance & Counselling | Grade 5Y Class Teacher",
    description: "Provides mentorship through guidance & counselling and supports academic success in Grade 5Y.",
    image: trJennifer,
    whatsapp: "+254712345690"
  },
  {
    name: "Ms. Irene",
    title: "HOD Games & Sports | Grade 8 Class Teacher",
    description: "Drives sports excellence and inspires holistic development in Grade 8 learners.",
    image: trIrene,
    whatsapp: "+254712345691"
  },
  {
    name: "Mr. Joseph",
    title: "HOD PMC | Grade 4X Class Teacher",
    description: "Leads the Pontifical Missionary Childhood group while fostering growth in Grade 4X.",
    image: trJoseph,
    whatsapp: "+254712345692"
  },
 
  {
    name: "Ms. Monica",
    title: "Patron 4K Club | Grade 2X Class Teacher",
    description: "Guides agricultural activities as 4K Club Patron and nurtures early learners in Grade 2X.",
    image: trMonica,
    whatsapp: "+254712345694"
  }
];




const nonTeachingStaff = [
  {
    name: "Ms. Janet",
    title: "Matron - Girls Dormitory",
    description: "Oversees the well-being and discipline of girls in the dormitory, ensuring a safe and nurturing environment.",
    image: staffJanet,
    whatsapp: "+254712345695"
  },
  {
    name: "Mr. Karani",
    title: "Driver",
    description: "Safely transports students and staff while maintaining school vehicles in top condition.",
    image: staffMrKarani,
    whatsapp: "+254712345696"
  },
  {
    name: "Mr. Michael",
    title: "Chef",
    description: "Prepares nutritious meals and manages the kitchen to support the health of all students.",
    image: staffMrMichael,
    whatsapp: "+254712345697"
  },
  {
    name: "Mr. Steve",
    title: "Patron - Boys Dormitory",
    description: "Provides mentorship and discipline in the boys' dormitory, ensuring structure and support.",
    image: staffSteve,
    whatsapp: "+254712345698"
  },
  {
    name: "Mr. Mwai",
    title: "Driver",
    description: "Supports logistical operations and ensures safe and timely transportation.",
    image: staffMrMwai,
    whatsapp: "+254712345699"
  },
  {
    name: "Mr. Ndegwa",
    title: "Security Officer",
    description: "Ensures the security and safety of the school premises, students, and staff.",
    image: staffMrNdegwa,
    whatsapp: "+254712345701"
  },
  {
    name: "Ms. Wa Julia",
    title: "Cleaning Department",
    description: "Maintains high hygiene standards in all school facilities and supports overall cleanliness.",
    image: staffWaJulia,
    whatsapp: "+254712345702"
  },
  {
    name: "Ms. Wambui",
    title: "Cleaning Department",
    description: "Ensures a clean and healthy learning environment through thorough daily maintenance.",
    image: staffWambui,
    whatsapp: "+254712345703"
  },
  {
    name: "Ms. Trizah",
    title: "Cleaning Department",
    description: "Promotes cleanliness and comfort throughout the campus, creating a safe space for learners.",
    image: stafftrizah,
    whatsapp: "+254712345704"
  }
];




  return (
    <div className="tchcareers font-inter bg-gray-100 min-h-screen py-8">
      <div className="main-head container mx-auto px-4">
        <div className="cbox">
          {/* CPS TALENT and Explore Professionals Section */}
          <section className="bg-white p-8 rounded-lg shadow-xl mb-12 flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 flex-shrink-0">
              <img
                src="https://placehold.co/800x400/cccccc/333333?text=Office+Environment"
                alt="Office Environment"
                className="w-full h-auto rounded-lg shadow-md object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x400/cccccc/333333?text=Image+Error"; }}
              />
            </div>
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="stjobstitle tchjtitle text-5xl font-extrabold text-gray-800 mb-4 leading-tight">CPS TALENT</h2>
              <h2 className="main-tle text-3xl font-bold text-gray-700 mb-3">Explore professionals in various departments.</h2>
              <p className="cm-cm text-gray-600 mb-6 max-w-2xl mx-auto md:mx-0">
                We vet our talent based on national standards to ensure we provide outstanding services to our students and the society in general.
              </p>
              <div className="tintro-btns cintro-btns flex justify-center md:justify-start space-x-4">
                <button
                  className="rdm-btn capply bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                  onClick={openJoinerForm}
                  id="joinerForm"
                >
                  Join
                </button>
                {/* Removed direct phone call link as per request, button remains for styling consistency if needed */}
                <span className="contact-btn chelp bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg opacity-50 cursor-not-allowed">
                  Help (Contact in modal)
                </span>
              </div>
            </div>
          </section>

          {/* Joiner Form Modal */}
          <div
            id="joinerHolder"
            className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-500 ${showJoinerForm ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
            onClick={(e) => e.target.id === 'joinerHolder' && closeJoinerForm()}
          >
            <div id="joinerMain" className="bg-white p-8 rounded-lg shadow-2xl max-w-3xl w-full mx-4 relative overflow-y-auto max-h-[90vh]">
              <div className="closureForm flex justify-end">
                <button
                  title="Close"
                  id="closeJoinForm"
                  onClick={closeJoinerForm}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-4xl font-bold leading-none p-1 rounded-full hover:bg-gray-200 transition duration-200 focus:outline-none"
                >
                  &times;
                </button>
              </div>
              <h1 id="title" className="text-3xl font-bold text-gray-800 mb-4 text-center">Consolata School Job Application Form</h1>
              <p id="description" className="text-gray-600 mb-6 text-center">Thank you for wanting to join us.</p>
              <form action="./php/applyjob.php" id="survey-form" className="space-y-5">
                <label htmlFor="name" id="name-label" className="block text-gray-700 font-medium text-lg">Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your name"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 text-lg"
                />

                <label htmlFor="email" id="email-label" className="block text-gray-700 font-medium text-lg">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your Email"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 text-lg"
                />

                <label htmlFor="number" id="number-label" className="block text-gray-700 font-medium text-lg">Age</label>
                <input
                  type="number"
                  id="number"
                  placeholder="Age"
                  min="10"
                  max="99"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 text-lg"
                />

                <label htmlFor="dropdown" id="drop-down" className="block text-gray-700 font-medium text-lg">Which option best describes your current role?</label>
                <select name="role" id="dropdown" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 bg-white text-lg">
                  <option value="">Select current role</option>
                  <option value="Student">Student</option>
                  <option value="Full Time Job">Full Time Job</option>
                  <option value="Full Time Learner">Full Time Learner</option>
                  <option value="part Time Learner">Part Time Learner</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                  <option value="Other">Other</option>
                </select>

                <label htmlFor="name-recommend" className="block text-gray-700 font-medium text-lg">Would you recommend Consolata School to a friend?</label>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center text-gray-700 text-lg">
                    <input type="radio" name="recommend" value="definitely" defaultChecked className="form-radio h-5 w-5 text-blue-600 mr-2" />
                    <span className="def valpadding">Definitely</span>
                  </label>
                  <label className="flex items-center text-gray-700 text-lg">
                    <input type="radio" name="recommend" value="maybe" className="form-radio h-5 w-5 text-blue-600 mr-2" />
                    <span className="maybe valpadding">Maybe</span>
                  </label>
                  <label className="flex items-center text-gray-700 text-lg">
                    <input type="radio" name="recommend" value="Not sure" className="form-radio h-5 w-5 text-blue-600 mr-2" />
                    <span className="nsure valpadding">Not sure</span>
                  </label>
                </div>

                <label htmlFor="department-select" className="fav-feature block text-gray-700 font-medium text-lg">Select department?</label>
                <select name="department" id="department-select" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 bg-white text-lg">
                  <option defaultValue>Select an option</option>
                  <option>Administration</option>
                  <option>Teaching</option>
                  <option>Non-Teaching</option>
                  <option>Security</option>
                </select>

                <label htmlFor="learn-about" className="improve block text-gray-700 font-medium text-lg">
                  How did you learn about Consolata School (<small className="text-gray-500">Check all that apply</small>)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {['Facebook', 'WhatsApp', 'Twitter X', 'Instagram', 'Friends', 'Newspaper', 'Youtube', 'City Meetups'].map((source) => (
                    <label key={source} className="flex items-center text-gray-700 text-lg">
                      <input type="checkbox" value={source.toLowerCase().replace(' ', '-')} className="form-checkbox h-5 w-5 text-blue-600 mr-2" />
                      <span className="valpadding">{source}</span>
                    </label>
                  ))}
                </div>

                <label htmlFor="comments" className="comments block text-gray-700 font-medium text-lg">
                  Describe yourself in less than 100 words and the vacancy you wish to apply for?
                </label>
                <textarea
                  placeholder="Enter your comments here..."
                  spellCheck="true"
                  name="comments"
                  id="comments"
                  cols="30"
                  rows="8"
                  className="comments w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 text-lg"
                ></textarea>

                <button
                  id="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>

          {/* Directors Section */}
          <section className="team-section mt-16 bg-white p-8 rounded-lg shadow-xl">
            <h3 className="team-wrap-title text-4xl font-extrabold text-gray-800 mb-10 text-center">OUR TEAM (Directors)</h3>

            <div className="top-level-team tm-wrap space-y-12">
              {directors.map((director, index) => (
                <div
                  key={index}
                  className="tm-bg flex flex-col md:flex-row items-center bg-blue-50 p-6 rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
                  onClick={() => openStaffModal(director)} // Open modal on click
                >
                  <img
                    src={director.image}
                    alt={`${director.name} Profile picture`}
                    className="tm-img w-36 h-36 rounded-full object-cover border-4 border-blue-400 mb-4 md:mb-0 md:mr-8 flex-shrink-0"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x150/cccccc/333333?text=Image+Error"; }}
                  />
                  <div className="tm-content text-center md:text-left flex-grow">
                    <div className="tm-bx-pro mb-3">
                      <p className="tm-mb-name text-2xl font-bold text-gray-800">{director.name}</p>
                      <p className="tm-small text-blue-700 text-lg">{director.title}</p>
                    </div>
                    <p className="tm-des text-gray-700 leading-relaxed mb-4">
                      {director.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Administrators Section */}
          <section className="team-section mt-16 bg-white p-8 rounded-lg shadow-xl">
            <h3 className="team-wrap-title text-4xl font-extrabold text-gray-800 mb-10 text-center">OUR TEAM (Administrators)</h3>

            <div className="top-level-team tm-wrap space-y-12">
              {administrators.map((admin, index) => (
                <div
                  key={index}
                  className="tm-bg flex flex-col md:flex-row items-center bg-green-50 p-6 rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
                  onClick={() => openStaffModal(admin)} // Open modal on click
                >
                  <img
                    src={admin.image}
                    alt={`${admin.name} Profile picture`}
                    className="tm-img w-32 h-32 rounded-full object-cover border-4 border-green-400 mb-4 md:mb-0 md:mr-6 flex-shrink-0"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x150/cccccc/333333?text=Image+Error"; }}
                  />
                  <div className="tm-content text-center md:text-left flex-grow">
                    <div className="tm-bx-pro mb-3">
                      <p className="tm-mb-name text-xl font-bold text-gray-800">{admin.name}</p>
                      <p className="tm-small text-green-700 text-sm">{admin.title}</p>
                    </div>
                    <p className="tm-des text-gray-700 leading-relaxed mb-4">
                      {admin.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Teaching Staff Section */}
          <section className="team-section mt-16 bg-white p-8 rounded-lg shadow-xl">
            <h3 className="team-wrap-title text-4xl font-extrabold text-gray-800 mb-10 text-center">OUR TEACHING STAFF</h3>

            <div className="flex flex-wrap justify-center gap-8">
              {teachers.map((teacher, index) => (
                <div
                  key={index}
                  className="tm-bg flex flex-col items-center bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 cursor-pointer"
                  onClick={() => openStaffModal(teacher)} // Open modal on click
                >
                  <img
                    src={teacher.image}
                    alt={`${teacher.name} Profile picture`}
                    className="tm-img w-28 h-28 rounded-full object-cover border-4 border-purple-200 mb-4 flex-shrink-0"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x150/cccccc/333333?text=Image+Error"; }}
                  />
                  <div className="tm-content text-center flex-grow">
                    <div className="tm-bx-pro mb-3">
                      <p className="tm-mb-name text-lg font-bold text-gray-800">{teacher.name}</p>
                      <p className="tm-small text-purple-600 text-sm">{teacher.title}</p>
                    </div>
                    <p className="tm-des text-gray-700 text-sm leading-relaxed mb-4">
                      {teacher.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Non-Teaching Staff Section */}
          <section className="team-section mt-16 bg-white p-8 rounded-lg shadow-xl">
            <h3 className="team-wrap-title text-4xl font-extrabold text-gray-800 mb-10 text-center">OUR NON-TEACHING STAFF</h3>

            <div className="flex flex-wrap justify-center gap-8">
              {nonTeachingStaff.map((staff, index) => (
                <div
                  key={index}
                  className="tm-bg flex flex-col items-center bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 cursor-pointer"
                  onClick={() => openStaffModal(staff)} // Open modal on click
                >
                  <img
                    src={staff.image}
                    alt={`${staff.name} Profile picture`}
                    className="tm-img w-28 h-28 rounded-full object-cover border-4 border-orange-200 mb-4 flex-shrink-0"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x150/cccccc/333333?text=Image+Error"; }}
                  />
                  <div className="tm-content text-center flex-grow">
                    <div className="tm-bx-pro mb-3">
                      <p className="tm-mb-name text-lg font-bold text-gray-800">{staff.name}</p>
                      <p className="tm-small text-orange-600 text-sm">{staff.title}</p>
                    </div>
                    <p className="tm-des text-gray-700 text-sm leading-relaxed mb-4">
                      {staff.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      {/* Staff Detail Modal */}
      <StaffModal staff={selectedStaff} onClose={closeStaffModal} />
    </div>
  );
}

export default App;

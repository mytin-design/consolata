import React, { useState } from 'react';
import { Shield, FileText, Users, Lock, ChevronDown, Mail, Phone, MapPin, ExternalLink, Calendar, Clock, Facebook, Twitter, Instagram, Linkedin, Rss } from 'lucide-react'; // Importing necessary Lucide icons

// Utility for smooth scrolling
const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const App = () => {
  return (
    <div className="font-inter bg-white text-navy min-h-screen">
      {/* Header Section - Removed as per request */}
      {/* <Header /> */}

      {/* Hero Section */}
      <HeroSection />

      {/* Privacy Features Section */}
      <PrivacyFeatures />

      {/* Privacy FAQ Section */}
      <PrivacyFAQ />

      {/* Call To Action Section */}
      <CallToAction />

      {/* Footer Section - Removed as per request */}
      {/* <Footer /> */}
    </div>
  );
};

// Header component - Retained for reference but not rendered by App
const Header = () => {
  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Admissions', id: 'admissions' },
    { name: 'Academics', id: 'academics' },
    { name: 'Contact', id: 'contact' },
    { name: 'Privacy Policy', id: 'privacy-policy-top' },
  ];

  return (
    <header className="py-4 px-6 md:px-12 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        {/* Top Bar - Contact Info & Socials */}
        <div className="w-full md:w-auto flex flex-col md:flex-row items-center justify-between text-sm text-gray-600 mb-2 md:mb-0">
          <div className="flex items-center space-x-4 mb-2 md:mb-0">
            <span className="flex items-center"><Calendar size={16} className="mr-1 text-cyan" /> Working Hours: Mon-Fri, 7am - 5pm</span>
            <span className="flex items-center"><Mail size={16} className="mr-1 text-cyan" /> info@consolataschool.org</span>
            <span className="flex items-center"><Phone size={16} className="mr-1 text-cyan" /> +254 7XX XXX XXX</span>
          </div>
          <div className="flex items-center space-x-3">
            <Facebook size={18} className="text-navy hover:text-cyan cursor-pointer" />
            <Twitter size={18} className="text-navy hover:text-cyan cursor-pointer" />
            <Instagram size={18} className="text-navy hover:text-cyan cursor-pointer" />
            <Linkedin size={18} className="text-navy hover:text-cyan cursor-pointer" />
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="w-full md:w-auto flex flex-col md:flex-row items-center justify-between mt-4 md:mt-0">
          <div className="text-2xl font-bold text-navy mr-auto md:mr-0">Consolata School</div>
          <ul className="flex flex-wrap justify-center md:flex-row md:space-x-8 mt-4 md:mt-0">
            {navLinks.map((link) => (
              <li key={link.name} className="mb-2 md:mb-0">
                <a
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
                  className="text-navy hover:text-cyan transition-colors duration-300 px-3 py-1 rounded-md"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

const HeroSection = () => {
  return (
    <section id="privacy-policy-top" className="relative h-64 md:h-96 flex items-center justify-center bg-gray-100 text-navy py-12 px-6 md:px-12 rounded-lg m-4 md:m-8">
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">Privacy Policy</h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
          Understanding Your Data Rights at Consolata School - Nyeri Primary and Junior Secondary School.
        </p>
      </div>
      {/* Background decoration - subtle circles from template */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-1/4 -right-1/4 w-96 h-96 rounded-full bg-cyan opacity-10"></div>
        <div className="absolute -top-1/4 -left-1/4 w-72 h-72 rounded-full bg-cyan opacity-5"></div>
      </div>
    </section>
  );
};

const PrivacyFeatures = () => {
  const features = [
    {
      icon: <FileText size={48} className="text-cyan mb-4" />,
      title: 'Data Collection',
      description: 'Details on the types of information we collect and why it is necessary for educational purposes.',
      linkText: 'Learn More',
    },
    {
      icon: <Users size={48} className="text-cyan mb-4" />,
      title: 'Data Usage',
      description: 'How we utilize collected data to enhance the educational experience and ensure student well-being.',
      linkText: 'Learn More',
    },
    {
      icon: <Shield size={48} className="text-cyan mb-4" />,
      title: 'Data Security',
      description: 'Measures we take to protect your personal and educational data from unauthorized access.',
      linkText: 'Learn More',
    },
    {
      icon: <Lock size={48} className="text-cyan mb-4" />,
      title: 'Your Rights',
      description: 'Information about your rights regarding your data and how to exercise them effectively.',
      linkText: 'Learn More',
    },
  ];

  return (
    <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-navy mb-4">Our Commitment to Your Privacy</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          At Consolata School, we are dedicated to protecting the privacy of our students, parents, and staff. This page outlines our practices regarding data collection, usage, and security.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-8 bg-white rounded-xl shadow-lg border border-gray-200 transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            {feature.icon}
            <h3 className="text-xl font-bold text-navy mb-3">{feature.title}</h3>
            <p className="text-gray-700 mb-4">{feature.description}</p>
            <a href="#" className="text-cyan font-semibold hover:underline flex items-center">
              {feature.linkText} <ExternalLink size={16} className="ml-1" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

const PrivacyFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What personal data does Consolata School collect?',
      answer: 'We collect student names, dates of birth, contact information, academic records, health information, and parent/guardian details for enrollment, educational, and safety purposes.',
    },
    {
      question: 'How does the school use my child\'s academic data?',
      answer: 'Academic data is primarily used for tracking progress, personalized learning, reporting to parents, and internal school assessments to improve educational outcomes.',
    },
    {
      question: 'Is my data shared with third parties?',
      answer: 'Personal data may be shared with essential third parties only when necessary for school operations (e.g., examination bodies, educational software providers, transportation services) and with explicit consent where required. We ensure all third parties adhere to strict data protection standards.',
    },
    {
      question: 'How long does Consolata School retain personal data?',
      answer: 'We retain personal data for as long as necessary to fulfill the purposes for which it was collected, including legal or regulatory requirements. Specific retention periods vary based on data type.',
    },
    {
      question: 'Can I access or correct my child\'s personal data?',
      answer: 'Yes, parents/guardians have the right to access and request corrections to their child\'s personal data. Please contact the school administration to make such requests.',
    },
    {
      question: 'What if I have further privacy concerns?',
      answer: 'If you have additional questions or concerns regarding our privacy practices, please contact our Data Protection Officer through the contact details provided on this page.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-6 md:px-12 max-w-5xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-extrabold text-navy text-center mb-12">
        Frequently Asked Questions About Privacy
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-200">
            <button
              className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
              onClick={() => toggleFAQ(index)}
            >
              <span className="text-xl font-semibold text-navy">{faq.question}</span>
              <ChevronDown
                size={24}
                className={`text-cyan transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
              />
            </button>
            {openIndex === index && (
              <div className="px-6 pb-6 pt-2 text-gray-700">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

const CallToAction = () => {
  return (
    <section className="py-20 px-6 md:px-12 bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-xl m-4 md:m-8 text-white text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
        Have More Questions? Contact Us.
      </h2>
      <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
        If you have any further questions or require clarification regarding our privacy practices, please do not hesitate to reach out to our dedicated team.
      </p>
      <button
        // Removed scrollToSection('footer-contact') since footer is removed
        className="bg-navy text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-colors duration-300 shadow-lg hover:shadow-xl"
      >
        Contact Us Now
      </button>
    </section>
  );
};

// Footer component - Retained for reference but not rendered by App
const Footer = () => {
  return (
    <footer id="footer-contact" className="bg-white py-12 px-6 md:px-12 text-navy border-t border-gray-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Section */}
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-2xl font-bold mb-4">Consolata School</h3>
          <p className="text-gray-700 mb-4">
            Empowering minds through quality education, rooted in strong values and a commitment to privacy and student welfare.
          </p>
          <div className="flex space-x-4">
            <Facebook size={24} className="text-navy hover:text-cyan cursor-pointer" />
            <Twitter size={24} className="text-navy hover:text-cyan cursor-pointer" />
            <Instagram size={24} className="text-navy hover:text-cyan cursor-pointer" />
            <Linkedin size={24} className="text-navy hover:text-cyan cursor-pointer" />
            <Rss size={24} className="text-navy hover:text-cyan cursor-pointer" />
          </div>
        </div>

        {/* School Links */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Consolata School</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-700 hover:text-cyan transition-colors duration-300">Home</a></li>
            <li><a href="#" className="text-gray-700 hover:text-cyan transition-colors duration-300">About Us</a></li>
            <li><a href="#" className="text-gray-700 hover:text-cyan transition-colors duration-300">Admissions</a></li>
            <li><a href="#" className="text-gray-700 hover:text-cyan transition-colors duration-300">Academics</a></li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Support</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-700 hover:text-cyan transition-colors duration-300">Contact Us</a></li>
            <li><a href="#" className="text-gray-700 hover:text-cyan transition-colors duration-300">FAQs</a></li>
            <li><a href="#" className="text-gray-700 hover:text-cyan transition-colors duration-300">Privacy Policy</a></li>
            <li><a href="#" className="text-gray-700 hover:text-cyan transition-colors duration-300">Terms of Service</a></li>
          </ul>
        </div>

        {/* Join Our Newsletter - Simplified for privacy page */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Contact Information</h4>
          <p className="text-gray-700 flex items-center mb-2"><MapPin size={18} className="mr-2 text-cyan" /> Nyeri, Nyeri County, Kenya</p>
          <p className="text-gray-700 flex items-center mb-2"><Phone size={18} className="mr-2 text-cyan" /> +254 7XX XXX XXX</p>
          <p className="text-gray-700 flex items-center"><Mail size={18} className="mr-2 text-cyan" /> info@consolataschool.org</p>
        </div>
      </div>
      <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600">
        <p className="text-sm">&copy; 2025 Consolata School. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default App;

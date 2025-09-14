import React, { useState, useEffect } from 'react';
// Assuming these images are in your src/images folder or publicly accessible
import cpsouter15 from './images/cpsouter15.jpg';
import swimming from './images/swimming.JPG';
import teachers from './images/teachers.jpg';

const HeroSection = () => {
  const [slideIndex, setSlideIndex] = useState(0);

  const slidesData = [
    {
      id: 'main',
      type: 'text',
      titleX: 'ARCH-DIOCESE OF NYERI',
      title: 'CONSOLATA SCHOOL - NYERI (PRIMARY & JS)',
      description: 'To produce a fully formed and informed learner who competitively solves problems in a contemporary society.',
      cite: 'Our Lady of Consolata Pray For Us',
      buttonText: 'JOIN',
      buttonLink: './admissions.html',
      buttonColor: 'bg-red-600 hover:bg-red-700' // Tailwind class for red button
    },
    {
      id: 'lab',
      type: 'image',
      image: cpsouter15,
      alt: 'Modern Js Lab',
      captionTitle: 'Modern Junior School Science Laboratory',
      captionText: 'Take a quick glimpse of our fully equipped modern science lab for junior school.',
      buttonText: 'View',
      buttonLink: './cpslab.html',
      buttonColor: 'bg-blue-600 hover:bg-blue-700' // Default button color
    },
    {
      id: 'swimming',
      type: 'image',
      image: swimming,
      alt: 'Co-Curricular Activities',
      captionTitle: 'Co-Curricular Activities',
      captionText: 'When we say your child is fully formed and informed...',
      buttonText: 'View',
      buttonLink: './events.html',
      buttonColor: 'bg-blue-600 hover:bg-blue-700' // Default button color
    },
    {
      id: 'staff',
      type: 'image',
      image: teachers,
      alt: 'CPS Staff',
      captionTitle: "The School's Staff",
      captionText: 'A professional and dedicated team that...',
      buttonText: 'View',
      buttonLink: './ourstaff.html',
      buttonColor: 'bg-blue-600 hover:bg-blue-700' // Default button color
    }
  ];

  const totalSlides = slidesData.length;

  const showSlides = (n) => {
    let newIndex = n;
    if (newIndex >= totalSlides) {
      newIndex = 0;
    }
    if (newIndex < 0) {
      newIndex = totalSlides - 1;
    }
    setSlideIndex(newIndex);
  };

  const plusSlides = (n) => {
    showSlides(slideIndex + n);
  };

  const goToSlide = (n) => {
    showSlides(n - 1);
  };

  useEffect(() => {
    showSlides(slideIndex);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      plusSlides(1);
    }, 5000);

    return () => clearInterval(interval);
  }, [slideIndex]);

  return (
    // Added pt-16 (padding-top: 4rem) here to push the content down
    <div className="container mx-auto py-8 mt-48">
      <div className="relative overflow-hidden rounded-lg shadow-lg">
        {slidesData.map((slide, index) => (
          <div
            className={`transition-opacity duration-700 ease-in-out ${index === slideIndex ? 'opacity-100 block' : 'opacity-0 hidden'}`}
            key={slide.id}
          >
            <div className="absolute top-4 left-4 z-10 text-white text-lg font-bold bg-black bg-opacity-50 px-3 py-1 rounded">
              {index + 1} / {totalSlides}
            </div>
            {slide.type === 'text' ? (
              <div className="flex flex-col items-center justify-center h-96 bg-gradient-to-r from-blue-700 to-blue-500 text-white p-6 text-center">
                <h2 className="text-3xl md:text-5xl font-extrabold mb-4 uppercase">{slide.titleX}</h2>
                <p className="text-2xl md:text-4xl font-bold mb-6 uppercase">{slide.title}</p>
                <p className="text-lg md:text-xl max-w-2xl leading-relaxed mb-8">
                  {slide.description}
                  <br /><br />
                  <cite className="block mt-4 italic">{slide.cite}</cite>
                </p>
                <a href={slide.buttonLink} className={`inline-block px-8 py-3 rounded-full text-lg font-semibold text-white ${slide.buttonColor} transition duration-300 transform hover:scale-105`}>
                  {slide.buttonText} &rarr;
                </a>
              </div>
            ) : (
              <div className="relative">
                <img src={slide.image} alt={slide.alt} className="w-full h-[500px] object-cover" /> {/* Fixed height for consistency */}
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end p-8 text-white">
                  <div className="max-w-xl">
                    <h2 className="text-3xl font-bold mb-3">{slide.captionTitle}</h2>
                    <p className="text-lg leading-relaxed mb-6">{slide.captionText}</p>
                    <a href={slide.buttonLink} className={`inline-block px-6 py-3 rounded-full text-lg font-semibold text-white ${slide.buttonColor} transition duration-300 transform hover:scale-105`}>
                      {slide.buttonText}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Navigation buttons */}
        <button
          onClick={() => plusSlides(-1)}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full text-2xl hover:bg-opacity-75 focus:outline-none"
        >
          &#10094;
        </button>
        <button
          onClick={() => plusSlides(1)}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full text-2xl hover:bg-opacity-75 focus:outline-none"
        >
          &#10095;
        </button>
      </div>

      {/* Indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {slidesData.map((_, index) => (
          <span
            className={`h-3 w-3 rounded-full cursor-pointer transition-colors duration-300 ${index === slideIndex ? 'bg-blue-600' : 'bg-gray-400 hover:bg-gray-500'}`}
            key={index}
            onClick={() => goToSlide(index + 1)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
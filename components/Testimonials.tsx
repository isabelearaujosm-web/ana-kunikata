import React, { useState } from 'react';

const testimonialImages = [
  "https://i.imgur.com/GZ5lGzF.png",
  "https://i.imgur.com/bWkP3b0.png",
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? testimonialImages.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === testimonialImages.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-12">
          O que dizem sobre <span className="text-pink-400">meu trabalho</span>
        </h2>
        <div className="relative max-w-sm mx-auto h-auto aspect-[9/16] sm:h-[60vh] sm:max-h-[500px]">
          {testimonialImages.map((imageUrl, index) => (
            <div
              key={index}
              className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
            >
              <div className="flex items-center justify-center h-full rounded-lg overflow-hidden p-2 bg-neutral-100 shadow-lg">
                <img 
                  src={imageUrl} 
                  alt={`Depoimento ${index + 1}`} 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center items-center space-x-4 mt-8">
            <button onClick={goToPrevious} className="bg-white p-3 rounded-full shadow-md hover:bg-neutral-100 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <div className="flex space-x-2">
              {testimonialImages.map((_, index) => (
                 <button key={index} onClick={() => setCurrentIndex(index)} className={`w-3 h-3 rounded-full ${index === currentIndex ? 'bg-pink-400' : 'bg-neutral-300'} transition-colors`}></button>
              ))}
            </div>
            <button onClick={goToNext} className="bg-white p-3 rounded-full shadow-md hover:bg-neutral-100 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
        </div>
      </div>
    </section>
  );
};
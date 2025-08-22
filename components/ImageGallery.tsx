import React from 'react';

const images = [
  { src: 'https://i.imgur.com/zChBONh.jpeg', alt: 'Unha decorada com detalhes delicados' },
  { src: 'https://images.pexels.com/photos/3997388/pexels-photo-3997388.jpeg', alt: 'Unhas com esmalte rosa e arte floral' },
  { src: 'https://images.pexels.com/photos/5799371/pexels-photo-5799371.jpeg', alt: 'Unhas amendoadas com flores secas encapsuladas' },
  { src: 'https://images.pexels.com/photos/3997390/pexels-photo-3997390.jpeg', alt: 'Nail art com tons de rosa e branco' },
  { src: 'https://images.pexels.com/photos/8499245/pexels-photo-8499245.jpeg', alt: 'Unhas longas com design moderno em tons pastel' },
  { src: 'https://images.pexels.com/photos/3997386/pexels-photo-3997386.jpeg', alt: 'Mão com unhas bem cuidadas mostrando um anel' },
];

export const ImageGallery: React.FC = () => {
  return (
    <section id="gallery" className="bg-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div key={index} className="aspect-square bg-neutral-100 rounded-2xl overflow-hidden shadow-lg group">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 transform group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
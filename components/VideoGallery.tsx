import React from 'react';

export const VideoGallery: React.FC = () => {
  const videos = [
    {
      id: 'u9tu3p6t9lA',
      title: 'Demonstração de técnica de unhas',
    },
    {
      id: 'Rer2f-lIj9s',
      title: 'Resultado de alongamento',
    },
  ];

  return (
    <section id="gallery" className="bg-white py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">
          Conheça Meu <span className="text-pink-400">Trabalho</span>
        </h2>
        <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-12">
          Veja na prática a dedicação e a técnica que aplico em cada atendimento e curso.
        </p>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {videos.map((video) => (
            <div key={video.id} className="aspect-video overflow-hidden rounded-2xl shadow-xl">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
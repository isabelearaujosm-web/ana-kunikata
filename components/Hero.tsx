import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-neutral-800 leading-tight mb-6">
            Transforme suas unhas em{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-500">
              verdadeiras joias
            </span>
            .
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 mb-8 max-w-lg mx-auto md:mx-0">
            Ou torne-se uma profissional de sucesso no Nail Design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="https://wa.me/5511973954333?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20atendimentos."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-400 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-pink-500 transition-all transform hover:scale-105 shadow-lg"
            >
              Agendar Atendimento
            </a>
            <a
              href="https://wa.me/5511973954333?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20cursos."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-neutral-200 text-neutral-800 font-bold py-3 px-8 rounded-full text-lg hover:bg-neutral-300 transition-all transform hover:scale-105"
            >
              Quero Aprender
            </a>
          </div>
        </div>
        <div className="hidden md:block">
          <img 
            src="https://images.pexels.com/photos/3997388/pexels-photo-3997388.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="Unhas bem feitas com arte" 
            className="rounded-3xl shadow-2xl w-full h-auto object-cover aspect-[4/5]"
          />
        </div>
      </div>
    </section>
  );
};
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto px-6 py-20 md:py-32 text-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-neutral-800 leading-tight mb-6">
            Transforme suas unhas em{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-500">
              verdadeiras joias
            </span>
            .
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            Ou torne-se uma profissional de sucesso no Nail Design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
              className="border-2 border-pink-400 text-pink-500 font-bold py-3 px-8 rounded-full text-lg hover:bg-pink-400 hover:text-white transition-all transform hover:scale-105"
            >
              Quero Aprender
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
import React from 'react';

export const FinalCTA: React.FC = () => {
  return (
    <section id="contact" className="bg-white py-20">
      <div className="container mx-auto px-6">
        <div className="bg-pink-400 rounded-3xl text-center text-white p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full"></div>
          <div className="absolute -top-16 -right-10 w-52 h-52 bg-white/10 rounded-full"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 z-10 relative">Pronta para a transformação?</h2>
          <p className="text-lg max-w-2xl mx-auto mb-8 z-10 relative">
            Seja para transformar suas unhas ou sua carreira, aqui você encontra o que precisa. Reserve seu horário ou sua vaga agora mesmo!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center z-10 relative">
            <a
              href="https://wa.me/5511973954333?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20atendimento."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-pink-500 font-bold py-3 px-8 rounded-full text-lg hover:bg-pink-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Agendar Atendimento
            </a>
            <a
              href="https://wa.me/5511973954333?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20cursos."
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-white hover:text-pink-500 transition-all transform hover:scale-105"
            >
              Quero Aprender
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
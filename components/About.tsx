import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="bg-white py-20">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
           <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">
            Prazer, sou a <span className="text-pink-400">Ana Kunikata</span>.
          </h2>
          <p className="text-neutral-600 mb-4 leading-relaxed">
            Sou Ana Kunikata, Nail Designer com 15 anos de experiência. Construí uma cartela sólida de clientes e alunas ao longo dos anos, com um método próprio baseado em técnicas modernas, inovadoras e eficientes.
          </p>
          <p className="text-neutral-600 mb-4 leading-relaxed">
            Tenho mais de 25 certificações, sempre me atualizando para entregar o melhor em cada atendimento e curso. Estou por dentro das inovações do mercado: redução de tempo, otimização de mesa e técnicas que realmente valorizam o seu trabalho.
          </p>
           <p className="text-neutral-600 mb-6 leading-relaxed">
            Se você busca excelência, aprendizado de verdade e resultados que fazem diferença, estou pronta para transformar sua jornada.
          </p>
           <a
              href="https://wa.me/5511973954333?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20voc%C3AA."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-400 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-pink-500 transition-all transform hover:scale-105 shadow-lg"
            >
              Fale Comigo
            </a>
        </div>
        <div className="order-1 md:order-2">
           <img 
            src="https://i.imgur.com/PegmEeB.jpeg" 
            alt="Foto da Nail Designer Ana Kunikata" 
            className="rounded-3xl shadow-2xl w-full h-auto object-cover aspect-[4/5]"
          />
        </div>
      </div>
    </section>
  );
};
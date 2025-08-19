import React from 'react';
import { SparklesIcon, ShieldIcon, PaintBrushIcon } from './icons';

const ServiceItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 bg-pink-100 p-3 rounded-full">
      {icon}
    </div>
    <div>
      <h4 className="text-xl font-bold text-neutral-800">{title}</h4>
      <p className="text-neutral-600">{description}</p>
    </div>
  </div>
);

export const Services: React.FC = () => {
  const services = [
    { icon: <SparklesIcon />, title: "Alongamento em Fibra de Vidro", description: "Naturalidade e resistência para unhas longas e impecáveis." },
    { icon: <ShieldIcon />, title: "Blindagem e Esmaltação em Gel", description: "Proteção e fortalecimento para unhas naturais, com brilho duradouro." },
    { icon: <PaintBrushIcon />, title: "Nail Art Personalizada", description: "Designs exclusivos e criativos para transformar suas unhas em uma obra de arte." },
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">Serviços Exclusivos</h2>
        <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-12">
          Cuidado, técnica e arte para unhas que refletem sua personalidade.
        </p>
        <div className="grid md:grid-cols-2 gap-10 text-left max-w-4xl mx-auto mb-12">
          {services.map((service, index) => (
            <ServiceItem key={index} {...service} />
          ))}
        </div>
        <a
          href="https://wa.me/5511973954333?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-pink-400 text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-pink-500 transition-all transform hover:scale-105 shadow-lg"
        >
          Agende agora seu horário
        </a>
      </div>
    </section>
  );
};
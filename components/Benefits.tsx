import React from 'react';
import { DiamondIcon, HeartIcon, CertificateIcon, UsersIcon } from './icons';

const BenefitCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
    <div className="inline-block bg-pink-100 p-4 rounded-full mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-neutral-800 mb-2">{title}</h3>
    <p className="text-neutral-600">{description}</p>
  </div>
);

export const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <DiamondIcon />,
      title: "Técnicas Modernas",
      description: "Resultados duradouros e sofisticados com os métodos mais atuais do mercado."
    },
    {
      icon: <HeartIcon />,
      title: "Atendimento Humanizado",
      description: "Uma experiência relaxante e exclusiva, pensada em cada detalhe para você."
    },
    {
      icon: <CertificateIcon />,
      title: "Método Exclusivo",
      description: "Cursos do básico ao avançado com uma didática única para seu sucesso."
    },
    {
      icon: <UsersIcon />,
      title: "Suporte Personalizado",
      description: "Acompanhamento de perto para alunas, garantindo seu desenvolvimento."
    }
  ];

  return (
    <section id="benefits" className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard key={index} {...benefit} />
          ))}
        </div>
      </div>
    </section>
  );
};
import React from 'react';
import { CheckCircleIcon } from './icons';

const CourseCard: React.FC<{ title: string; subtitle: string; children: React.ReactNode; }> = ({ title, subtitle, children }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg border border-pink-100 flex flex-col h-full">
    <h3 className="text-2xl font-bold text-neutral-800">{title}</h3>
    <p className="text-pink-500 font-semibold mb-4">{subtitle}</p>
    <div className="flex-grow">{children}</div>
    <a 
        href="https://wa.me/5511973954333?text=Ol%C3%A1!%20Tenho%20interesse%20em%20um%20dos%20cursos." 
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-8 w-full text-center bg-neutral-800 text-white font-bold py-3 px-8 rounded-full hover:bg-neutral-900 transition-all transform hover:scale-105"
      >
      Quero Aprender
    </a>
  </div>
);

export const Courses: React.FC = () => {
  return (
    <section id="courses" className="bg-white py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">
          Formação <span className="text-pink-400">Presencial</span>
        </h2>
        <p className="text-lg text-neutral-600 max-w-3xl mx-auto mb-12">
          Aprenda minhas técnicas do zero ao avançado e torne-se uma Nail Designer de sucesso. Escolha a formação ideal para você.
        </p>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-10 max-w-7xl mx-auto items-stretch">
          
          <CourseCard title="Nail Power Start" subtitle="Para Iniciantes">
            <p className="text-neutral-600 mb-6 text-left">Em apenas 1 dia de curso, você aprende as técnicas essenciais para um início de carreira sólido.</p>
            <ul className="space-y-3 text-left">
              <li className="flex items-start"><CheckCircleIcon /><span className="ml-3">Esmaltação em gel</span></li>
              <li className="flex items-start"><CheckCircleIcon /><span className="ml-3">Blindagem profissional</span></li>
              <li className="flex items-start"><CheckCircleIcon /><span className="ml-3">Cuticulagem com cera e brocas</span></li>
              <li className="flex items-start"><CheckCircleIcon /><span className="ml-3">Certificado & Coffee break</span></li>
              <li className="flex items-start font-semibold text-pink-500"><CheckCircleIcon /><span className="ml-3">1 mês de mentoria comigo!</span></li>
            </ul>
          </CourseCard>

          <CourseCard title="Nail Pro Boost" subtitle="Curso Avançado">
             <p className="text-neutral-600 mb-6 text-left">São 2 dias presenciais comigo, com muita prática e orientação individual para você se aperfeiçoar.</p>
             <p className="font-semibold text-neutral-700 text-left mb-2">Curso inclui:</p>
             <ul className="space-y-3 text-left">
                <li className="flex items-start"><CheckCircleIcon /><span className="ml-3">Kit completo para começar</span></li>
                <li className="flex items-start"><CheckCircleIcon /><span className="ml-3">Certificado de conclusão</span></li>
                <li className="flex items-start"><CheckCircleIcon /><span className="ml-3">Suporte exclusivo</span></li>
                <li className="flex items-start"><CheckCircleIcon /><span className="ml-3">Coffee break nos dois dias</span></li>
                <li className="flex items-start font-semibold text-pink-500"><CheckCircleIcon /><span className="ml-3">3 meses de mentoria!</span></li>
             </ul>
          </CourseCard>

          <CourseCard title="Aprimore suas Habilidades" subtitle="Para quem já atua na área">
            <p className="text-neutral-600 mb-6 text-left">Evolua cada vez mais e se destaque no mercado com técnicas que otimizam seu trabalho.</p>
            <ul className="space-y-4 text-left">
              <li className="flex items-start">
                <span className="text-2xl mr-2">✨</span>
                <div>
                  <h4 className="font-semibold">Redução de tempo no atendimento</h4>
                  <p className="text-neutral-600 text-sm">Estratégias para otimizar seu tempo sem perder a qualidade.</p>
                </div>
              </li>
               <li className="flex items-start">
                <span className="text-2xl mr-2">✨</span>
                <div>
                  <h4 className="font-semibold">Domínio dos principais formatos</h4>
                  <p className="text-neutral-600 text-sm">Aprenda técnicas para alcançar os formatos mais pedidos com perfeição.</p>
                </div>
              </li>
               <li className="flex items-start">
                <span className="text-2xl mr-2">✨</span>
                <div>
                  <h4 className="font-semibold">Tendências em decoração</h4>
                  <p className="text-neutral-600 text-sm">Atualize-se com as decorações em alta e surpreenda suas clientes.</p>
                </div>
              </li>
            </ul>
          </CourseCard>

        </div>
      </div>
    </section>
  );
};
import React, { useState } from 'react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: 'Serviços' },
    { href: '#courses', label: 'Cursos' },
    { href: '#gallery', label: 'Galeria' },
    { href: '#about', label: 'Sobre' },
  ];

  const whatsappLinkAgendamento = "https://wa.me/5511973954333?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.";

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-neutral-800">
          AK<span className="text-pink-400">.</span>
        </a>
        
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-neutral-600 hover:text-pink-400 transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <a 
          href={whatsappLinkAgendamento} 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden md:inline-block bg-pink-400 text-white font-semibold px-5 py-2 rounded-full hover:bg-pink-500 transition-transform transform hover:scale-105"
        >
          Agendar Horário
        </a>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden z-50">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`absolute top-0 left-0 w-full bg-white transition-transform transform ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'} md:hidden`}>
          <div className="flex flex-col items-center space-y-6 py-8 mt-16">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-lg text-neutral-600 hover:text-pink-400 transition-colors">
                {link.label}
              </a>
            ))}
             <a 
              href={whatsappLinkAgendamento} 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)} 
              className="bg-pink-400 text-white font-semibold px-6 py-3 rounded-full hover:bg-pink-500 transition-transform transform hover:scale-105"
            >
              Agendar Horário
            </a>
          </div>
      </div>
    </header>
  );
};
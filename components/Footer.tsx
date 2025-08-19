import React from 'react';
import { WhatsAppIcon, InstagramIcon, LocationIcon } from './icons';

export const Footer: React.FC = () => {
  const instagramUrl = "https://www.instagram.com/anakunikatanails";
  const address = "R DR LUIZ ALBERTO VIER 18, SL 705 VL SANTISTA Atibaia, Sao Paulo, Brazil";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <footer className="bg-neutral-100 text-neutral-600">
      <div className="container mx-auto px-6 py-12 text-center">
        <div className="mb-6">
          <a href="#" className="text-2xl font-bold text-neutral-800">
            AK<span className="text-pink-400">.</span>
          </a>
        </div>
        <div className="flex justify-center space-x-6 mb-8">
            <a href="https://wa.me/5511973954333?text=Ol%C3%A1!%20Vim%20pelo%20site." target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors"><WhatsAppIcon /></a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors"><InstagramIcon /></a>
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors"><LocationIcon /></a>
        </div>
        <p>&copy; {new Date().getFullYear()} Ana Kunikata Nail Designer. Todos os direitos reservados.</p>
        <p className="text-sm mt-2">Desenvolvido com IA</p>
      </div>
    </footer>
  );
};
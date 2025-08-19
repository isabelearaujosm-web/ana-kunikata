
import React from 'react';
import type { BrandIdentity } from '../types';
import { ColorPalette } from './ColorPalette';

interface BrandDisplayProps {
  identity: BrandIdentity;
}

const SectionCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 shadow-lg">
    <h3 className="text-xl font-semibold mb-4 text-indigo-400">{title}</h3>
    {children}
  </div>
);


export const BrandDisplay: React.FC<BrandDisplayProps> = ({ identity }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <SectionCard title="Declaração de Missão">
        <p className="text-slate-300 leading-relaxed">{identity.missionStatement}</p>
      </SectionCard>
      
      <SectionCard title="Paleta de Cores">
        <ColorPalette colors={identity.colorPalette} />
      </SectionCard>

      <SectionCard title="Conceito do Logotipo">
        <p className="text-slate-300 leading-relaxed">{identity.logoConcept}</p>
      </SectionCard>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.7s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

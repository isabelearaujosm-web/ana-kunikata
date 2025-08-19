
import React, { useState } from 'react';

interface BrandInputFormProps {
  onGenerate: (companyName: string, companyDescription: string) => void;
  isLoading: boolean;
}

export const BrandInputForm: React.FC<BrandInputFormProps> = ({ onGenerate, isLoading }) => {
  const [companyName, setCompanyName] = useState('');
  const [companyDescription, setCompanyDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (companyName.trim() && companyDescription.trim()) {
      onGenerate(companyName, companyDescription);
    }
  };

  return (
    <div className="bg-slate-800 p-6 md:p-8 rounded-xl shadow-2xl border border-slate-700">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-slate-300 mb-2">
            Nome da Empresa
          </label>
          <input
            id="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Ex: Café Estelar"
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
            required
          />
        </div>
        <div>
          <label htmlFor="companyDescription" className="block text-sm font-medium text-slate-300 mb-2">
            Descreva sua empresa (o que ela faz, seus valores, seu público)
          </label>
          <textarea
            id="companyDescription"
            value={companyDescription}
            onChange={(e) => setCompanyDescription(e.target.value)}
            placeholder="Ex: Uma cafeteria aconchegante que serve cafés especiais de origem única para criativos e sonhadores."
            rows={4}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 resize-none"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !companyName.trim() || !companyDescription.trim()}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
        >
          {isLoading ? 'Gerando...' : 'Gerar Identidade'}
        </button>
      </form>
    </div>
  );
};

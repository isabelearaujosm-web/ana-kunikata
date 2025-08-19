
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-8">
       <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
       <p className="text-slate-400">A IA está criando... Por favor, aguarde.</p>
    </div>
  );
};

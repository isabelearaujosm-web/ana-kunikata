
import React, { useState } from 'react';
import type { Color } from '../types';

interface ColorPaletteProps {
  colors: Color[];
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({ colors }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {colors.map((color, index) => (
        <div key={index} className="text-center group">
          <div
            className="h-24 w-full rounded-md shadow-md mb-2 border-2 border-transparent group-hover:border-slate-400 transition-all duration-200 cursor-pointer"
            style={{ backgroundColor: color.hex }}
            onClick={() => copyToClipboard(color.hex)}
          />
          <p className="font-medium text-sm text-slate-300">{color.name}</p>
          <p className="text-xs text-slate-400 uppercase tracking-wider cursor-pointer" onClick={() => copyToClipboard(color.hex)}>
            {copiedHex === color.hex ? 'Copiado!' : color.hex}
          </p>
        </div>
      ))}
    </div>
  );
};

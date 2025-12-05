import React, { useState } from 'react';
import { ColorSwatch } from '../types';
import { Copy, Check } from 'lucide-react';

interface ColorCardProps {
  color: ColorSwatch;
  size?: 'large' | 'small';
}

export const ColorCard: React.FC<ColorCardProps> = ({ color, size = 'small' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(color.hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-200 flex flex-col ${size === 'large' ? 'col-span-2 md:col-span-1 min-h-[260px]' : 'min-h-[160px]'}`}>
      <div 
        className="flex-grow w-full relative transition-colors duration-300 min-h-[100px]"
        style={{ backgroundColor: color.hex }}
      >
        <button 
          onClick={handleCopy}
          className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/40 focus:opacity-100"
          title="Copy HEX"
        >
            {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4 text-white" />}
        </button>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-slate-900 text-lg">{color.name}</h3>
            <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">{color.hex}</span>
        </div>
        
        {size === 'large' && (
            <div className="space-y-1.5 mt-4 border-t border-slate-100 pt-3">
                {color.rgb && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">RGB</span> 
                    <span className="text-slate-700 font-medium">{color.rgb}</span>
                  </div>
                )}
                {color.cmyk && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">CMYK</span> 
                    <span className="text-slate-700 font-medium">{color.cmyk}</span>
                  </div>
                )}
                {color.pantone && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">PMS</span> 
                    <span className="text-slate-700 font-medium">{color.pantone}</span>
                  </div>
                )}
            </div>
        )}
         <p className="text-xs text-slate-400 mt-2">{color.usage}</p>
      </div>
    </div>
  );
};
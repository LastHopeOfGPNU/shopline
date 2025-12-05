import React from 'react';
import { getLogoRules } from '../constants';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Language } from '../types';

interface LogoSectionProps {
  language?: Language;
}

export const LogoSection: React.FC<LogoSectionProps> = ({ language = 'en' }) => {
  const LOGO_RULES = getLogoRules(language);

  return (
    <div className="space-y-12 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="p-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center h-80 shadow-sm relative overflow-hidden group">
             {/* Grid overlay pattern to simulate transparency/grid */}
            <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
            
            {/* Main Logo Mock */}
            <div className="relative z-10 text-center">
                <div className="text-5xl font-extrabold tracking-tighter text-[#FA5332] mb-2">SHOPLINE</div>
                <div className="h-1 w-full bg-slate-900"></div>
            </div>
        </div>
        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900">The Master Brand</h3>
            <p className="text-slate-600 leading-relaxed">
                Our logo is the most visible element of our brand identity. It acts as a stamp of quality and trust.
                The SHOPLINE logo consists of the logotype and a clear space zone that ensures legibility.
            </p>
            <div className="flex gap-4">
                <button className="px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors">
                    Download Logo Pack
                </button>
                <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
                    View Guidelines
                </button>
            </div>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-200">
        <h3 className="text-xl font-bold text-slate-900 mb-6">Usage Guidelines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {LOGO_RULES.map((rule, index) => (
            <div key={index} className="group relative">
                <div className={`relative overflow-hidden rounded-xl border-2 ${rule.isDo ? 'border-green-100' : 'border-red-100'} bg-white aspect-video flex items-center justify-center mb-4`}>
                    <img src={rule.imageUrl} alt={rule.title} className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500" />
                    
                    <div className="absolute top-4 left-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
                            rule.isDo 
                            ? 'bg-green-500 text-white' 
                            : 'bg-red-500 text-white'
                        }`}>
                            {rule.isDo ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                            {rule.isDo ? 'Do' : "Don't"}
                        </span>
                    </div>
                </div>
                <h4 className="font-bold text-slate-900 mb-1">{rule.title}</h4>
                <p className="text-sm text-slate-500">{rule.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
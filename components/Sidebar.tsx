import React from 'react';
import { SectionId, Language } from '../types';
import { getNavGroups } from '../constants';
import { X } from 'lucide-react';

interface SidebarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavigate, isOpen, onClose, language }) => {
  const navGroups = getNavGroups(language);
  
  // Localize internal labels
  const internalUseText = language === 'en' ? 'Internal Use Only' : '仅限内部使用';
  const updatedText = language === 'en' ? 'v2.4 Updated' : 'v2.4 已更新';

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/50 z-30 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-72 bg-white border-r border-slate-200 z-40 transform transition-transform duration-300 lg:translate-x-0 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="lg:hidden absolute top-4 right-4 z-50">
            <button onClick={onClose} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
                <X className="w-5 h-5" />
            </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-8 mt-2">
          {navGroups.map((group, index) => (
            <div key={index}>
              <h3 className="px-3 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                {group.title}
              </h3>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      activeSection === item.id
                        ? 'bg-[#FA5332]/5 text-[#FA5332]'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    {activeSection === item.id && (
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FA5332]" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
        
        <div className="p-4 border-t border-slate-100 shrink-0">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-xs text-slate-500 mb-2">{internalUseText}</p>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    {updatedText}
                </div>
            </div>
        </div>
      </aside>
    </>
  );
};
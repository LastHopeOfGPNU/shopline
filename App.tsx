import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { SectionId, Language } from './types';
import { 
    getPrimaryColors, 
    getSecondaryColors,
    getNeutralColors, 
    getLogoRules,
    getPageContent,
    BRAND_NAME
} from './constants';
import { ColorCard } from './components/ColorCard';
import { Menu, Download, Check, X, ExternalLink, Globe } from 'lucide-react';

// Reusable Section Header Component
const SectionHeader: React.FC<{ title: string; subtitle?: string; children?: React.ReactNode }> = ({ title, subtitle, children }) => (
    <div className="mb-12 border-b border-slate-200 pb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-6">{title}</h1>
        {subtitle && <p className="text-xl text-slate-500 max-w-3xl leading-relaxed">{subtitle}</p>}
        {children}
    </div>
);

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.LOGO);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');

  const content = getPageContent(language);
  const primaryColors = getPrimaryColors(language);
  const secondaryColors = getSecondaryColors(language);
  const neutralColors = getNeutralColors(language);
  const logoRules = getLogoRules(language);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en');
  };

  const renderContent = () => {
    switch (activeSection) {
      // --- BASICS ---
      case SectionId.LOGO:
        return (
          <div className="space-y-16 animate-fade-in">
            <SectionHeader title={content.logo.title}>
                <div className="space-y-6 text-lg text-slate-600 leading-relaxed max-w-4xl">
                    {content.logo.intro.map((para, idx) => (
                        <p key={idx}>{para}</p>
                    ))}
                </div>
            </SectionHeader>
            
            {/* Logo Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 1. Primary White Bg */}
                <div className="space-y-3">
                    <div className="group bg-white border border-slate-200 rounded-2xl aspect-[4/3] flex items-center justify-center shadow-sm hover:shadow-md transition-shadow overflow-hidden p-2">
                        <img 
                            src="https://i.postimg.cc/MMGthkx7/1-1-LOGO-bai-di.png" 
                            alt="Primary Logo" 
                            className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                    <p className="text-sm font-medium text-slate-500">{content.logo.primary}</p>
                </div>

                {/* 2. Primary Dark Bg */}
                <div className="space-y-3">
                    <div className="group bg-[#00142D] border border-slate-800 rounded-2xl aspect-[4/3] flex items-center justify-center shadow-sm hover:shadow-md transition-shadow overflow-hidden p-2">
                        <img 
                            src="https://i.postimg.cc/KkYQdXF5/1-2-LOGO-shen-lan-di.png" 
                            alt="Primary Logo Reversed" 
                            className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                    <p className="text-sm font-medium text-slate-500">{content.logo.primaryReverse}</p>
                </div>

                {/* 3. Construction */}
                <div className="space-y-3">
                    <div className="group bg-slate-50 border border-slate-200 rounded-2xl aspect-[4/3] flex items-center justify-center shadow-sm hover:shadow-md transition-shadow overflow-hidden p-2">
                        <img 
                            src="https://i.postimg.cc/bDvLKX8g/Frame-14.png" 
                            alt="Logo Construction" 
                            className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                    <p className="text-sm font-medium text-slate-500">{content.logo.construction}</p>
                </div>

                {/* 4. Isolation Area */}
                <div className="space-y-3">
                    <div className="group bg-slate-50 border border-slate-200 rounded-2xl aspect-[4/3] flex items-center justify-center shadow-sm hover:shadow-md transition-shadow overflow-hidden p-2">
                        <img 
                            src="https://i.postimg.cc/tZgDL0yd/Frame-21.png" 
                            alt="Isolation Area" 
                            className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                    <p className="text-sm font-medium text-slate-500">{content.logo.isolation}</p>
                </div>
            </div>

            {/* Do's and Don'ts */}
            <div className="pt-12 border-t border-slate-200">
                <h3 className="text-2xl font-bold text-slate-900 mb-8">{content.logo.usageTitle}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {logoRules.map((rule, idx) => (
                        <div key={idx} className="group">
                            <div className={`relative aspect-video rounded-xl overflow-hidden mb-4 border-2 ${rule.isDo ? 'border-green-100' : 'border-red-100'} bg-slate-50`}>
                                <img src={rule.imageUrl} alt={rule.title} className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:opacity-100 transition-opacity" />
                                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm ${rule.isDo ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
                                    {rule.isDo ? <Check className="w-3 h-3"/> : <X className="w-3 h-3"/>}
                                    {rule.isDo ? 'Do' : "Don't"}
                                </div>
                            </div>
                            <h4 className="font-bold text-slate-900 text-lg mb-1">{rule.title}</h4>
                            <p className="text-slate-500 leading-relaxed">{rule.description}</p>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        );

      case SectionId.COLOR:
        return (
          <div className="space-y-20 animate-fade-in">
            <SectionHeader 
                title={content.color.title} 
                subtitle={content.color.subtitle}
            />

            {/* Primary Colour */}
            <section>
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{content.color.primaryPalette}</h3>
                    <p className="text-slate-600 max-w-4xl text-lg leading-relaxed">{content.color.primaryDesc}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {primaryColors.map(color => <ColorCard key={color.hex} color={color} size="large" />)}
                </div>
            </section>

            {/* Secondary Colour */}
            <section>
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{content.color.secondaryTitle}</h3>
                    <p className="text-slate-600 max-w-4xl text-lg leading-relaxed">{content.color.secondaryDesc}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {secondaryColors.map(color => <ColorCard key={color.hex} color={color} size="large" />)}
                </div>
            </section>

             {/* Neutral Colour */}
            <section>
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{content.color.neutralTitle}</h3>
                    <p className="text-slate-600 max-w-4xl text-lg leading-relaxed">{content.color.neutralDesc}</p>
                </div>
                {/* High-end Grid Layout for Neutral Colors */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {neutralColors.map((color, idx) => (
                        <div key={`${color.hex}-${idx}`} className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-md transition-all duration-300">
                             <div 
                                className="h-32 w-full transition-transform duration-500 group-hover:scale-105" 
                                style={{ backgroundColor: color.hex }}
                            />
                            <div className="p-4">
                                <h4 className="font-bold text-slate-900 text-sm mb-1">{color.name}</h4>
                                <p className="text-xs text-slate-400 font-mono mb-3">{color.hex}</p>
                                
                                <div className="space-y-1 pt-3 border-t border-slate-50">
                                    <div className="flex justify-between text-[10px] text-slate-500">
                                        <span>RGB</span>
                                        <span className="font-medium">{color.rgb}</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] text-slate-500">
                                        <span>CMYK</span>
                                        <span className="font-medium">{color.cmyk}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
          </div>
        );

      case SectionId.TYPOGRAPHY:
        return (
          <div className="space-y-16 animate-fade-in">
            <SectionHeader 
                title={content.typography.title} 
                subtitle={content.typography.subtitle}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-8 md:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-5 text-9xl font-bold select-none pointer-events-none">Aa</div>
                    <div className="relative z-10">
                        <div className="flex items-baseline gap-4 mb-8 border-b border-slate-100 pb-8">
                            <h3 className="text-4xl font-bold text-slate-900">Inter</h3>
                            <span className="text-slate-400">by Rasmus Andersson</span>
                        </div>
                        
                        <div className="space-y-10">
                            <div>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">{content.typography.display}</span>
                                <p className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
                                    Global commerce<br/>made simple.
                                </p>
                            </div>
                            <div>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">{content.typography.headline}</span>
                                <p className="text-2xl md:text-3xl font-semibold text-slate-900">
                                    The omnichannel solution for modern brands.
                                </p>
                            </div>
                            <div>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">{content.typography.body}</span>
                                <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
                                    {content.typography.bodySample}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="bg-slate-900 text-white p-8 rounded-2xl">
                        <div className="text-6xl font-bold mb-2">Aa</div>
                        <div className="text-xl font-medium opacity-80">Regular</div>
                        <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                            {content.typography.regularUse}
                        </p>
                    </div>
                    <div className="bg-[#FA5332] text-white p-8 rounded-2xl">
                        <div className="text-6xl font-bold mb-2">Aa</div>
                        <div className="text-xl font-medium opacity-90">Bold</div>
                        <p className="mt-4 text-sm text-white/80 leading-relaxed">
                            {content.typography.boldUse}
                        </p>
                    </div>
                </div>
            </div>
          </div>
        );

      // --- SUB-BRAND ---
      case SectionId.SUB_BRAND_LOGO:
        return (
          <div className="space-y-16 animate-fade-in">
             <SectionHeader 
                title={content.subBrand.logoTitle} 
                subtitle={content.subBrand.logoSubtitle}
            />

            <div className="bg-white border border-slate-200 rounded-2xl p-12 space-y-12">
                {/* Construction Diagram */}
                <div className="border-b border-slate-100 pb-12">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-6">{content.subBrand.construction}</span>
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
                        <div className="text-4xl font-extrabold tracking-tighter text-[#FA5332]">SHOPLINE</div>
                        <div className="hidden md:block w-px h-12 bg-slate-200"></div>
                        <div className="text-xs text-slate-400 font-mono bg-slate-50 px-2 py-1 rounded">{content.subBrand.space}</div>
                        <div className="hidden md:block w-px h-12 bg-slate-200"></div>
                        <div className="text-4xl font-normal text-slate-700">Payments</div>
                    </div>
                </div>

                {/* Examples */}
                <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-6">{content.subBrand.approved}</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                         <div className="flex items-baseline gap-2">
                             <span className="text-2xl font-extrabold tracking-tighter text-[#FA5332]">SHOPLINE</span>
                             <span className="text-2xl font-normal text-slate-700">Logistics</span>
                         </div>
                         <div className="flex items-baseline gap-2">
                             <span className="text-2xl font-extrabold tracking-tighter text-[#FA5332]">SHOPLINE</span>
                             <span className="text-2xl font-normal text-slate-700">POS</span>
                         </div>
                         <div className="flex items-baseline gap-2">
                             <span className="text-2xl font-extrabold tracking-tighter text-[#FA5332]">SHOPLINE</span>
                             <span className="text-2xl font-normal text-slate-700">Live</span>
                         </div>
                         <div className="flex items-baseline gap-2">
                             <span className="text-2xl font-extrabold tracking-tighter text-[#FA5332]">SHOPLINE</span>
                             <span className="text-2xl font-normal text-slate-700">Enterprise</span>
                         </div>
                    </div>
                </div>
            </div>
          </div>
        );

      case SectionId.SUB_BRAND_SYMBOL:
        return (
          <div className="space-y-16 animate-fade-in">
             <SectionHeader 
                title={content.subBrand.symbolTitle} 
                subtitle={content.subBrand.symbolSubtitle}
            />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="aspect-square bg-[#FA5332] rounded-3xl flex items-center justify-center text-white text-5xl font-bold shadow-lg shadow-orange-500/20">S</div>
                <div className="aspect-square bg-[#0F172A] rounded-3xl flex items-center justify-center text-white text-5xl font-bold shadow-lg shadow-slate-900/20">S</div>
                <div className="aspect-square bg-white border border-slate-200 rounded-3xl flex items-center justify-center text-[#FA5332] text-5xl font-bold">S</div>
                <div className="aspect-square bg-gradient-to-br from-[#FA5332] to-[#D93616] rounded-3xl flex items-center justify-center text-white text-5xl font-bold">S</div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">{content.subBrand.darkBgTitle}</h3>
                <div className="bg-[#0F172A] p-8 rounded-xl flex gap-8 items-center">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[#0F172A] font-bold">S</div>
                    <div className="w-12 h-12 bg-[#FA5332] rounded-lg flex items-center justify-center text-white font-bold">S</div>
                    <div className="w-px h-12 bg-white/10"></div>
                    <p className="text-slate-400 text-sm">{content.subBrand.darkBgDesc}</p>
                </div>
            </div>
          </div>
        );

      // --- VISUAL LANGUAGE ---
      case SectionId.GRAPHIC_DEVICE:
        return (
          <div className="space-y-16 animate-fade-in">
             <SectionHeader 
                title={content.visual.graphicTitle} 
                subtitle={content.visual.graphicSubtitle}
            />

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="h-64 bg-slate-900 relative overflow-hidden">
                     {/* Abstract Connector Graphic */}
                     <svg className="absolute inset-0 w-full h-full text-[#FA5332]" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <path d="M0,100 C30,100 30,50 60,50 C90,50 90,0 120,0" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
                        <path d="M0,80 C40,80 40,20 80,20 C110,20 110,0 120,0" fill="none" stroke="currentColor" strokeWidth="4" />
                     </svg>
                </div>
                <div className="p-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{content.visual.flowLine}</h3>
                    <p className="text-slate-600">
                        {content.visual.flowLineDesc}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="bg-white p-8 rounded-2xl border border-slate-200">
                     <div className="h-40 bg-slate-50 rounded-xl mb-6 flex items-center justify-center overflow-hidden relative">
                        <div className="absolute w-full h-px bg-slate-200"></div>
                        <div className="w-4 h-4 rounded-full bg-[#FA5332] relative z-10"></div>
                        <div className="absolute w-24 h-24 border-2 border-[#FA5332] rounded-full opacity-20"></div>
                     </div>
                     <h4 className="font-bold text-slate-900 mb-2">{content.visual.focusPoint}</h4>
                     <p className="text-sm text-slate-500">{content.visual.focusPointDesc}</p>
                 </div>
                 <div className="bg-white p-8 rounded-2xl border border-slate-200">
                     <div className="h-40 bg-slate-50 rounded-xl mb-6 flex items-center justify-center p-8">
                        <div className="w-full h-full bg-white rounded shadow-sm border border-slate-100 relative">
                            <div className="absolute -right-2 -top-2 w-8 h-8 bg-[#FA5332] rounded-full"></div>
                        </div>
                     </div>
                     <h4 className="font-bold text-slate-900 mb-2">{content.visual.elevation}</h4>
                     <p className="text-sm text-slate-500">{content.visual.elevationDesc}</p>
                 </div>
            </div>
          </div>
        );

      case SectionId.PHOTOGRAPHY:
        return (
          <div className="space-y-16 animate-fade-in">
             <SectionHeader 
                title={content.visual.photoTitle} 
                subtitle={content.visual.photoSubtitle}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative group overflow-hidden rounded-2xl aspect-[4/3]">
                    <img src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=800" alt="Merchant" className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                        <h4 className="text-white font-bold text-lg">{content.visual.merchantFocus}</h4>
                        <p className="text-white/80 text-sm">{content.visual.merchantDesc}</p>
                    </div>
                </div>
                <div className="relative group overflow-hidden rounded-2xl aspect-[4/3]">
                     <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800" alt="Product" className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                        <h4 className="text-white font-bold text-lg">{content.visual.productQuality}</h4>
                        <p className="text-white/80 text-sm">{content.visual.productDesc}</p>
                    </div>
                </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-6">{content.visual.artDirection}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <span className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold mb-3">1</span>
                        <h4 className="font-semibold text-slate-900 mb-2">{content.visual.artDir1}</h4>
                        <p className="text-sm text-slate-500">{content.visual.artDir1Desc}</p>
                    </div>
                    <div>
                        <span className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold mb-3">2</span>
                        <h4 className="font-semibold text-slate-900 mb-2">{content.visual.artDir2}</h4>
                        <p className="text-sm text-slate-500">{content.visual.artDir2Desc}</p>
                    </div>
                    <div>
                        <span className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold mb-3">3</span>
                        <h4 className="font-semibold text-slate-900 mb-2">{content.visual.artDir3}</h4>
                        <p className="text-sm text-slate-500">{content.visual.artDir3Desc}</p>
                    </div>
                </div>
            </div>
          </div>
        );

      case SectionId.ILLUSTRATION:
        return (
          <div className="space-y-16 animate-fade-in">
             <SectionHeader 
                title={content.visual.illTitle} 
                subtitle={content.visual.illSubtitle}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="bg-white p-12 rounded-2xl border border-slate-200 flex items-center justify-center">
                    {/* CSS Illustration Placeholder */}
                    <div className="relative w-48 h-48">
                        <div className="absolute inset-0 bg-blue-50 rounded-full scale-90"></div>
                        <div className="absolute bottom-0 right-0 w-24 h-24 bg-[#FA5332] rounded-full opacity-20"></div>
                        <div className="absolute inset-4 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center justify-center">
                            <div className="space-y-2 w-20">
                                <div className="h-2 bg-slate-100 rounded w-full"></div>
                                <div className="h-2 bg-slate-100 rounded w-2/3"></div>
                                <div className="h-2 bg-[#FA5332] rounded w-1/2 mt-4"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="space-y-6">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{content.visual.flatGeo}</h3>
                        <p className="text-slate-600">{content.visual.flatGeoDesc}</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{content.visual.limitedPal}</h3>
                        <p className="text-slate-600">{content.visual.limitedPalDesc}</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{content.visual.metaphor}</h3>
                        <p className="text-slate-600">{content.visual.metaphorDesc}</p>
                    </div>
                </div>
            </div>
          </div>
        );

      default:
        return <div>Section under construction</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#FA5332] selection:text-white">
      {/* Global Top Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
              <button 
                  onClick={() => setIsSidebarOpen(true)} 
                  className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                  <Menu className="w-6 h-6" />
              </button>
              
              {/* Logo Area */}
              <div className="flex items-center">
                  <img 
                    src="https://i.postimg.cc/PNWNBC30/SHOPLINE-LOGO.png" 
                    alt="SHOPLINE" 
                    className="h-8 w-auto object-contain"
                  />
              </div>
          </div>

          <div className="flex items-center gap-4">
               {/* Language Switcher */}
               <button 
                  onClick={toggleLanguage}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors border border-transparent hover:border-slate-200"
               >
                   <Globe className="w-4 h-4" />
                   <span>{language === 'en' ? 'English' : '中文'}</span>
               </button>
          </div>
      </header>

      <Sidebar 
        activeSection={activeSection} 
        onNavigate={setActiveSection}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        language={language}
      />

      {/* Main Content Area */}
      <main className="lg:pl-72 pt-16 transition-all duration-300">
        
        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-6 py-12 md:px-16 md:py-20">
            {/* Breadcrumbs / Top Actions */}
            <div className="flex justify-between items-center mb-16">
                 <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span>{content.common.guidelines}</span>
                    <span>/</span>
                    <span className="capitalize text-slate-900 font-medium">
                        {activeSection === SectionId.LOGO ? content.logo.title : 
                         activeSection === SectionId.COLOR ? content.color.title :
                         activeSection === SectionId.TYPOGRAPHY ? content.typography.title :
                         activeSection.replace(/_/g, ' ')}
                    </span>
                 </div>
                 <button className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                    <Download className="w-4 h-4" /> {content.common.download}
                </button>
            </div>

            {renderContent()}

            <footer className="mt-32 pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm gap-4">
                <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-500">{BRAND_NAME}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span>Brand Manual v2.4</span>
                </div>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-[#FA5332] transition-colors flex items-center gap-1">{content.common.brandSupport} <ExternalLink className="w-3 h-3"/></a>
                </div>
            </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
import React from 'react';
import Header from './components/Header';
import CookingCalculator from './components/CookingCalculator';
import BoxesGuide from './components/BoxesGuide';
import TipsSheet from './components/TipsSheet';
import MarkdownExporter from './components/MarkdownExporter';
import { ChefHat, HelpCircle, GraduationCap, Flame, ShieldAlert } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-bento-dark text-[#e2e8f0] font-sans pb-16 selection:bg-bento-gold selection:text-black">
      
      {/* Premium Header Banner */}
      <Header />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-10">
        
        {/* Rapid Intro & Alert box in Bento style */}
        <div className="bg-bento-card border border-white/5 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
          <div className="flex gap-4 items-start md:items-center">
            <div className="h-10 w-10 shrink-0 rounded bg-bento-gold/15 border border-bento-gold/25 flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-bento-gold" />
            </div>
            <div>
              <span className="text-[9px] font-black text-bento-gold font-mono tracking-widest uppercase block">CONCEPTO METAGAME</span>
              <p className="text-xs text-gray-400 mt-0.5 font-medium leading-relaxed">
                A culinária imperial do BDO SA é uma das melhores fontes de <b>Prata passiva diária</b>. Este guia interativo reúne as receitas mais lucrativas e práticas com cálculo automático de insumos.
              </p>
            </div>
          </div>
          
          <div className="flex gap-2 shrink-0 self-start md:self-center">
            <a 
              href="#calculator-section" 
              className="px-4 py-2 text-xs font-black uppercase tracking-wider rounded bg-bento-gold text-black hover:scale-[1.02] active:scale-[0.98] transition"
            >
              Simular Lucro
            </a>
            <a 
              href="#guide-section" 
              className="px-4 py-2 text-xs font-black uppercase tracking-wider rounded border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 active:scale-[0.98] transition"
            >
              Fórmulas
            </a>
          </div>
        </div>

        {/* SECTION 1: Dynamic Imperial Cooking Calculator */}
        <CookingCalculator />

        {/* SECTION 2: Complete Recipes & Node Guide (Tabbed Interface) */}
        <BoxesGuide />

        {/* SECTION 3: BDO Substitutions & Buff guides */}
        <TipsSheet />

        {/* SECTION 4: Markdown Export utility for SEO/External Postings */}
        <MarkdownExporter />

        {/* Humble, Professional Footer */}
        <footer className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <ChefHat className="h-4 w-4 text-bento-gold" />
            <span className="font-medium">© 2026 Manual da Cozinha do Black Desert. Criado de forma elegante para a comunidade brasileira e sul-americana.</span>
          </div>
          <div className="flex gap-4 font-mono text-[10px] font-bold uppercase tracking-wider">
            <span>v1.5.0 stable</span>
            <span>South America PC / Console ok</span>
          </div>
        </footer>

      </main>
    </div>
  );
}

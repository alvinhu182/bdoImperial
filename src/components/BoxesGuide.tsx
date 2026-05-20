import React, { useState } from 'react';
import { IMPERIAL_RECIPES } from '../data/recipes';
import { BookOpen, MapPin, Tag, Flame, Layers } from 'lucide-react';

export default function BoxesGuide() {
  const [activeTab, setActiveTab] = useState<'Aprendiz' | 'Proficiente' | 'Profissional' | 'Artesão' | 'Mestre' | 'Guru'>('Aprendiz');

  // Filter recipes based on tab level
  const filteredRecipes = IMPERIAL_RECIPES.filter(r => r.boxLevel === activeTab);

  const levels = [
    { value: 'Aprendiz', label: 'Aprendiz', bg: 'border-slate-400 bg-slate-900/20 text-slate-300' },
    { value: 'Proficiente', label: 'Proficiente', bg: 'border-emerald-500/35 bg-emerald-500/5 text-emerald-300' },
    { value: 'Profissional', label: 'Profissional', bg: 'border-blue-500/35 bg-blue-500/5 text-blue-300' },
    { value: 'Artesão', label: 'Artesão', bg: 'border-purple-500/35 bg-purple-500/5 text-purple-300' },
    { value: 'Mestre', label: 'Mestre', bg: 'border-orange-500/35 bg-orange-500/5 text-orange-300' },
    { value: 'Guru', label: 'Guru', bg: 'border-amber-500/35 bg-amber-500/5 text-amber-300' }
  ];

  return (
    <div id="guide-section" className="bg-bento-card border border-white/5 rounded-2xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.4)] space-y-3">
      {/* Decorative colored visual header */}
      <div className="bg-gradient-to-r from-bento-gold/10 via-bento-card to-bento-card p-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <BookOpen className="h-6 w-6 text-bento-gold" />
          <div>
            <h2 className="text-md sm:text-lg font-extrabold tracking-tight italic uppercase text-white">Guia de Receitas por Patamar</h2>
            <p className="text-xs text-gray-400 mt-0.5 font-medium">Consulte receitas oficiais do BDO SA, subingredientes de preparo e o guia avançado de obtenção.</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 pt-4">
        <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-3 justify-center sm:justify-start">
          {levels.map((level) => {
            const isActive = activeTab === level.value;
            return (
              <button
                id={`tab-${level.value.toLowerCase()}`}
                key={level.value}
                onClick={() => setActiveTab(level.value as any)}
                className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-bento-gold text-black shadow-[0_0_12px_rgba(212,175,55,0.3)] scale-[1.02]' 
                    : 'border border-white/5 text-[#a1a1aa] bg-white/[0.02] hover:text-white hover:border-white/20'
                }`}
              >
                {level.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content for filter results */}
      <div className="p-6 space-y-8">
        {filteredRecipes.map((recipe, idx) => (
          <div key={idx} className="bg-white/[0.02] p-5 sm:p-6 rounded-2xl border border-white/5 space-y-6 shadow-inner">
            
            {/* Box Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono font-black tracking-wider text-bento-gold uppercase bg-[#d4af37]/10 border border-[#d4af37]/25 px-2.5 py-0.5 rounded">
                    Patamar: {recipe.boxLevel}
                  </span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                    recipe.difficulty === 'Fácil' ? 'text-emerald-400 border-emerald-500/25 bg-emerald-500/5' :
                    recipe.difficulty === 'Médio' ? 'text-blue-400 border-blue-500/25 bg-blue-500/5' :
                    recipe.difficulty === 'Difícil' ? 'text-orange-400 border-orange-500/25 bg-orange-500/5' :
                    'text-red-400 border-red-500/25 bg-red-500/5'
                  }`}>
                    Dificuldade: {recipe.difficulty}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-indigo-400 border border-indigo-500/25 bg-indigo-500/5 px-2 py-0.5 rounded">
                    XP de Vida: {recipe.xpValue}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black italic text-white mt-1">
                  {recipe.name}
                </h3>
              </div>

              <div className="flex items-center gap-2.5 bg-black/40 border border-white/5 px-4 py-2 rounded-xl">
                <Tag className="h-4.5 w-4.5 text-bento-gold" />
                <div className="text-xs">
                  <span className="text-gray-500 block text-[9px] uppercase font-mono tracking-wider">Requisito de Empacotamento</span>
                  <span className="text-slate-200 font-bold">{recipe.requiredQtyPerBox}x {recipe.mainRecipe.dishName}</span>
                </div>
              </div>
            </div>

            {/* Veteran Review Segment */}
            <div className="bg-bento-gold/5 border-l-2 border-bento-gold p-4 rounded-r-lg">
              <span className="text-xs font-bold text-bento-gold tracking-wide uppercase flex items-center gap-1.5 font-mono">
                <Flame className="h-4 w-4 shrink-0" />
                Opinião de Veterano
              </span>
              <p className="text-xs text-gray-300 leading-relaxed mt-1.5 italic font-medium">
                "{recipe.veteranReview}"
              </p>
            </div>

            {/* Recipe Tables Layout grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Recipe Ingredients list */}
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 pb-2 border-b border-white/5">
                  <Layers className="h-4 w-4 text-bento-gold" />
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest font-mono">
                    Ingredientes ({recipe.mainRecipe.dishName})
                  </h4>
                </div>
                
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-white/5 text-gray-500 text-left font-mono text-[10px] uppercase tracking-wider">
                      <th className="pb-2 font-black">Ingrediente</th>
                      <th className="pb-2 font-black text-center">Quant.</th>
                      <th className="pb-2 font-black text-right">Substitutos / Tipo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recipe.mainRecipe.ingredients.map((ing, iIdx) => (
                      <tr key={iIdx} className="border-b border-white/5 last:border-none hover:bg-white/[0.02]">
                        <td className="py-2.5 font-bold text-slate-200">{ing.name}</td>
                        <td className="py-2.5 font-mono text-center text-bento-gold font-black">{ing.qty}x</td>
                        <td className="py-2.5 text-right text-slate-400 italic text-[11px] font-medium">
                          {ing.isNpcItem ? "NPC de Culinária" : (ing.substitutes || ing.type)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Subrecipes details column */}
              <div className="space-y-4 bg-black/40 p-4 rounded-xl border border-white/5">
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-wide font-mono pb-2 border-b border-white/5 flex items-center justify-between">
                  <span>Subreceitas Internas</span>
                  <span className="text-[9px] text-[#22c55e] font-mono uppercase bg-emerald-500/10 border border-emerald-500/20 px-1 py-0.5 rounded">Méd. Rendimento: 2.5x</span>
                </h4>
                
                {recipe.subRecipes ? (
                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {Object.entries(recipe.subRecipes).map(([subKey, subData], sIdx) => (
                      <div key={sIdx} className="space-y-1.5 bg-[#161a21]/80 p-3 rounded-lg border border-white/5">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-bento-gold text-xs">{subData.name}</span>
                          <span className="text-[9px] text-gray-500 font-mono tracking-wider">PREPARO INTERNO</span>
                        </div>
                        <ul className="text-[11px] text-slate-400 space-y-1 pl-1">
                          {subData.ingredients.map((subIng, siIdx) => (
                            <li key={siIdx} className="flex justify-between font-mono">
                              <span>• {subIng.name.split(" (")[0]}</span>
                              <span className="text-slate-200">x{subIng.qty}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-44 flex items-center justify-center text-center text-gray-500 p-4 border border-dashed border-white/10 rounded-xl">
                    <p className="text-[11px] leading-relaxed font-medium">
                      Esta receita é simples e direta! Não exige subprodutos de culinária fabricados previamente. Todos os componentes brutos podem ser misturados diretamente na Panela de Culinária.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Node Guide and Gathering locations */}
            <div className="bg-black/20 p-4 rounded-xl border border-white/5 space-y-3">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-bento-gold" />
                Guia detalhado de Obtenção e Nós de Produção (Velia / Calpheon / Valencia)
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {Object.entries(recipe.nodeGuide).map(([itemName, sourceDesc], srcIdx) => (
                  <div key={srcIdx} className="bg-[#161a21] p-3 rounded-lg border border-white/5 space-y-1 hover:border-white/10 transition">
                    <span className="text-bento-gold font-black text-[11px] font-mono block border-b border-white/5 pb-1">
                      {itemName.split(" (")[0]}
                    </span>
                    <p className="text-gray-400 text-[11px] leading-relaxed pt-1 font-medium">{sourceDesc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

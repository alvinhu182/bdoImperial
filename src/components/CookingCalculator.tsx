import React, { useState, useMemo } from 'react';
import { IMPERIAL_RECIPES } from '../data/recipes';
import { CookingBoxRecipe, Ingredient } from '../types';
import { 
  Calculator, 
  Coins, 
  Layers, 
  Shuffle, 
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

// Piecewise calculation of Mastery Bonus according to BDO rules
function calculateMasteryBonusPercent(mastery: number): number {
  if (mastery <= 0) return 0;
  if (mastery <= 400) {
    return mastery * 0.03; // 0% - 12%
  } else if (mastery <= 800) {
    return 12 + (mastery - 400) * 0.037; // 12% - 26.8%
  } else if (mastery <= 1200) {
    return 26.8 + (mastery - 800) * 0.065; // 26.8% - 52.8%
  } else if (mastery <= 1600) {
    return 52.8 + (mastery - 1200) * 0.105; // 52.8% - 94.8%
  } else {
    return Math.min(140, 94.8 + (mastery - 1600) * 0.113); // Up to 140% at 2000
  }
}

export default function CookingCalculator() {
  // Inputs
  const [cp, setCp] = useState<number>(350);
  const [mastery, setMastery] = useState<number>(850);
  const [selectedRecipeIndex, setSelectedRecipeIndex] = useState<number>(6); // Default: Balenos Guru Meal
  const [customBoxTarget, setCustomBoxTarget] = useState<string>("");
  const [useDailyLimit, setUseDailyLimit] = useState<boolean>(true);
  const [expandSubrecipeName, setExpandSubrecipeName] = useState<string | null>(null);
  
  // Dynamic switch between pure raw vs simple breakdown
  const [calculationMode, setCalculationMode] = useState<'bruto' | 'direto'>('bruto');

  const selectedRecipe = IMPERIAL_RECIPES[selectedRecipeIndex];

  // Derive target boxes
  const dailyBoxesLimit = Math.max(0, Math.floor(cp / 2));
  const targetBoxes = useDailyLimit 
    ? dailyBoxesLimit 
    : (parseInt(customBoxTarget) || 1);

  // Profit calculations
  const masteryBonusPercent = calculateMasteryBonusPercent(mastery);
  // Imperial boxes sell at 250% base price + Mastery %
  const sellMultiplier = 2.5 + (masteryBonusPercent / 100);
  const singleBoxPrice = Math.floor(selectedRecipe.basePrice * sellMultiplier);
  const totalRevenue = singleBoxPrice * targetBoxes;
  const standardRevenueNoMastery = Math.floor(selectedRecipe.basePrice * 2.5) * targetBoxes;
  const extraMasterySilver = totalRevenue - standardRevenueNoMastery;

  // Total main items needed
  const itemsNeededTotal = targetBoxes * selectedRecipe.requiredQtyPerBox;
  
  // Cooking yield estimate. Generaly, 1 cook = 2.5 average dishes.
  const estimatedCooksNeeded = Math.ceil(itemsNeededTotal / 2.5);

  // Helper to accumulate ingredients recursively or directly
  const computedMaterials = useMemo(() => {
    const rawMap: Record<string, { qty: number; type: string; isNpcItem?: boolean; substitutes?: string }> = {};
    const subrecipesToCook: Record<string, { title: string; cooksRequired: number; yield: number; ingredients: Ingredient[] }> = {};
    
    // Perform processing
    if (calculationMode === 'direto') {
      // Just list the direct recipe multiplied by estimated cooks
      selectedRecipe.mainRecipe.ingredients.forEach(ing => {
        const totalQty = ing.qty * estimatedCooksNeeded;
        rawMap[ing.name] = {
          qty: totalQty,
          type: ing.type,
          isNpcItem: ing.isNpcItem,
          substitutes: ing.substitutes
        };
      });
    } else {
      // Recursive "Raw Ingredients" explosion
      // We estimate cooks needed for the main dish
      const resolveRecipe = (recipeName: string, itemsNeeded: number) => {
        // Is this a subrecipe?
        const sub = selectedRecipe.subRecipes?.[recipeName];
        if (sub) {
          const avgYield = sub.yield || 2.5;
          const cooksRequired = Math.ceil(itemsNeeded / avgYield);
          
          if (!subrecipesToCook[recipeName]) {
            subrecipesToCook[recipeName] = {
              title: sub.name,
              cooksRequired: 0,
              yield: avgYield,
              ingredients: sub.ingredients
            };
          }
          subrecipesToCook[recipeName].cooksRequired += cooksRequired;

          // Process subrecipe ingredients
          sub.ingredients.forEach(ing => {
            const childItemsNeeded = ing.qty * cooksRequired;
            if (selectedRecipe.subRecipes?.[ing.name]) {
              // Recurse of recurse
              resolveRecipe(ing.name, childItemsNeeded);
            } else {
              // Add to raw map
              if (!rawMap[ing.name]) {
                rawMap[ing.name] = { qty: 0, type: ing.type, isNpcItem: ing.isNpcItem, substitutes: ing.substitutes };
              }
              rawMap[ing.name].qty += childItemsNeeded;
            }
          });
        } else {
          // It's a prime raw item in primary recipe directly
          const rootCooks = Math.ceil(itemsNeeded / 2.5);
          selectedRecipe.mainRecipe.ingredients.forEach(ing => {
            // Check if this ingredient is a subrecipe
            if (selectedRecipe.subRecipes?.[ing.name]) {
              resolveRecipe(ing.name, ing.qty * rootCooks);
            } else {
              if (!rawMap[ing.name]) {
                rawMap[ing.name] = { qty: 0, type: ing.type, isNpcItem: ing.isNpcItem, substitutes: ing.substitutes };
              }
              rawMap[ing.name].qty += (ing.qty * rootCooks);
            }
          });
        }
      };

      resolveRecipe(selectedRecipe.mainRecipe.dishName, itemsNeededTotal);
    }

    return {
      rawIngredients: Object.entries(rawMap).map(([name, data]) => ({ name, ...data })),
      subrecipesChain: Object.entries(subrecipesToCook).map(([name, data]) => ({ name, ...data }))
    };
  }, [selectedRecipe, itemsNeededTotal, estimatedCooksNeeded, calculationMode]);

  // Format big numbers gracefully with space or dots
  const formatSilver = (val: number) => {
    return val.toLocaleString('pt-BR') + 's';
  };

  const toggleSubrecipeExpand = (name: string) => {
    if (expandSubrecipeName === name) {
      setExpandSubrecipeName(null);
    } else {
      setExpandSubrecipeName(name);
    }
  };

  return (
    <div id="calculator-section" className="bg-bento-card border border-white/5 rounded-2xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
      <div className="bg-gradient-to-r from-bento-gold/10 to-bento-card p-5 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Calculator className="h-6 w-6 text-bento-gold shrink-0 animate-pulse" />
          <div>
            <h2 className="text-md sm:text-lg font-extrabold tracking-tight italic uppercase text-white">Calculadora Bento de Caixas</h2>
            <p className="text-xs text-gray-400 mt-0.5 font-medium">Insira sua Contribuição e Proficiência para simular lucros e faturamento em tempo real.</p>
          </div>
        </div>
        <span className="text-[10px] font-mono font-bold tracking-widest text-bento-gold bg-bento-gold/10 px-2.5 py-1 rounded-full border border-bento-gold/25 uppercase">
          Simulador Ativo
        </span>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Setup Inputs */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5 space-y-4">
            <h3 className="text-xs font-bold text-bento-gold tracking-widest uppercase flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-bento-gold"></span>
              Parâmetros Básicos da Conta
            </h3>

            {/* CP Input */}
            <div>
              <label htmlFor="cp-input" className="block text-xs text-slate-300 mb-1.5 font-medium flex justify-between">
                <span>Pontos de Contribuição (CP)</span>
                <span className="text-bento-gold font-mono font-bold">{cp} CP</span>
              </label>
              <div className="relative">
                <input 
                  id="cp-input"
                  type="range"
                  min="100"
                  max="500"
                  step="5"
                  value={cp}
                  onChange={(e) => setCp(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-bento-gold"
                />
                <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
                  <span>100 CP</span>
                  <span>Limiar Médio ({dailyBoxesLimit} Caixas)</span>
                  <span>500 CP</span>
                </div>
              </div>
            </div>

            {/* Cooking Mastery Input */}
            <div>
              <label htmlFor="mastery-input" className="block text-xs text-slate-300 mb-1.5 font-medium flex justify-between">
                <span>Proficiência em Culinária (Mastery)</span>
                <span className="text-bento-gold font-mono font-bold">{mastery}</span>
              </label>
              <div className="flex gap-2">
                <input 
                  id="mastery-input-slider"
                  type="range"
                  min="0"
                  max="2000"
                  step="50"
                  value={mastery}
                  onChange={(e) => setMastery(Number(e.target.value))}
                  className="flex-1 h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-bento-gold self-center"
                />
                <input
                  id="mastery-input"
                  type="number"
                  min="0"
                  max="2000"
                  value={mastery}
                  onChange={(e) => setMastery(Math.max(0, Math.min(2000, Number(e.target.value) || 0)))}
                  className="w-16 bg-black/60 text-bento-gold font-mono text-xs text-center border border-white/10 rounded py-1 focus:outline-none focus:border-bento-gold/50"
                />
              </div>
              <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
                <span>0 (Iniciante)</span>
                <span>Bônus: +{masteryBonusPercent.toFixed(1)}%</span>
                <span>2000 (Olimpo)</span>
              </div>
            </div>
          </div>

          {/* Box & Recipe Choice */}
          <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5 space-y-3">
            <h3 className="text-xs font-bold text-bento-gold tracking-widest uppercase flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-bento-gold"></span>
              Escolha do Prato Principal
            </h3>
            
            <div>
              <label htmlFor="recipe-select" className="text-xs text-gray-400 block mb-1">Selecionar Caixa/Receita</label>
              <select
                id="recipe-select"
                value={selectedRecipeIndex}
                onChange={(e) => {
                  setSelectedRecipeIndex(Number(e.target.value));
                  setExpandSubrecipeName(null);
                }}
                className="w-full bg-black/80 text-slate-200 border border-white/10 focus:border-bento-gold focus:ring-1 focus:ring-bento-gold py-2 px-3 rounded text-sm outline-none"
              >
                {IMPERIAL_RECIPES.map((r, idx) => (
                  <option key={idx} value={idx}>
                    [{r.boxLevel}] - {r.mainRecipe.dishName} ({r.requiredQtyPerBox} un./Caixa)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Preço Base (BDO)</span>
                <span className="text-slate-200 font-mono font-semibold">{formatSilver(selectedRecipe.basePrice)}</span>
              </div>
              <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                <span className="text-bento-gold block text-[9px] uppercase tracking-wider font-bold">Valor da Caixa Final</span>
                <span className="text-bento-gold font-mono font-bold leading-none">{formatSilver(singleBoxPrice)}</span>
              </div>
            </div>

            {/* Target Settings */}
            <div className="pt-2.5 border-t border-white/5 space-y-2">
              <span className="text-xs text-slate-300 block font-medium">Quantidade de Caixas Imperial</span>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="targetBoxesMode"
                    checked={useDailyLimit}
                    onChange={() => setUseDailyLimit(true)}
                    className="accent-bento-gold"
                  />
                  <span>Limite Diário ({dailyBoxesLimit})</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="targetBoxesMode"
                    checked={!useDailyLimit}
                    onChange={() => setUseDailyLimit(false)}
                    className="accent-bento-gold"
                  />
                  <span>Personalizado</span>
                </label>
              </div>

              {!useDailyLimit && (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    placeholder="Ex: 500"
                    value={customBoxTarget}
                    onChange={(e) => setCustomBoxTarget(e.target.value)}
                    className="flex-1 bg-black/60 text-slate-100 border border-white/10 focus:border-bento-gold focus:ring-1 focus:ring-bento-gold rounded px-3 py-1.5 text-xs outline-none font-mono"
                  />
                  <span className="text-xs text-gray-400">Caixas</span>
                </div>
              )}
            </div>
          </div>

          {/* Results Summary Box - Premium Gold Bento Style */}
          <div className="bg-bento-gold text-black p-5 rounded-2xl space-y-3 relative shadow-lg shadow-bento-gold/10">
            <h4 className="text-xs font-black uppercase tracking-widest font-mono flex items-center gap-1.5 border-b border-black/15 pb-2">
              <Coins className="h-4.5 w-4.5" />
              Retorno Financeiro Estimado
            </h4>
            
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span className="opacity-80">Entrega de Caixas planejada:</span>
                <span className="font-bold font-mono">{targetBoxes} un.</span>
              </div>
              <div className="flex justify-between text-xs font-medium">
                <span className="opacity-80">Moedas por Caixa (Com bônus):</span>
                <span className="font-bold font-mono">{formatSilver(singleBoxPrice)}</span>
              </div>
              <div className="flex justify-between text-xs pt-1.5 border-t border-black/15">
                <span className="font-extrabold uppercase tracking-tight text-[11px] italic">Faturamento Total:</span>
                <span className="text-base font-black font-mono tracking-tight">{formatSilver(totalRevenue)}</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono opacity-80">
                <span>Adicional por Mastery (+{masteryBonusPercent.toFixed(1)}%):</span>
                <span>+{formatSilver(extraMasterySilver)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Ingredient checklist and subrecipe breakdown */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-black/40 rounded-xl border border-white/5 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-bento-gold" />
                  Lista de Insumos da Culinária
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Preparo para produzir <span className="text-bento-gold font-bold">{itemsNeededTotal}</span> {selectedRecipe.mainRecipe.dishName} (~{targetBoxes} Caixas)
                </p>
              </div>

              {/* Mode switch styled precisely to bento button system */}
              <div className="flex bg-black p-1 rounded-lg border border-white/10 self-start sm:self-center">
                <button
                  onClick={() => setCalculationMode('bruto')}
                  className={`px-3 py-1 rounded text-[11px] transition font-bold uppercase tracking-wider ${calculationMode === 'bruto' ? 'bg-bento-gold text-black shadow-md' : 'text-gray-400 hover:text-slate-200'}`}
                >
                  Bruto
                </button>
                <button
                  onClick={() => setCalculationMode('direto')}
                  className={`px-3 py-1 rounded text-[11px] transition font-bold uppercase tracking-wider ${calculationMode === 'direto' ? 'bg-bento-gold text-black shadow-md' : 'text-gray-400 hover:text-slate-200'}`}
                >
                  Direto
                </button>
              </div>
            </div>

            {/* General metrics in simple grid blocks */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 py-1">
              <div className="bg-[#161a21] p-3 rounded-xl border border-white/5">
                <span className="text-[9px] text-gray-500 block uppercase font-mono font-bold tracking-wider">Prato de Cozinha</span>
                <span className="text-[#e2e8f0] font-bold text-xs">{selectedRecipe.mainRecipe.dishName} ({itemsNeededTotal} un.)</span>
              </div>
              <div className="bg-[#161a21] p-3 rounded-xl border border-white/5">
                <span className="text-[9px] text-gray-500 block uppercase font-mono font-bold tracking-wider">Preparos Necessários</span>
                <span className="text-bento-gold font-black text-xs">~{estimatedCooksNeeded} Ciclos</span>
              </div>
              <div className="col-span-2 md:col-span-1 bg-[#161a21] p-3 rounded-xl border border-white/5 flex flex-col justify-center">
                <span className="text-[9px] text-gray-500 block uppercase font-mono font-bold tracking-wider">Média Esperada</span>
                <span className="text-emerald-400 font-bold text-xs font-mono">2.5 un. por Ciclo</span>
              </div>
            </div>

            {/* Main view based on Mode */}
            <div className="space-y-4">
              {/* raw ingredients block */}
              <div>
                <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest font-mono mb-2">
                  Materiais e Ferramentas Necessários
                </h4>
                <div className="space-y-1 bg-[#161a21]/60 p-2 text-xs rounded-xl border border-white/5">
                  {computedMaterials.rawIngredients.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center justify-between py-2 px-3 hover:bg-white/[0.03] rounded-lg transition border-b border-white/5 last:border-none"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`inline-block w-2.5 h-2.5 rounded-full shrink-0 ${item.isNpcItem ? 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.4)]' : 'bg-bento-gold shadow-[0_0_8px_rgba(212,175,55,0.4)]'}`} />
                        <span className="text-slate-200 font-bold truncate">{item.name}</span>
                        {item.substitutes && (
                          <span className="text-[9px] text-gray-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/5 truncate max-w-[120px] sm:max-w-none">
                            Obs: {item.substitutes}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-[#a1a1aa] text-[9px] font-mono tracking-wider uppercase bg-white/5 px-2 py-0.5 rounded border border-white/5">
                          {item.isNpcItem ? "NPC" : "COLETAR"}
                        </span>
                        <span className="text-bento-gold font-mono font-black text-right min-w-[70px]">
                          {item.qty.toLocaleString('pt-BR')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* subrecipes chain if calculation mode is "bruto" */}
              {calculationMode === 'bruto' && computedMaterials.subrecipesChain.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest font-mono mb-2 flex items-center justify-between">
                    <span>Lista de Preparo (Subreceitas)</span>
                    <span className="text-[9px] text-bento-gold lowercase italic normal-case">Clique para expandir receita</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {computedMaterials.subrecipesChain.map((sub, idx) => {
                      const isExpanded = expandSubrecipeName === sub.name;
                      return (
                        <div 
                          key={idx} 
                          className="bg-[#161a21] border border-white/5 rounded-xl p-3 hover:border-bento-gold/30 transition cursor-pointer"
                          onClick={() => toggleSubrecipeExpand(sub.name)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <Shuffle className="h-3 w-3 text-bento-gold shrink-0" />
                              <span className="text-xs font-bold text-slate-200 truncate">{sub.title}</span>
                            </div>
                            {isExpanded ? <ChevronUp className="h-3.5 w-3.5 text-slate-500" /> : <ChevronDown className="h-3.5 w-3.5 text-slate-500" />}
                          </div>
                          
                          <div className="flex justify-between items-center mt-2 text-[10px] text-gray-400">
                            <span>Processos necessários:</span>
                            <span className="font-mono text-bento-gold font-bold">{sub.cooksRequired}x</span>
                          </div>

                          {isExpanded && (
                            <div className="mt-2.5 pt-2 border-t border-white/5 space-y-1 bg-black/40 p-2.5 rounded-lg text-[11px]">
                              <div className="text-[9px] text-bento-gold uppercase font-mono mb-1">Cozinha Residencial:</div>
                              {sub.ingredients.map((ing, iIdx) => (
                                <div key={iIdx} className="flex justify-between text-gray-300 font-mono">
                                  <span>- {ing.name.split(" ")[0]} x{ing.qty}</span>
                                  <span className="text-gray-500">Total: {(ing.qty * sub.cooksRequired).toLocaleString('pt-BR')}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            
            <div className="text-[11px] text-gray-400 flex items-start gap-1.5 border-t border-white/5 pt-3 leading-relaxed">
              <Info className="h-4 w-4 text-bento-gold shrink-0 mt-0.5" />
              <span>
                <strong>Explosão de Matéria-Prima:</strong> Detalha todos os grãos brutos, leites, ovos e carnes acumulados do início ao fim, assumindo que você vai cozinhar todas as subreceitas você mesmo. Dá o valor exato para estocar!
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

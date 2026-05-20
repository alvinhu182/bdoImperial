import React from 'react';
import { ShieldCheck, Flame, Scale, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';

export default function TipsSheet() {
  const substitutions = [
    { green: '1x Ingrediente de Alta Qualidade (Qualidade Verde)', equals: '2x Ingredientes Normais (Brancos)', tip: 'Perfeito para Farinha, Frutas ou Grãos para poupar espaço!' },
    { blue: '1x Ingrediente Especial (Qualidade Azul)', equals: '5x Ingredientes Normais (Brancos)', tip: 'Uma pimenta especial substitui cinco comuns na receita de Bife.' },
    { milk: '1x Queijo Especial', equals: '5x Queijos Comuns', tip: 'Reduz muito o peso ao cozinhar em massa na residência!' }
  ];

  const buffList = [
    { name: 'Traje de Culinária de Bordados de Prata', effect: 'Do +1 ao +5 reduz consideravelmente o tempo de preparo básico (ex: -4s no +3) e oferece bônus de XP de Culinária.', type: 'Equipamento' },
    { name: 'Pedra de Alquimia da Vida / Pedra Khan', effect: 'Ativar para reduzir o tempo de culinária e aumentar a quantidade de itens produzidos.', type: 'Ativável' },
    { name: 'Prato de Carne de Balenos / Salada de Carne', effect: 'Comida de Life Skill que dá +7.5% de velocidade de Culinária, +10% XP e reduz -2s de tempo base.', type: 'Comida / Buff' },
    { name: 'Perfume de Celeridade', effect: 'Buff de luxo que acelera muito a velocidade de movimento e dá bônus de XP de Vida relevante para sessões longas.', type: 'Perfume' },
    { name: 'Traje de Cozinha de Canape (P2W / Loja de Milhas)', effect: '-2s de tempo de culinária fixo. Essencial para atingir o limiar de 1s de preparo.', type: 'Cash Shop' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="tips-sheet-section">
      {/* Universal Substitutions */}
      <div className="bg-bento-card border border-white/5 rounded-2xl p-5 space-y-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <h3 className="text-md font-extrabold tracking-tight italic uppercase text-white flex items-center gap-2 border-b border-white/5 pb-2">
          <Scale className="h-5 w-5 text-bento-gold" />
          Regras de Substituição do BDO
        </h3>
        <p className="text-xs text-gray-400 leading-relaxed font-medium">
          No Black Desert, você pode utilizar ingredientes de melhor qualidade para economizar mão de obra ou tempo. As proporções universais são tratadas de forma idêntica pela Panela de Culinária da sua Residência:
        </p>

        <div className="space-y-2.5">
          {substitutions.map((sub, idx) => (
            <div key={idx} className="bg-white/[0.02] p-3.5 rounded-xl border border-white/5 space-y-1 hover:border-white/10 transition">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-bento-gold">{idx + 1}. {sub.green || sub.blue || sub.milk}</span>
                <span className="text-emerald-400 font-mono font-black">= {sub.equals}</span>
              </div>
              <p className="text-[11px] text-gray-400 font-medium italic">Dica do chef: {sub.tip}</p>
            </div>
          ))}
        </div>

        <div className="bg-red-500/5 border border-red-500/20 p-3.5 rounded-xl text-xs flex gap-3 items-start">
          <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5 animate-bounce" />
          <div className="space-y-1">
            <span className="text-red-400 font-black block uppercase text-[9px] tracking-widest font-mono">AVISO DE CARNE DE AVE</span>
            <p className="text-gray-400 leading-relaxed text-[11px] font-medium">
              Carne de Ave (Frango, Kuku, Flamingo) <b>NÃO substitui</b> carne animal comum (Ovelhas, Porco, Lobo, Boi). Cuidado ao tentar cozinhar Bife de Carne com Frango; a panela explodirá gerando resíduos inúteis e consumindo seus materiais!
            </p>
          </div>
        </div>
      </div>

      {/* Buffs Cheat Sheet */}
      <div className="bg-bento-card border border-white/5 rounded-2xl p-5 space-y-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <h3 className="text-md font-extrabold tracking-tight italic uppercase text-white flex items-center gap-2 border-b border-white/5 pb-2">
          <Sparkles className="h-5 w-5 text-bento-gold" />
          Preparo para o Limite de 1s
        </h3>
        <p className="text-xs text-gray-400 leading-relaxed font-medium">
          O tempo base de cozimento é de <b>10 segundos</b> por receita. Para ser eficiente comercialmente, você deve combar buffs de redução de tempo até o limite de <b>1 segundo</b> por ciclo:
        </p>

        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {buffList.map((buff, idx) => (
            <div key={idx} className="bg-white/[0.02] p-3 rounded-xl border border-white/5 flex justify-between gap-3 text-xs hover:border-white/10 transition">
              <div className="space-y-1">
                <span className="text-slate-200 font-bold">{buff.name}</span>
                <p className="text-[11px] text-gray-400 leading-relaxed font-medium">{buff.effect}</p>
              </div>
              <span className="text-[9px] font-bold tracking-wider font-mono uppercase h-fit bg-black/40 px-2 py-0.5 rounded border border-white/5 text-bento-gold whitespace-nowrap self-start">
                {buff.type}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-bento-gold/5 p-3.5 rounded-xl border border-[#d4af37]/20 text-xs">
          <span className="font-bold text-bento-gold block">Dica de Energia Diária:</span>
          <p className="text-gray-300 text-[11px] mt-0.5 leading-relaxed font-medium">
            Sempre descarregue a energia dos seus alts espremendo vacas manualmente nos arredores de Calpheon ou Mediah para garantir Leite, ou troque <b>Delícia de Bruxa</b> (subproduto aromático de culinária) para reabastecer seus armazéns rapidamente.
          </p>
        </div>
      </div>
    </div>
  );
}

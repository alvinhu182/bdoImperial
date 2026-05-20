import { ChefHat, Wheat, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative overflow-hidden bg-bento-dark text-[#e2e8f0] border-b border-white/10">
      {/* Decorative background visual ambient elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,175,55,0.05),transparent_50%)]" />
      <div className="absolute right-0 top-0 w-96 h-96 bg-bento-gold/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded bg-bento-gold flex items-center justify-center text-black font-bold text-xl shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <ChefHat id="app-logo-icon" className="h-7 w-7 text-black" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold tracking-widest text-[#d4af37] bg-white/5 px-2 py-0.5 rounded border border-white/10 uppercase font-mono">
                  Guia Veterano 2026
                </span>
                <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Servidor América do Sul
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight italic text-white mt-1">
                Guia Imperial <span className="text-bento-gold not-italic">Black Desert</span>
              </h1>
              <p className="text-xs sm:text-sm text-gray-400 max-w-2xl mt-1 font-medium">
                Seu manual definitivo Bento para o planejamento, cálculo de insumos e empacotamento de Caixas Imperiais do Aprendiz ao Guru.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 self-start md:self-center bg-bento-card border border-white/5 p-3 rounded-xl shadow-lg shadow-black/40">
            <Wheat className="h-5 w-5 text-bento-gold" />
            <div className="text-xs">
              <div className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">Entregas Diárias</div>
              <div className="text-slate-200 font-mono font-bold flex items-center gap-1 mt-0.5">
                Limite: <span className="text-bento-gold font-mono bg-[#d4af37]/10 px-1.5 rounded border border-[#d4af37]/20">CP / 2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

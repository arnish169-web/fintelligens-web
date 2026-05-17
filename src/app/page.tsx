"use client";
import React from "react";
import { CheckCircle, Zap, Shield, ArrowRight, Home, BarChart3, Search, Download } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#2D3436] font-sans text-white">
      {/* Navigasjon */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#00FFC2] rounded-xl flex items-center justify-center text-[#2D3436] shadow-[0_0_20px_rgba(0,255,194,0.3)]">
            <Search size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight">Fintelligens<span className="text-[#00FFC2]">.</span></span>
        </div>
        <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2.5 rounded-xl font-bold transition flex items-center gap-2 border border-white/10">
          <Download size={18} /> Installer gratis
        </button>
      </nav>

      {/* Hero Seksjon */}
      <main className="max-w-6xl mx-auto pt-24 pb-20 px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-[#00FFC2]/10 text-[#00FFC2] px-4 py-2 rounded-full text-sm font-bold mb-8 border border-[#00FFC2]/20">
          <Zap size={16} /> Fremtidens boligkjøp er her
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black leading-[1.0] mb-8 tracking-tighter">
          Vinn budrunden <br />
          <span className="text-[#00FFC2]">med AI-kraft</span>
        </h1>
        
        <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Fintelligens skanner Finn-annonser for deg. Finn skjulte feil, beregn nøyaktig markedspris og få naboens salgspriser – helt gratis.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-24">
          <button className="w-full sm:w-auto bg-[#00FFC2] text-[#2D3436] px-10 py-5 rounded-2xl font-black text-xl shadow-[0_20px_50px_rgba(0,255,194,0.2)] hover:scale-105 transition-all flex items-center justify-center gap-3">
            Hent Chrome-utvidelse <ArrowRight size={22} />
          </button>
        </div>

        {/* Funksjoner */}
        <div className="grid md:grid-cols-3 gap-8 text-left border-t border-white/10 pt-20">
          <Feature icon={<BarChart3 className="text-[#00FFC2]" size={32} />} title="Markedspris" desc="Vår AI regner ut hva boligen faktisk er verdt basert på nabolagets salg." />
          <Feature icon={<Shield className="text-[#ff7675]" size={32} />} title="Risiko-scanner" desc="Vi finner setningsskader og fukt-varsler gjemt i tilstandsrapporten." />
          <Feature icon={<Home className="text-[#00FFC2]" size={32} />} title="Bud-robot" desc="Få en ferdig strategi for nøyaktig hvordan du skal by for å spare penger." />
        </div>
      </main>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 hover:border-[#00FFC2]/50 transition-all duration-300">
      <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-lg">{desc}</p>
    </div>
  );
}
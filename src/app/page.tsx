"use client";
import React from "react";
import { CheckCircle, Zap, Shield, ArrowRight, Home, BarChart3, Search } from "lucide-react";

export default function LandingPage() {
  const handleCheckout = () => {
    // Vi kobler på Stripe her senere
    alert("Sender deg til sikker betaling via Stripe...");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0F172A]">
      {/* Navigasjon */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Search size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight text-slate-900">Fintelligens<span className="text-blue-600">.</span></span>
        </div>
        <div className="hidden md:flex gap-8 font-semibold text-slate-600">
          <a href="#features" className="hover:text-blue-600 transition">Funksjoner</a>
          <a href="#pricing" className="hover:text-blue-600 transition">Pris</a>
        </div>
        <button onClick={handleCheckout} className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold shadow-md hover:bg-slate-800 transition">Kom i gang</button>
      </nav>

      {/* Hero Seksjon */}
      <main className="max-w-6xl mx-auto pt-24 pb-20 px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-8 animate-bounce">
          <Zap size={16} /> Nyhet: AI-drevet budstrategi er her
        </div>
        
        <h1 className="text-6xl md:text-7xl font-black leading-[1.1] mb-8 tracking-tight">
          Gjør ditt livs beste <br />
          <span className="text-blue-600 bg-clip-text">boligkjøp</span> med AI
        </h1>
        
        <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Fintelligens er din personlige rådgiver som analyserer Finn-annonser på sekunder. Finn skjulte feil, beregn markedspris og vinn budrunden.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-24">
          <button onClick={handleCheckout} className="w-full sm:w-auto bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:scale-105 hover:bg-blue-700 transition-all flex items-center justify-center gap-3">
            Bli Premium-medlem <ArrowRight size={22} />
          </button>
          <button className="w-full sm:w-auto bg-white text-slate-900 border-2 border-slate-200 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-all">
            Last ned utvidelse
          </button>
        </div>

        {/* Bilde-mockup av utvidelsen */}
        <div className="relative max-w-5xl mx-auto mb-32">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[3rem] blur-3xl opacity-20"></div>
          <div className="relative bg-white border border-slate-200 rounded-[2rem] shadow-2xl overflow-hidden aspect-[16/9] flex items-center justify-center text-slate-400 font-medium">
             [ Her legger vi inn et skjermbilde av utvidelsen på Finn.no ]
          </div>
        </div>

        {/* Funksjoner */}
        <div id="features" className="grid md:grid-cols-3 gap-8 text-left">
          <Feature 
            icon={<BarChart3 className="text-blue-600" size={32} />} 
            title="Pris-estimering" 
            desc="Vi sammenligner boligen med nylige salg i samme gate via Kartverket-data." 
          />
          <Feature 
            icon={<Shield className="text-rose-500" size={32} />} 
            title="Risiko-deteksjon" 
            desc="AI-en skanner tilstandsrapporten for røde flagg som fukt, setninger og store vedlikeholdsbehov." 
          />
          <Feature 
            icon={<Home className="text-emerald-500" size={32} />} 
            title="Bud-strategi" 
            desc="Få en ferdig plan for hvordan du skal opptre i budrunden for å få boligen billigst mulig." 
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 text-center text-slate-500 font-medium">
        <p>© 2024 Fintelligens AI. Ikke en erstatning for juridisk rådgivning.</p>
      </footer>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300">
      <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-500 leading-relaxed text-lg">{desc}</p>
    </div>
  );
}
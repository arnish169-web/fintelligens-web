"use client";
import React from "react";
import { CheckCircle, Zap, Shield, ArrowRight, Home, BarChart3, Search, Download } from "lucide-react";

export default function LandingPage() {
  const handleDownload = () => {
    alert("Vi jobber med å legge utvidelsen i Chrome Web Store. Inntil da kan du installere den manuelt!");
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
          <a href="#features" className="hover:text-blue-600 transition">Slik fungerer det</a>
          <a href="#about" className="hover:text-blue-600 transition">Om oss</a>
        </div>
        <button onClick={handleDownload} className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold shadow-md hover:bg-slate-800 transition flex items-center gap-2">
          <Download size={18} /> Installer gratis
        </button>
      </nav>

      {/* Hero Seksjon */}
      <main className="max-w-6xl mx-auto pt-24 pb-20 px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-8">
          <Zap size={16} /> Nå 100% gratis for alle boligkjøpere
        </div>
        
        <h1 className="text-6xl md:text-7xl font-black leading-[1.1] mb-8 tracking-tight">
          Gjør ditt livs beste <br />
          <span className="text-blue-600 bg-clip-text">boligkjøp</span> med AI
        </h1>
        
        <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Fintelligens er din personlige boligekspert rett i nettleseren. Vi analyserer Finn-annonser på sekunder, finner skjulte feil og gir deg naboens salgspriser.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-24">
          <button onClick={handleDownload} className="w-full sm:w-auto bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:scale-105 hover:bg-blue-700 transition-all flex items-center justify-center gap-3">
            Hent Chrome-utvidelse <ArrowRight size={22} />
          </button>
        </div>

        {/* Funksjoner */}
        <div id="features" className="grid md:grid-cols-3 gap-8 text-left border-t border-slate-200 pt-20">
          <Feature 
            icon={<BarChart3 className="text-blue-600" size={32} />} 
            title="Markedspris-estimat" 
            desc="Vi analyserer annonseteksten og historiske data for å gi deg en realistisk salgspris." 
          />
          <Feature 
            icon={<Shield className="text-rose-500" size={32} />} 
            title="Automatisk risiko-sjekk" 
            desc="Vår AI oppdager setningsskader, fuktproblemer og manglende dokumentasjon umiddelbart." 
          />
          <Feature 
            icon={<Home className="text-emerald-500" size={32} />} 
            title="Smarte budtips" 
            desc="Få konkrete råd om hvordan du bør opptre i budrunden for å spare hundretusener." 
          />
        </div>
      </main>

      <footer className="border-t border-slate-200 py-12 text-center text-slate-500 font-medium bg-white">
        <p>© 2024 Fintelligens AI. Laget for å gjøre boligmarkedet mer rettferdig.</p>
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
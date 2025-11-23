import React from 'react';

const Partners: React.FC = () => {
  return (
    <section className="py-10 border-y border-slate-100 bg-white">
      <div className="container mx-auto px-4 text-center">
        <p className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-8">Trusted by Industry Leaders</p>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
           {/* Placeholder Logos using text for simplicity, in real app use SVGs */}
           {['TokyoWork', 'JapanCare', 'AgriTech JP', 'BuildConstruct', 'HospitalityOne'].map(name => (
               <div key={name} className="text-2xl font-bold text-slate-800 font-jp">{name}</div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
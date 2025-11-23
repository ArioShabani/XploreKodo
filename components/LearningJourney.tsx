import React from 'react';
import { JOURNEY_STEPS } from '../constants';

const LearningJourney: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">The XploreKōdo Ecosystem</h2>
          <p className="text-slate-400">Your complete journey from Nepal to Japan</p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-600 -translate-y-1/2 opacity-30 rounded-full"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 relative z-10">
            {JOURNEY_STEPS.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-slate-800 border-2 border-blue-500/50 flex items-center justify-center text-xl lg:text-2xl font-bold mb-4 group-hover:scale-110 group-hover:border-blue-400 group-hover:bg-blue-600/20 transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                  {step.id}
                </div>
                <h4 className="text-sm font-bold text-white mb-1">{step.title}</h4>
                <p className="text-xs text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningJourney;
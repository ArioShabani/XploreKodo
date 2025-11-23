import React from 'react';
import { CheckCircle2, ArrowRight, Cpu } from 'lucide-react';

interface HRTechProps {
  onOpenModal: (modal: string) => void;
}

const HRTech: React.FC<HRTechProps> = ({ onOpenModal }) => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Visual */}
          <div className="w-full lg:w-1/2 relative">
            <div className="bg-slate-900 rounded-2xl p-6 shadow-2xl text-white relative z-10">
                <div className="flex items-center justify-between mb-8 border-b border-slate-700 pb-4">
                    <div className="flex items-center gap-2">
                        <Cpu className="text-blue-400" />
                        <span className="font-bold">AI Match Engine</span>
                    </div>
                    <span className="text-green-400 text-sm font-mono">● Online</span>
                </div>
                <div className="space-y-4">
                    {[1,2,3].map(i => (
                        <div key={i} className="bg-slate-800 p-4 rounded-lg flex items-center gap-4 animate-pulse">
                            <div className="w-10 h-10 bg-slate-700 rounded-full"></div>
                            <div className="flex-1">
                                <div className="h-2 bg-slate-700 rounded w-3/4 mb-2"></div>
                                <div className="h-2 bg-slate-700 rounded w-1/2"></div>
                            </div>
                            <div className="text-blue-400 font-bold text-sm">9{i}% Match</div>
                        </div>
                    ))}
                </div>
                <div className="mt-8 pt-4 border-t border-slate-700 text-center text-slate-400 text-sm">
                    Analyzing 500+ Candidate Profiles...
                </div>
            </div>
            <div className="absolute top-10 -right-10 w-full h-full bg-blue-100 rounded-2xl -z-0"></div>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              AI-Powered HRTech <br/>
              <span className="text-blue-600">Smart Matching Engine</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Our proprietary algorithm connects the right talent with the right employer based on skills, language proficiency, and cultural fit.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                'Automated Resume Scoring',
                'Skill Test Verification Check',
                'Video Interview Analysis',
                'Direct Worker Placement Application'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="text-blue-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-600 mb-8">
                <p className="text-slate-700 font-semibold">
                    "Workers can apply directly for placement with CV, passport & certificates."
                </p>
            </div>

            <button 
              onClick={() => onOpenModal('worker-apply')}
              className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all"
            >
              Explore Japan Job Openings <ArrowRight size={20} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HRTech;
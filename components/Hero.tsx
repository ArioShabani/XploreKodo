import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  onOpenModal: (modal: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  return (
    <section id="hero" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-slate-50">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-purple-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left Content */}
          <div className="w-full lg:w-5/12 space-y-8">
            <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-2 border border-blue-200">
              🚀 #1 Gateway to Japan for Nepali Talent
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Where <span className="text-blue-600">EdTech</span> Meets <span className="text-indigo-600">HRTech</span> — Your Gateway to Japan.
            </h1>
            
            <p className="text-xl text-slate-600 font-medium leading-relaxed">
              Master Japanese. Gain Skills using AR/VR. Secure Global Careers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => onOpenModal('student-apply')}
                className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all hover:-translate-y-1 text-center"
              >
                Students: Apply Admission
              </button>
              <button 
                onClick={() => onOpenModal('worker-apply')}
                className="px-8 py-4 bg-white/80 backdrop-blur-sm border-2 border-slate-200 text-slate-700 rounded-lg font-bold hover:border-blue-400 hover:text-blue-600 transition-all text-center"
              >
                Workers: Apply Placement
              </button>
            </div>

            <button 
              onClick={() => onOpenModal('employer-demand')}
              className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 font-medium transition-colors mt-4"
            >
              Japanese Companies: Submit Demand <ArrowRight size={18} />
            </button>
          </div>

          {/* Right Visuals */}
          <div className="w-full lg:w-7/12 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white z-10">
               {/* Placeholder for VR Classroom Graphic */}
               <div className="aspect-[16/10] bg-slate-900 relative group cursor-pointer" onClick={() => onOpenModal('video-demo')}>
                 <img 
                  src="https://picsum.photos/1200/800?random=10" 
                  alt="AR VR Classroom" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity duration-500 scale-100 group-hover:scale-105 transform"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div 
                      className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform"
                    >
                        <Play fill="white" className="text-white ml-1" size={32} />
                    </div>
                </div>
                {/* Overlay Info */}
                <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl flex items-center gap-4 shadow-lg">
                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">VR</div>
                        <div>
                            <h3 className="font-bold text-slate-900">Immersive Learning</h3>
                            <p className="text-sm text-slate-600">Experience Tokyo before you fly</p>
                        </div>
                    </div>
                </div>
               </div>
            </div>
            
            {/* Floating Elements behind the image */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
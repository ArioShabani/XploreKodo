import React, { useState } from 'react';
import { ARVR_FEATURES } from '../constants';
import { Box, Play, Camera, Users } from 'lucide-react';
import ARVRSimulation from './ARVRSimulation';
import ARObjectRecognition from './ARObjectRecognition';
import VirtualClassroom from './VirtualClassroom';

const ARVRShowcase: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [showSimulation, setShowSimulation] = useState(false);
  const [showAR, setShowAR] = useState(false);
  const [showClassroom, setShowClassroom] = useState(false);

  return (
    <section id="technology" className="py-20 bg-slate-950 text-white overflow-hidden">
        <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-16">
                
                {/* Left Side: Menu */}
                <div className="w-full lg:w-5/12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 border border-indigo-500/50 text-indigo-300 rounded-full text-sm font-medium mb-6">
                        <Box size={16} />
                        <span>XploreKōdo Labs</span>
                    </div>
                    <h2 className="text-4xl font-bold mb-6">
                        Next-Gen Learning with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">AR & VR</span>
                    </h2>
                    <p className="text-slate-400 mb-10 text-lg">
                        We don't just teach; we immerse. Experience workplace simulations, interactive language tools, and cultural orientation before you even pack your bags.
                    </p>

                    <div className="space-y-2">
                        {ARVR_FEATURES.map((feature, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveFeature(index)}
                                className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center gap-4 ${
                                    activeFeature === index 
                                    ? 'bg-white/10 border border-white/20 shadow-lg' 
                                    : 'hover:bg-white/5 border border-transparent'
                                }`}
                            >
                                <feature.icon className={activeFeature === index ? 'text-cyan-400' : 'text-slate-500'} size={24} />
                                <div>
                                    <h3 className={`font-bold ${activeFeature === index ? 'text-white' : 'text-slate-400'}`}>{feature.title}</h3>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Side: Display Area */}
                <div className="w-full lg:w-7/12 relative flex items-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-3xl -z-10"></div>
                    
                    <div className="w-full bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-12 relative min-h-[500px] flex flex-col justify-center">
                        <div className="absolute top-4 right-4 text-slate-500 text-xs font-mono uppercase tracking-widest">
                            Feature Preview
                        </div>
                        
                        <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-500/30">
                             {React.createElement(ARVR_FEATURES[activeFeature].icon, { size: 40, className: "text-white" })}
                        </div>

                        <h3 className="text-3xl font-bold mb-4">{ARVR_FEATURES[activeFeature].title}</h3>
                        <p className="text-xl text-slate-300 mb-8">{ARVR_FEATURES[activeFeature].description}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                            {ARVR_FEATURES[activeFeature].details.map((detail, idx) => (
                                <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-start gap-3">
                                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                                    <span className="text-slate-300">{detail}</span>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <button
                                onClick={() => setShowSimulation(true)}
                                className="py-3 px-4 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-xl font-bold hover:from-indigo-500 hover:to-cyan-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30 text-sm"
                            >
                                <Play size={20} />
                                Simulation
                            </button>
                            <button
                                onClick={() => setShowAR(true)}
                                className="py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:from-purple-500 hover:to-pink-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/30 text-sm"
                            >
                                <Camera size={20} />
                                AR Recognition
                            </button>
                            <button
                                onClick={() => setShowClassroom(true)}
                                className="py-3 px-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold hover:from-green-500 hover:to-emerald-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/30 text-sm"
                            >
                                <Users size={20} />
                                Classroom
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {showSimulation && (
            <ARVRSimulation 
                feature={ARVR_FEATURES[activeFeature].title}
                onClose={() => setShowSimulation(false)}
            />
        )}

        {showAR && (
            <ARObjectRecognition onClose={() => setShowAR(false)} />
        )}

        {showClassroom && (
            <VirtualClassroom onClose={() => setShowClassroom(false)} />
        )}
    </section>
  );
};

export default ARVRShowcase;
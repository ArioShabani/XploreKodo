import React from 'react';
import { Smartphone, Laptop, CreditCard, FileText, Video, Users } from 'lucide-react';

const AppFeatures: React.FC = () => {
  const features = [
    { icon: Smartphone, label: "Mobile Admission" },
    { icon: FileText, label: "Document Upload" },
    { icon: CreditCard, label: "Digital Payments" },
    { icon: Laptop, label: "Employer Portal" },
    { icon: Users, label: "CRM Matching" },
    { icon: Video, label: "Class Recordings" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          
          {/* Left Mockups */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 mx-auto max-w-[300px] lg:max-w-[350px]">
               {/* Phone Mockup shape */}
               <div className="bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 overflow-hidden shadow-2xl aspect-[9/19]">
                 <img src="https://picsum.photos/400/800?random=20" alt="App Screen" className="w-full h-full object-cover opacity-90" />
                 <div className="absolute bottom-6 inset-x-0 flex justify-center">
                   <div className="w-1/3 h-1 bg-white/20 rounded-full"></div>
                 </div>
               </div>
            </div>
            {/* Background Graphic */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-gradient-to-tr from-blue-100 to-indigo-100 rounded-full blur-3xl -z-0 opacity-60"></div>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Your Entire Journey <br/>In Your Pocket</h2>
            <p className="text-lg text-slate-600 mb-10">
              Manage your applications, classes, and interviews from a single integrated platform.
            </p>

            <div className="grid grid-cols-2 gap-x-8 gap-y-8">
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
                    <feat.icon size={20} />
                  </div>
                  <span className="font-medium text-slate-800">{feat.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 flex gap-4">
                <button 
                  onClick={() => alert('App Store link: Coming soon! The mobile app is under development.')}
                  className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                    <div className="text-left">
                        <div className="text-[10px]">Download on the</div>
                        <div className="text-sm font-bold leading-none">App Store</div>
                    </div>
                </button>
                 <button 
                  onClick={() => alert('Google Play link: Coming soon! The mobile app is under development.')}
                  className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                    <div className="text-left">
                        <div className="text-[10px]">GET IT ON</div>
                        <div className="text-sm font-bold leading-none">Google Play</div>
                    </div>
                </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AppFeatures;
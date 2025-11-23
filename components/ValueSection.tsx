import React from 'react';
import { Glasses, BookOpen, Award, Users, FileCheck, Plane } from 'lucide-react';

const ValueSection: React.FC = () => {
  const features = [
    { icon: Glasses, title: "AR/VR Learning", desc: "Immersive tech for faster retention" },
    { icon: BookOpen, title: "JLPT N5-N3 Mastery", desc: "Comprehensive language curriculum" },
    { icon: Award, title: "SSW Skill Test Prep", desc: "High pass rate training modules" },
    { icon: Users, title: "AI HRTech Recruitment", desc: "Smart matching with Japanese firms" },
    { icon: FileCheck, title: "Visa Automation", desc: "Streamlined documentation process" },
    { icon: Plane, title: "Post-Departure Support", desc: "Guidance even after you land" },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why XploreKōdo?</h2>
          <p className="text-lg text-slate-600">
            Designed for Nepali SSW aspirants and learners — trusted by top Japanese institutes and reputable employers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <feat.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feat.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueSection;
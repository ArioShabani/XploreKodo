import React from 'react';
import { GraduationCap, HardHat, ClipboardCheck, Building2, ArrowRight } from 'lucide-react';

interface QuickApplyProps {
  onOpenModal: (modal: string) => void;
}

const QuickApply: React.FC<QuickApplyProps> = ({ onOpenModal }) => {
  const tiles = [
    { icon: GraduationCap, title: "Student Admission", subtitle: "Study in Japan", color: "bg-blue-50 text-blue-600", action: 'student-apply' },
    { icon: HardHat, title: "Worker Placement", subtitle: "SSW Jobs", color: "bg-green-50 text-green-600", action: 'worker-apply' },
    { icon: ClipboardCheck, title: "Skill Test Training", subtitle: "Pass JLPT/SSW", color: "bg-orange-50 text-orange-600", action: 'student-apply' },
    { icon: Building2, title: "Employer Demand", subtitle: "Hire Talent", color: "bg-indigo-50 text-indigo-600", action: 'employer-demand' }
  ];

  return (
    <div className="container mx-auto px-4 -mt-10 lg:-mt-16 relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tiles.map((tile, index) => (
          <div 
            key={index} 
            onClick={() => onOpenModal(tile.action)}
            className="bg-white rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group border border-slate-100"
          >
            <div className={`w-14 h-14 ${tile.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <tile.icon size={28} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
              {tile.title}
            </h3>
            <p className="text-slate-500 text-sm mb-4">{tile.subtitle}</p>
            <div className="flex justify-end">
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickApply;
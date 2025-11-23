import React from 'react';
import { GraduationCap, HardHat, Building2, Check } from 'lucide-react';

interface AdmissionsProps {
  onOpenModal: (modal: string) => void;
}

const Admissions: React.FC<AdmissionsProps> = ({ onOpenModal }) => {
  return (
    <section id="placement" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Admissions & Application System</h2>
          <p className="text-slate-500 mt-2">Choose your pathway to Japan</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:divide-x divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden shadow-lg">
          
          {/* Column 1: Students */}
          <div className="p-8 lg:p-10 bg-blue-50/30 hover:bg-blue-50 transition-colors">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <GraduationCap size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">For Students</h3>
            <ul className="space-y-3 mb-8">
              {['Study Visa Assistance', 'University & Language School Placement', 'Part-time Job Support', 'Scholarship Guidance'].map(item => (
                <li key={item} className="flex items-start gap-3 text-slate-600">
                  <Check size={18} className="text-blue-600 mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => onOpenModal('student-apply')}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              Apply Now
            </button>
          </div>

          {/* Column 2: Workers */}
          <div className="p-8 lg:p-10 bg-white hover:bg-gray-50 transition-colors">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <HardHat size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">For SSW Workers</h3>
            <p className="text-sm text-slate-500 mb-4 font-medium uppercase tracking-wider">Required Documents</p>
            <ul className="space-y-3 mb-8">
              {['CV / Bio-data', 'Valid Passport Copy', 'JLPT N4 Certificate', 'Skill Test Pass Certificate', 'Passport-size Photo'].map(item => (
                <li key={item} className="flex items-start gap-3 text-slate-600">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-3">
              <button 
                onClick={() => onOpenModal('worker-apply')}
                className="w-full py-3 border-2 border-green-600 text-green-600 rounded-lg font-bold hover:bg-green-600 hover:text-white transition-colors"
              >
                Apply for Placement
              </button>
              <a
                href="https://www.google.com/search?q=How+to+take+care+of+Japanese+Elderly"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 text-center text-sm text-green-700 hover:text-green-800 font-medium underline flex items-center justify-center gap-2"
              >
                Learn About Elderly Care in Japan
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 3: Employers */}
          <div className="p-8 lg:p-10 bg-indigo-50/30 hover:bg-indigo-50 transition-colors">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
              <Building2 size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">For Japanese Employers</h3>
            <ul className="space-y-3 mb-8">
              {['Submit Job Demands Online', 'View Verified Candidate Profiles', 'Interview Scheduling', 'Compliance & Legal Support'].map(item => (
                <li key={item} className="flex items-start gap-3 text-slate-600">
                  <Check size={18} className="text-indigo-600 mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => onOpenModal('employer-demand')}
              className="w-full py-3 bg-indigo-900 text-white rounded-lg font-bold hover:bg-indigo-800 transition-colors"
            >
              Submit Demand
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Admissions;
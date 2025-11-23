import React, { useState, useEffect } from 'react';
import { Menu, X, UserCircle } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface HeaderProps {
  onOpenModal: (modal: string) => void;
  onOpenPDFUpload?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenModal, onOpenPDFUpload }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
      style={{ height: isMobileMenuOpen ? 'auto' : '80px' }}
    >
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">X</div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">
            Xplore<span className="text-blue-600">Kōdo</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-slate-600 hover:text-blue-600 font-medium transition-colors text-sm uppercase tracking-wide"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="hidden lg:flex items-center gap-4">
          {onOpenPDFUpload && (
            <button 
              onClick={onOpenPDFUpload}
              className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium border border-green-200 px-4 py-2 rounded-lg hover:bg-green-50 transition-colors"
              title="Upload Japanese Learning PDFs"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="17 8 12 3 7 8"></polyline>
                <line x1="12" y1="3" x2="12" y2="15"></line>
              </svg>
              <span>Upload PDFs</span>
            </button>
          )}
          <button 
            onClick={() => onOpenModal('login')}
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium"
          >
            <UserCircle size={20} />
            <span>Login</span>
          </button>
          <button 
            onClick={() => onOpenModal('student-apply')}
            className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            Apply Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-slate-800"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t p-4 shadow-lg absolute w-full top-[80px]">
          <nav className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="text-slate-700 font-medium py-2 border-b border-slate-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-4">
              {onOpenPDFUpload && (
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); onOpenPDFUpload(); }}
                  className="w-full py-3 border-2 border-green-600 text-green-600 rounded-lg font-medium hover:bg-green-50"
                >
                  📄 Upload PDFs
                </button>
              )}
              <button 
                onClick={() => { setIsMobileMenuOpen(false); onOpenModal('login'); }}
                className="w-full py-3 border rounded-lg text-slate-600 font-medium"
              >
                Login
              </button>
              <button 
                onClick={() => { setIsMobileMenuOpen(false); onOpenModal('student-apply'); }}
                className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold"
              >
                Apply Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
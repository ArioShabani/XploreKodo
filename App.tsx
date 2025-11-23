import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import QuickApply from './components/QuickApply';
import ValueSection from './components/ValueSection';
import Admissions from './components/Admissions';
import LearningJourney from './components/LearningJourney';
import Courses from './components/Courses';
import HRTech from './components/HRTech';
import ARVRShowcase from './components/ARVRShowcase';
import AppFeatures from './components/AppFeatures';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Partners from './components/Partners';
import Footer from './components/Footer';
import Modal from './components/Modal';
import ChatWidget from './components/ChatWidget';
import GenAILabs from './components/GenAILabs';
import DatabaseView from './components/DatabaseView';
import UserDashboard from './components/UserDashboard';
import PDFUpload from './components/PDFUpload';
import { ai } from './lib/ai';
import { db } from './lib/database';
import { Sparkles, Loader2 } from 'lucide-react';
import './lib/knowledgeBase'; // Initialize knowledge base
import './lib/loadDefaultPDFs'; // Load default Japanese learning PDFs
import './lib/japaneseElderlyCareKnowledge'; // Load Japanese elderly care knowledge

// Initialize database connection
if (typeof window !== 'undefined') {
  db.connect();
}

function App() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [jobDesc, setJobDesc] = useState('');
  
  // Auth State
  const [currentUserEmail, setCurrentUserEmail] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showUserDashboard, setShowUserDashboard] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showPDFUpload, setShowPDFUpload] = useState(false);

  // Listen for PDF upload event from dashboard
  useEffect(() => {
    const handlePDFUpload = () => setShowPDFUpload(true);
    window.addEventListener('openPDFUpload', handlePDFUpload);
    return () => window.removeEventListener('openPDFUpload', handlePDFUpload);
  }, []);

  // Form States
  const [studentForm, setStudentForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    education: '',
    course: ''
  });

  const [workerForm, setWorkerForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    sector: '',
    japaneseLevel: '',
    cvFile: null as File | null
  });

  const [employerForm, setEmployerForm] = useState({
    companyName: '',
    email: '',
    position: '',
    staffCount: '',
    location: '',
    description: ''
  });

  const openModal = (modalType: string) => {
    setActiveModal(modalType);
  };

  const closeModal = () => {
    setActiveModal(null);
    setJobDesc(''); // Reset generated content
    // Reset forms
    setStudentForm({ firstName: '', lastName: '', email: '', phone: '', education: '', course: '' });
    setWorkerForm({ firstName: '', lastName: '', phone: '', sector: '', japaneseLevel: '', cvFile: null });
    setEmployerForm({ companyName: '', email: '', position: '', staffCount: '', location: '', description: '' });
  };

  const handleStudentSubmit = () => {
    if (!studentForm.firstName || !studentForm.email) {
      alert('Please fill in required fields (First Name, Email)');
      return;
    }
    const currentUser = db.getCurrentUser();
    const appId = db.saveApplication('student', studentForm, currentUser?.userId);
    alert(`Application submitted successfully! Application ID: ${appId}`);
    closeModal();
  };

  const handleWorkerSubmit = () => {
    if (!workerForm.firstName || !workerForm.phone) {
      alert('Please fill in required fields (First Name, Phone)');
      return;
    }
    const currentUser = db.getCurrentUser();
    const appId = db.saveApplication('worker', { ...workerForm, cvFile: workerForm.cvFile?.name || 'Not uploaded' }, currentUser?.userId);
    alert(`Application submitted successfully! Application ID: ${appId}`);
    closeModal();
  };

  const handleEmployerSubmit = () => {
    if (!employerForm.companyName || !employerForm.email) {
      alert('Please fill in required fields (Company Name, Email)');
      return;
    }
    const currentUser = db.getCurrentUser();
    const appId = db.saveApplication('employer', { ...employerForm, jobDescription: jobDesc }, currentUser?.userId);
    alert(`Job demand submitted successfully! Demand ID: ${appId}`);
    closeModal();
  };

  const handleLogin = () => {
    if (!currentUserEmail) return;
    
    // Ensure database is connected
    if (!db.isConnected()) {
      db.connect();
    }
    
    // Simple Demo Login Logic
    const role = currentUserEmail.includes('admin') ? 'admin' : 'student';
    const name = currentUserEmail.split('@')[0];
    
    // Register/Get User in DB
    const user = db.registerUser(currentUserEmail, name, role);
    
    // Set session
    db.setCurrentUser(user);
    setCurrentUser(user);
    
    // Log Session
    db.logSession(user.userId, 'LOGIN');
    
    setIsLoggedIn(true);
    closeModal();
    
    // Show user dashboard for non-admin users
    if (role !== 'admin') {
      setShowUserDashboard(true);
    }
  };

  const handleLogout = () => {
      const user = db.getCurrentUser();
      if(user) {
          db.logSession(user.userId, 'LOGOUT');
      }
      db.setCurrentUser(null);
      setCurrentUser(null);
      setIsLoggedIn(false);
      setCurrentUserEmail('');
      setShowUserDashboard(false);
  };

  const generateJobDescription = async () => {
    setIsGenerating(true);
    try {
      // Using Gemini Flash for fast text generation
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ parts: [{ text: 'Write a professional job description for a "Caregiver (Kaigo)" position in Japan for Nepali workers. Include requirements like N4 level Japanese and physical fitness. Keep it under 150 words.' }] }],
      });
      setJobDesc(response.text || '');
    } catch (e) {
      console.error(e);
      setJobDesc('Error generating description. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const renderModalContent = () => {
    switch (activeModal) {
      case 'login':
        return (
          <div className="space-y-4">
            <div className="flex border-b border-slate-200 mb-4">
              <button className="flex-1 py-2 text-blue-600 font-bold border-b-2 border-blue-600">Login</button>
            </div>
            <div className="space-y-3">
              <input 
                type="email" 
                placeholder="Email Address (use 'admin' for DB access)" 
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                value={currentUserEmail}
                onChange={(e) => setCurrentUserEmail(e.target.value)}
              />
              <input type="password" placeholder="Password" className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500" />
              <button onClick={handleLogin} className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700">Login</button>
              <div className="text-center text-sm text-slate-500">
                <span className="text-xs block mb-2 text-orange-500">Tip: Use "admin@xplorekodo.com" to access the Database Dashboard.</span>
                Don't have an account? <a href="#" className="text-blue-600 font-bold">Sign up</a>
              </div>
            </div>
          </div>
        );
      case 'student-apply':
        return (
          <div className="space-y-4">
            <p className="text-slate-600 mb-2">Start your journey to Japan. Fill in your details.</p>
            <div className="grid grid-cols-2 gap-3">
              <input 
                type="text" 
                placeholder="First Name *" 
                value={studentForm.firstName}
                onChange={(e) => setStudentForm({...studentForm, firstName: e.target.value})}
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500" 
              />
              <input 
                type="text" 
                placeholder="Last Name" 
                value={studentForm.lastName}
                onChange={(e) => setStudentForm({...studentForm, lastName: e.target.value})}
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500" 
              />
            </div>
            <input 
              type="email" 
              placeholder="Email Address *" 
              value={studentForm.email}
              onChange={(e) => setStudentForm({...studentForm, email: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500" 
            />
            <input 
              type="tel" 
              placeholder="Phone Number" 
              value={studentForm.phone}
              onChange={(e) => setStudentForm({...studentForm, phone: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500" 
            />
            <select 
              value={studentForm.education}
              onChange={(e) => setStudentForm({...studentForm, education: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-slate-600"
            >
              <option value="">Select Current Education Level</option>
              <option>High School (+2)</option>
              <option>Bachelor's Degree</option>
              <option>Master's Degree</option>
            </select>
            <select 
              value={studentForm.course}
              onChange={(e) => setStudentForm({...studentForm, course: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-slate-600"
            >
              <option value="">Desired Course</option>
              <option>JLPT N5 (Beginner)</option>
              <option>JLPT N4 (Intermediate)</option>
              <option>SSW Preparation</option>
            </select>
            <button onClick={handleStudentSubmit} className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 mt-2">Submit Application</button>
          </div>
        );
      case 'worker-apply':
        return (
          <div className="space-y-4">
            <p className="text-slate-600 mb-2">Apply for high-paying SSW jobs in Japan.</p>
            <div className="grid grid-cols-2 gap-3">
              <input 
                type="text" 
                placeholder="First Name *" 
                value={workerForm.firstName}
                onChange={(e) => setWorkerForm({...workerForm, firstName: e.target.value})}
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-green-500" 
              />
              <input 
                type="text" 
                placeholder="Last Name" 
                value={workerForm.lastName}
                onChange={(e) => setWorkerForm({...workerForm, lastName: e.target.value})}
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-green-500" 
              />
            </div>
            <input 
              type="tel" 
              placeholder="Phone Number *" 
              value={workerForm.phone}
              onChange={(e) => setWorkerForm({...workerForm, phone: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-green-500" 
            />
            <select 
              value={workerForm.sector}
              onChange={(e) => setWorkerForm({...workerForm, sector: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-green-500 text-slate-600"
            >
              <option value="">Select SSW Sector</option>
              <option>Caregiving (Kaigo)</option>
              <option>Food Service</option>
              <option>Agriculture</option>
              <option>Construction</option>
            </select>
             <select 
              value={workerForm.japaneseLevel}
              onChange={(e) => setWorkerForm({...workerForm, japaneseLevel: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-green-500 text-slate-600"
            >
              <option value="">Japanese Level</option>
              <option>N5</option>
              <option>N4 (Required)</option>
              <option>N3 or higher</option>
            </select>
            <div className="p-4 border border-dashed border-slate-300 rounded-lg text-center bg-slate-50 text-slate-500 text-sm">
              <input 
                type="file" 
                accept=".pdf"
                onChange={(e) => setWorkerForm({...workerForm, cvFile: e.target.files?.[0] || null})}
                className="hidden"
                id="cv-upload"
              />
              <label htmlFor="cv-upload" className="cursor-pointer">
                {workerForm.cvFile ? `📄 ${workerForm.cvFile.name}` : '📄 Upload CV / Resume (PDF)'}
              </label>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm">
              <p className="text-green-800 font-semibold mb-1">💡 Learning Resources Available:</p>
              <p className="text-green-700 text-xs">
                Use our AI chat widget to learn about Japanese elderly care, cultural practices, and caregiving vocabulary. 
                All knowledge is based on official Japan Care Worker Guide and industry resources.
              </p>
            </div>
            <button onClick={handleWorkerSubmit} className="w-full py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 mt-2">Apply for Placement</button>
          </div>
        );
      case 'employer-demand':
        return (
          <div className="space-y-4">
            <p className="text-slate-600 mb-2">Find the best Nepali talent for your company.</p>
            <input 
              type="text" 
              placeholder="Company Name *" 
              value={employerForm.companyName}
              onChange={(e) => setEmployerForm({...employerForm, companyName: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500" 
            />
            <input 
              type="email" 
              placeholder="Official Email *" 
              value={employerForm.email}
              onChange={(e) => setEmployerForm({...employerForm, email: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500" 
            />
            <input 
              type="text" 
              placeholder="Position Required (e.g. Caregiver)" 
              value={employerForm.position}
              onChange={(e) => setEmployerForm({...employerForm, position: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500" 
            />
             <div className="grid grid-cols-2 gap-3">
              <input 
                type="number" 
                placeholder="No. of Staff" 
                value={employerForm.staffCount}
                onChange={(e) => setEmployerForm({...employerForm, staffCount: e.target.value})}
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500" 
              />
              <input 
                type="text" 
                placeholder="Location in Japan" 
                value={employerForm.location}
                onChange={(e) => setEmployerForm({...employerForm, location: e.target.value})}
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500" 
              />
            </div>
            
            {/* AI Generator Feature */}
            <div className="relative">
                <textarea 
                    value={jobDesc || employerForm.description}
                    onChange={(e) => {
                      setJobDesc(e.target.value);
                      setEmployerForm({...employerForm, description: e.target.value});
                    }}
                    placeholder="Job Requirements / Description" 
                    rows={5} 
                    className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                ></textarea>
                <button 
                    onClick={generateJobDescription}
                    disabled={isGenerating}
                    className="absolute top-2 right-2 text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded hover:bg-indigo-200 transition-colors flex items-center gap-1"
                >
                    {isGenerating ? <Loader2 size={12} className="animate-spin"/> : <Sparkles size={12} />}
                    Generate with AI
                </button>
            </div>

            <button onClick={handleEmployerSubmit} className="w-full py-3 bg-indigo-900 text-white rounded-lg font-bold hover:bg-indigo-800 mt-2">Submit Demand</button>
          </div>
        );
      case 'course-details':
        return (
          <div className="space-y-4 py-4 max-h-[70vh] overflow-y-auto">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900">Course Details</h4>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <h5 className="font-bold text-blue-900 mb-2">Course Information</h5>
              <div className="space-y-2 text-sm text-blue-700">
                <p><strong>Duration:</strong> 3-6 months depending on level</p>
                <p><strong>Format:</strong> Online + AR/VR Labs</p>
                <p><strong>Certification:</strong> JLPT/SSW Certificate upon completion</p>
                <p><strong>Support:</strong> 24/7 AI Tutor + Live Classes</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4">
              <h5 className="font-bold text-slate-900 mb-2">What You'll Learn</h5>
              <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                <li>Japanese grammar and vocabulary</li>
                <li>Workplace communication skills</li>
                <li>Cultural etiquette and practices</li>
                <li>Industry-specific terminology</li>
                <li>Interview preparation</li>
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <h5 className="font-bold text-green-900 mb-2">Included Features</h5>
              <div className="grid grid-cols-2 gap-2 text-sm text-green-700">
                <div>✓ Interactive AR/VR Labs</div>
                <div>✓ AI Chat Tutor</div>
                <div>✓ Voice Practice</div>
                <div>✓ PDF Materials</div>
                <div>✓ Mock Tests</div>
                <div>✓ Certificate</div>
              </div>
            </div>

            <div className="flex gap-3">
              {isLoggedIn ? (
                <>
                  <button 
                    onClick={() => {
                      alert('Course enrollment successful! Check your dashboard.');
                      closeModal();
                    }} 
                    className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                  >
                    Enroll Now
                  </button>
                  <button 
                    onClick={() => {
                      // Simulate download
                      const link = document.createElement('a');
                      link.href = '#';
                      link.download = 'course-syllabus.pdf';
                      link.click();
                      alert('Syllabus download started! (Demo)');
                    }} 
                    className="flex-1 py-3 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300"
                  >
                    Download Syllabus
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => {
                    closeModal();
                    openModal('login');
                  }} 
                  className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                >
                  Login to Enroll
                </button>
              )}
            </div>
          </div>
        );
       case 'video-demo':
        return (
          <div className="space-y-4">
            <div className="aspect-video bg-slate-900 rounded-lg overflow-hidden relative">
              <video 
                controls 
                muted
                className="w-full h-full object-contain bg-slate-900"
                poster="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80"
                onError={(e) => {
                  console.error('Video error:', e);
                  const target = e.target as HTMLVideoElement;
                  if (target) {
                    target.style.display = 'none';
                    const errorDiv = target.nextElementSibling as HTMLElement;
                    if (errorDiv) errorDiv.style.display = 'flex';
                  }
                }}
                onLoadedData={(e) => {
                  const target = e.target as HTMLVideoElement;
                  if (target) {
                    const errorDiv = target.nextElementSibling as HTMLElement;
                    if (errorDiv) errorDiv.style.display = 'none';
                  }
                }}
              >
                {/* Try local video first (if you add demo-video.mp4 to public folder) */}
                <source src="/demo-video.mp4" type="video/mp4" />
                {/* Fallback to sample videos */}
                <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                <source src="https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* Error/Placeholder message - shown if video fails */}
              <div className="absolute inset-0 flex items-center justify-center text-white bg-slate-900" style={{ display: 'none' }}>
                <div className="text-center p-8">
                  <p className="text-lg mb-2">📹 Video Player</p>
                  <p className="text-sm text-slate-400 mb-4">
                    Video is loading or unavailable. Add your own video by placing <code className="bg-slate-800 px-2 py-1 rounded">demo-video.mp4</code> in the <code className="bg-slate-800 px-2 py-1 rounded">public</code> folder
                  </p>
                  <button 
                    onClick={() => {
                      const video = document.querySelector('video');
                      if (video) {
                        video.load();
                        video.play().catch(e => console.log('Play failed:', e));
                      }
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500"
                  >
                    Retry Video
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-bold text-blue-900 mb-2">🎥 AR/VR Learning Experience Demo</h4>
              <p className="text-sm text-blue-700 mb-3">
                This demo showcases our immersive learning platform. Students can practice Japanese conversations, 
                experience workplace scenarios, and prepare for life in Japan through virtual reality simulations.
              </p>
              <p className="text-xs text-blue-600 italic">
                💡 Tip: To use your own video, place it in the <code className="bg-blue-100 px-1 rounded">public</code> folder and update the video source in App.tsx
              </p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => {
                  setActiveModal('genai-labs');
                }}
                className="flex-1 py-2 px-4 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                Try AI Labs
              </button>
              <button 
                onClick={() => {
                  const techSection = document.getElementById('technology');
                  if (techSection) {
                    techSection.scrollIntoView({ behavior: 'smooth' });
                    closeModal();
                  }
                }}
                className="flex-1 py-2 px-4 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300 transition-colors"
              >
                View AR/VR Features
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getModalTitle = () => {
     switch (activeModal) {
      case 'login': return 'Welcome Back';
      case 'student-apply': return 'Student Admission';
      case 'worker-apply': return 'Worker Placement';
      case 'employer-demand': return 'Corporate Demand';
      case 'course-details': return 'Course Details';
      case 'video-demo': return 'AR/VR Demo';
      default: return '';
    }
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Header 
        onOpenModal={(modal) => {
          // Intercept login modal to show Admin option in footer or special handling
          if(modal === 'login' && isLoggedIn) {
             if(currentUser && currentUser.role === 'admin') {
                 setActiveModal('database-admin');
                 return;
             }
          }
          openModal(modal);
        }}
        onOpenPDFUpload={() => {
          if (!isLoggedIn) {
            alert('Please login first to upload PDFs');
            openModal('login');
          } else {
            setShowPDFUpload(true);
          }
        }}
      />
      
      <main>
        <Hero onOpenModal={openModal} />
        <QuickApply onOpenModal={openModal} />
        <ValueSection />
        <Admissions onOpenModal={openModal} />
        <LearningJourney />
        <ARVRShowcase />
        <Courses onOpenModal={openModal} />
        <HRTech onOpenModal={openModal} />
        <Stats />
        <AppFeatures />
        <Testimonials />
        <Partners />
      </main>
      
      <Footer />

      {/* Logged In Status Bar (For Demo) */}
      {isLoggedIn && currentUser && (
          <div className="fixed bottom-4 left-4 z-50 bg-slate-900 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Logged in as: <strong>{currentUser.email}</strong></span>
              {currentUser.role === 'admin' ? (
                  <button 
                    onClick={() => setActiveModal('database-admin')}
                    className="ml-2 text-xs bg-blue-600 px-2 py-1 rounded hover:bg-blue-500"
                  >
                      DB Admin
                  </button>
              ) : (
                  <>
                    <button 
                      onClick={() => setShowUserDashboard(true)}
                      className="ml-2 text-xs bg-blue-600 px-2 py-1 rounded hover:bg-blue-500"
                    >
                      Dashboard
                    </button>
                    <button 
                      onClick={() => setShowPDFUpload(true)}
                      className="ml-2 text-xs bg-green-600 px-2 py-1 rounded hover:bg-green-500"
                    >
                      Upload PDFs
                    </button>
                  </>
              )}
              <button onClick={handleLogout} className="ml-2 text-xs text-slate-400 hover:text-white underline">Logout</button>
          </div>
      )}

      {/* Floating Chat Widget with Live API */}
      <ChatWidget />

      {/* Full Screen Components */}
      {activeModal === 'genai-labs' && <GenAILabs onClose={closeModal} />}
      
      {activeModal === 'database-admin' && (
          <div className="fixed inset-0 z-[110] animate-in slide-in-from-bottom-5 duration-300">
              <DatabaseView onClose={closeModal} />
          </div>
      )}

      {/* User Dashboard */}
      {showUserDashboard && currentUser && (
        <UserDashboard 
          user={currentUser} 
          onClose={() => setShowUserDashboard(false)}
          onLogout={handleLogout}
        />
      )}

      {/* PDF Upload Modal */}
      {showPDFUpload && (
        <PDFUpload onClose={() => setShowPDFUpload(false)} />
      )}

      {activeModal !== 'genai-labs' && activeModal !== 'database-admin' && (
        <Modal isOpen={!!activeModal} onClose={closeModal} title={getModalTitle()}>
            {renderModalContent()}
        </Modal>
      )}
    </div>
  );
}

export default App;
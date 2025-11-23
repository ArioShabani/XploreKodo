import React, { useState, useRef, useEffect } from 'react';
import { X, Users, Mic, MicOff, Video, VideoOff, MessageSquare, Volume2, VolumeX, Settings } from 'lucide-react';

interface VirtualClassroomProps {
  onClose: () => void;
}

interface Student {
  id: string;
  name: string;
  isMuted: boolean;
  isVideoOn: boolean;
  isSpeaking: boolean;
}

const VirtualClassroom: React.FC<VirtualClassroomProps> = ({ onClose }) => {
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'You', isMuted: false, isVideoOn: true, isSpeaking: false },
    { id: '2', name: 'Aarav S.', isMuted: false, isVideoOn: true, isSpeaking: true },
    { id: '3', name: 'Sita G.', isMuted: true, isVideoOn: true, isSpeaking: false },
    { id: '4', name: 'Raj K.', isMuted: false, isVideoOn: false, isSpeaking: false },
  ]);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isTTSEnabled, setIsTTSEnabled] = useState(false);
  const [currentLesson, setCurrentLesson] = useState('JLPT N4 - Lesson 5: Daily Conversations');
  const [chatMessages, setChatMessages] = useState([
    { id: '1', user: 'Teacher', text: 'Welcome to today\'s lesson!', time: '10:00' },
    { id: '2', user: 'Aarav S.', text: 'こんにちは！', time: '10:01' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Simulate student speaking
    const interval = setInterval(() => {
      setStudents(prev => prev.map(s => ({
        ...s,
        isSpeaking: s.id === '2' && Math.random() > 0.7 && !s.isMuted
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    setStudents(prev => prev.map(s => s.id === '1' ? { ...s, isMuted: !isMuted } : s));
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    setStudents(prev => prev.map(s => s.id === '1' ? { ...s, isVideoOn: !isVideoOn } : s));
  };

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, {
      id: Date.now().toString(),
      user: 'You',
      text: chatInput,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }]);
    setChatInput('');
  };

  const speakText = (text: string) => {
    if (!isTTSEnabled) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="fixed inset-0 z-[120] bg-slate-900 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 text-white p-4 flex justify-between items-center border-b border-slate-700">
        <div className="flex items-center gap-3">
          <Users size={24} />
          <div>
            <h2 className="text-xl font-bold">Virtual Classroom</h2>
            <p className="text-xs text-slate-400">{currentLesson}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsTTSEnabled(!isTTSEnabled)}
            className={`p-2 rounded-lg transition-colors ${isTTSEnabled ? 'bg-green-600' : 'bg-slate-700'}`}
            title="Toggle TTS"
          >
            {isTTSEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Grid */}
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 h-full">
            {students.map(student => (
              <div
                key={student.id}
                className={`relative bg-slate-800 rounded-lg overflow-hidden border-2 transition-all ${
                  student.isSpeaking ? 'border-green-500 ring-2 ring-green-500/50' : 'border-slate-700'
                }`}
              >
                {/* Video/Avatar */}
                <div className="aspect-video bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                  {student.isVideoOn ? (
                    <div className="text-white text-4xl font-bold">
                      {student.name.charAt(0)}
                    </div>
                  ) : (
                    <div className="text-white text-4xl font-bold">
                      {student.name.charAt(0)}
                    </div>
                  )}
                </div>

                {/* Student Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 flex items-center justify-between">
                  <span className="text-white text-sm font-semibold">{student.name}</span>
                  <div className="flex gap-1">
                    {student.isMuted && <MicOff size={14} className="text-red-400" />}
                    {!student.isVideoOn && <VideoOff size={14} className="text-slate-400" />}
                    {student.isSpeaking && (
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar - Chat */}
        <div className="w-80 bg-slate-800 border-l border-slate-700 flex flex-col">
          <div className="p-4 border-b border-slate-700">
            <h3 className="font-bold text-white flex items-center gap-2">
              <MessageSquare size={20} />
              Chat
            </h3>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.map(msg => (
              <div
                key={msg.id}
                className={`p-3 rounded-lg ${
                  msg.user === 'You' ? 'bg-blue-600 ml-8' : 'bg-slate-700 mr-8'
                }`}
              >
                <div className="text-xs font-semibold text-white/80 mb-1">{msg.user}</div>
                <div className="text-white text-sm">{msg.text}</div>
                <div className="text-xs text-white/60 mt-1">{msg.time}</div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-slate-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 bg-slate-700 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={sendMessage}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-slate-800 border-t border-slate-700 p-4 flex items-center justify-center gap-4">
        <button
          onClick={toggleMute}
          className={`p-3 rounded-full transition-colors ${
            isMuted ? 'bg-red-600 hover:bg-red-500' : 'bg-slate-700 hover:bg-slate-600'
          }`}
        >
          {isMuted ? <MicOff size={24} className="text-white" /> : <Mic size={24} className="text-white" />}
        </button>
        <button
          onClick={toggleVideo}
          className={`p-3 rounded-full transition-colors ${
            isVideoOn ? 'bg-slate-700 hover:bg-slate-600' : 'bg-red-600 hover:bg-red-500'
          }`}
        >
          {isVideoOn ? <Video size={24} className="text-white" /> : <VideoOff size={24} className="text-white" />}
        </button>
        <button className="p-3 rounded-full bg-red-600 hover:bg-red-500 transition-colors">
          <X size={24} className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default VirtualClassroom;


import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Mic, Send, StopCircle, Volume2, VolumeX, Loader2, Settings, Languages, Paperclip, FileText, Image as ImageIcon, Film, Music } from 'lucide-react';
import { ai } from '../lib/ai';
import { db } from '../lib/database';
import { LiveServerMessage } from '@google/genai';
import { createBlob, decode, decodeAudioData } from '../utils/audio';
import { fileToBase64 } from '../utils/file';
import { processPDFForKnowledgeBase } from '../utils/pdf';

interface Message {
  role: 'user' | 'model';
  text: string;
  translation?: string;
  showTranslation?: boolean;
  isTranslating?: boolean;
  attachment?: {
    type: 'image' | 'video' | 'audio' | 'pdf' | 'text';
    preview?: string;
    name: string;
  };
}

const GEMINI_VOICES = ['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'];
const MAX_FILE_SIZE_MB = 20;

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'voice'>('chat');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am the XploreKōdo AI Assistant. I have access to Japanese learning materials including "Nihongo Sou Matome N3 - Bunpou" and "Minna No Nihongo Part 1". You can ask me about Japanese grammar, vocabulary, or upload your own PDFs!' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isLiveConnected, setIsLiveConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // File Upload State
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // TTS State
  const [isSpeakingEnabled, setIsSpeakingEnabled] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<string>('Kore');
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [isPlayingTTS, setIsPlayingTTS] = useState(false);
  
  // Audio Contexts
  const ttsAudioContextRef = useRef<AudioContext | null>(null);

  // Live API Refs
  const liveSessionRef = useRef<Promise<any> | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef<number>(0);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking, filePreview]);

  // DB Persistence: Load History on Open
  useEffect(() => {
      if (isOpen) {
          const currentUser = db.getCurrentUser();
          if (currentUser) {
              const history = db.getHistory(currentUser.userId);
              if (history.length > 0) {
                  const mappedHistory: Message[] = history.map(h => ({
                      role: h.sender === 'ai' ? 'model' : 'user',
                      text: h.content,
                      translation: h.translation,
                      // Attachments in history would need DB schema update, simplified for now
                  }));
                  setMessages(mappedHistory);
              }
          }
      }
  }, [isOpen]);

  const saveToDB = (role: 'user' | 'model', text: string, translation?: string) => {
      const currentUser = db.getCurrentUser();
      if(currentUser) {
          db.saveMessage(currentUser.userId, role === 'model' ? 'ai' : 'user', text, translation);
      }
  };

  const initTTSAudioContext = () => {
    if (!ttsAudioContextRef.current) {
      ttsAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    if (ttsAudioContextRef.current.state === 'suspended') {
      ttsAudioContextRef.current.resume();
    }
    return ttsAudioContextRef.current;
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate Size
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
          alert(`File is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`);
          return;
      }

      setSelectedFile(file);

      // Create Preview
      if (file.type.startsWith('image/')) {
          setFilePreview(URL.createObjectURL(file));
      } else {
          setFilePreview(null);
      }
    }
  };

  const clearFile = () => {
      setSelectedFile(null);
      setFilePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getFileTypeIcon = (mimeType: string) => {
      if (mimeType.startsWith('image/')) return <ImageIcon size={16} />;
      if (mimeType.startsWith('video/')) return <Film size={16} />;
      if (mimeType.startsWith('audio/')) return <Music size={16} />;
      if (mimeType.includes('pdf')) return <FileText size={16} />;
      return <Paperclip size={16} />;
  };

  const playTTS = async (text: string) => {
    if (!isSpeakingEnabled) return;
    
    try {
        setIsPlayingTTS(true);
        const ctx = initTTSAudioContext();

        // Try TTS model, fallback to regular model if not available
        try {
          const response = await ai.models.generateContent({
              model: "gemini-2.5-flash",
              contents: [{ parts: [{ text }] }],
              config: {
                  responseModalities: ['AUDIO'],
                  speechConfig: {
                      voiceConfig: {
                          prebuiltVoiceConfig: { voiceName: selectedVoice },
                      },
                  },
              },
          });

          const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
          if (base64Audio) {
              const audioBuffer = await decodeAudioData(
                  decode(base64Audio),
                  ctx,
                  24000,
                  1
              );

              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(ctx.destination);
              source.start();
              
              source.onended = () => {
                  setIsPlayingTTS(false);
              };
              return;
          }
        } catch (ttsError) {
          console.warn("TTS model not available, using browser TTS");
        }

        // Fallback to browser TTS
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = speechSynthesis.getVoices().find(v => v.name.includes('Japanese')) || speechSynthesis.getVoices()[0];
        utterance.onend = () => setIsPlayingTTS(false);
        speechSynthesis.speak(utterance);

    } catch (error) {
        console.error("TTS Error:", error);
        setIsPlayingTTS(false);
    }
  };

  const translateMessage = async (index: number) => {
    const msg = messages[index];
    
    if (msg.translation) {
      setMessages(prev => prev.map((m, i) => 
        i === index ? { ...m, showTranslation: !m.showTranslation } : m
      ));
      return;
    }

    setMessages(prev => prev.map((m, i) => 
        i === index ? { ...m, isTranslating: true } : m
    ));

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Translate the following text. 
        Rules:
        1. If the text is in Japanese, translate it to Nepali.
        2. If the text is in Nepali, translate it to Japanese.
        3. If the text is in English, translate it to Japanese.
        4. Provide ONLY the translated text, no explanations.
        
        Text: "${msg.text}"`
      });

      const translatedText = response.text?.trim();

      setMessages(prev => prev.map((m, i) => 
        i === index ? { ...m, translation: translatedText, showTranslation: true, isTranslating: false } : m
      ));

    } catch (error) {
      console.error("Translation failed:", error);
      setMessages(prev => prev.map((m, i) => 
        i === index ? { ...m, isTranslating: false } : m
      ));
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() && !selectedFile) return;
    
    const userMsg = inputText;
    const currentFile = selectedFile;
    const currentPreview = filePreview;

    // Optimistic update
    const newMessage: Message = { 
        role: 'user', 
        text: userMsg,
        attachment: currentFile ? {
            name: currentFile.name,
            type: currentFile.type.startsWith('image') ? 'image' : 'text', // Simplified type mapping for UI
            preview: currentPreview || undefined
        } : undefined
    };

    setMessages(prev => [...prev, newMessage]);
    saveToDB('user', userMsg + (currentFile ? ` [Attached: ${currentFile.name}]` : ''));
    
    // Reset Inputs
    setInputText('');
    clearFile();
    
    setIsThinking(true);
    if (currentFile) setIsUploading(true);

    try {
      let parts: any[] = [];

      // Handle File Upload if present
      if (currentFile) {
          const base64Data = await fileToBase64(currentFile);
          parts.push({
              inlineData: {
                  mimeType: currentFile.type,
                  data: base64Data
              }
          });
      }

      // Add Text Prompt
      const promptText = userMsg || (currentFile ? "Analyze this file and provide helpful information." : "");
      if (promptText) {
          parts.push({ text: promptText });
      }

      // Get relevant knowledge base content for context
      let knowledgeContext = '';
      if (userMsg) {
        const knowledgeResults = db.searchKnowledge(userMsg);
        if (knowledgeResults.length > 0) {
          knowledgeContext = '\n\nRelevant information from learning materials:\n' + 
            knowledgeResults.slice(0, 3).map(k => k.content).join('\n---\n');
        }
      }

      // Process PDF if uploaded and add to knowledge base
      if (currentFile && currentFile.type === 'application/pdf') {
        try {
          await processPDFForKnowledgeBase(currentFile, (content, source, metadata) => {
            db.addKnowledge(content, source, metadata);
          });
          setMessages(prev => [...prev, { 
            role: 'model', 
            text: `PDF "${currentFile.name}" has been processed and added to the knowledge base. I can now answer questions based on this material.` 
          }]);
        } catch (error) {
          console.error('PDF processing error:', error);
        }
      }

      // Use generateContent API directly
      const systemInstruction = "You are an enthusiastic and helpful AI assistant for XploreKōdo, a platform helping Nepali students and workers prepare for Japan. Be concise and polite. If an image or file is provided, analyze it to help the user. For PDFs or documents, summarize the key points. You can help with Japanese language learning, job applications, and general questions about Japan. You have access to comprehensive knowledge about Japanese elderly care, including cultural practices, vocabulary, career paths, and the Specified Skilled Worker system. Use this knowledge to help users understand how to care for Japanese elderly and succeed as caregivers in Japan." + 
        (knowledgeContext ? "\n\nUse the following context from uploaded learning materials when relevant:\n" + knowledgeContext : "");

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: parts.length > 0 ? parts : [{ text: "Hello! How can I help you?" }],
        config: {
          systemInstruction,
        }
      });

      const responseText = response.text || "I processed your input.";
      
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
      saveToDB('model', responseText);
      
      if (isSpeakingEnabled) {
        playTTS(responseText);
      }

    } catch (error: any) {
      console.error("Chat Error:", error);
      const errorMsg = error?.message?.includes('API_KEY') 
        ? "API key not configured. Please check your .env.local file."
        : "Sorry, I encountered an error processing your request. Please try again.";
      setMessages(prev => [...prev, { role: 'model', text: errorMsg }]);
    } finally {
      setIsThinking(false);
      setIsUploading(false);
    }
  };

  // Live Session Logic
  const startLiveSession = async () => {
    if (isConnecting || isLiveConnected) return;
    setIsConnecting(true);

    try {
      // Request microphone permission explicitly
      try {
        const permissionStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        if (permissionStatus.state === 'denied') {
          alert('Microphone permission is denied. Please enable it in your browser settings.');
          setIsConnecting(false);
          return;
        }
      } catch (e) {
        // Permissions API not supported, continue anyway
        console.log('Permissions API not available');
      }

      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      if (inputCtx.state === 'suspended') await inputCtx.resume();
      if (outputCtx.state === 'suspended') await outputCtx.resume();

      inputAudioContextRef.current = inputCtx;
      outputAudioContextRef.current = outputCtx;

      // Request microphone access with explicit permission prompt
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        } 
      });
      const inputNode = inputCtx.createGain();
      const outputNode = outputCtx.createGain();
      outputNode.connect(outputCtx.destination);

      // Try to use live API, fallback to regular chat if not available
      try {
        const sessionPromise = ai.live?.connect?.({
          model: 'gemini-2.5-flash',
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
            },
            systemInstruction: "You are a conversational Japanese tutor.",
          },
          callbacks: {
            onopen: () => {
              setIsLiveConnected(true);
              setIsConnecting(false);
              const source = inputCtx.createMediaStreamSource(stream);
              const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
              scriptProcessor.onaudioprocess = (e) => {
                const inputData = e.inputBuffer.getChannelData(0);
                const pcmBlob = createBlob(inputData);
                sessionPromise.then(session => session.sendRealtimeInput?.({ media: pcmBlob }));
              };
              source.connect(scriptProcessor);
              scriptProcessor.connect(inputCtx.destination);
            },
            onmessage: async (msg: LiveServerMessage) => {
              const base64Audio = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
              if (base64Audio && outputAudioContextRef.current) {
                const ctx = outputAudioContextRef.current;
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
                const source = ctx.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(outputNode);
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += audioBuffer.duration;
              }
            },
            onclose: () => { setIsLiveConnected(false); setIsConnecting(false); },
            onerror: (err) => { console.error(err); setIsLiveConnected(false); setIsConnecting(false); stopLiveSession(); }
          }
        });
        liveSessionRef.current = sessionPromise;
      } catch (liveError) {
        console.warn("Live API not available, using fallback", liveError);
        alert("Live voice API is not available in this version. Please use the Chat tab for text-based conversations.");
        setIsConnecting(false);
      }
      liveSessionRef.current = sessionPromise;
    } catch (error) {
      console.error(error);
      setIsConnecting(false);
      alert("Connection failed.");
    }
  };

  const stopLiveSession = () => {
    inputAudioContextRef.current?.close();
    outputAudioContextRef.current?.close();
    sourcesRef.current.forEach(s => s.stop());
    setIsLiveConnected(false);
    setIsConnecting(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[380px] h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 animate-in slide-in-from-bottom-10 duration-300">
          {/* Header */}
          <div className="bg-slate-900 text-white p-4 flex items-center justify-between shrink-0 relative">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="font-bold">AI Assistant</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="flex gap-1 bg-slate-800 rounded-lg p-1 mr-2">
                    <button 
                        onClick={() => { stopLiveSession(); setActiveTab('chat'); }}
                        className={`px-3 py-1 text-xs rounded-md transition-colors ${activeTab === 'chat' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
                    >Chat</button>
                    <button 
                        onClick={() => { setActiveTab('voice'); }}
                        className={`px-3 py-1 text-xs rounded-md transition-colors ${activeTab === 'voice' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
                    >Voice</button>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                </button>
            </div>
          </div>

           {/* TTS Settings Bar */}
           {activeTab === 'chat' && (
             <div className="bg-slate-100 border-b border-slate-200 px-4 py-2 flex items-center justify-between text-xs text-slate-600">
                <button 
                  onClick={() => { setIsSpeakingEnabled(!isSpeakingEnabled); if(!isSpeakingEnabled) initTTSAudioContext(); }}
                  className={`flex items-center gap-1 hover:text-blue-600 ${isSpeakingEnabled ? 'text-blue-600 font-bold' : ''}`}
                >
                  {isSpeakingEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                  <span>{isSpeakingEnabled ? 'TTS On' : 'TTS Off'}</span>
                </button>
                
                {isSpeakingEnabled && (
                  <div className="relative">
                    <button onClick={() => setShowVoiceSettings(!showVoiceSettings)} className="flex items-center gap-1 hover:text-blue-600">
                       <Settings size={14} />
                       <span className="max-w-[100px] truncate">{selectedVoice}</span>
                    </button>
                    {showVoiceSettings && (
                      <div className="absolute right-0 top-6 w-32 bg-white border border-slate-200 rounded-lg shadow-xl max-h-40 overflow-y-auto z-50">
                        {GEMINI_VOICES.map(voice => (
                          <button key={voice} onClick={() => { setSelectedVoice(voice); setShowVoiceSettings(false); }} className="w-full text-left px-3 py-2 hover:bg-blue-50 truncate">
                            {voice}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
             </div>
           )}

          {/* Body */}
          <div className="flex-1 bg-slate-50 overflow-hidden relative">
            
            {/* Chat Tab */}
            {activeTab === 'chat' && (
              <div className="h-full flex flex-col">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-2xl text-sm relative group ${
                        msg.role === 'user' 
                          ? 'bg-blue-600 text-white rounded-br-none' 
                          : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none shadow-sm'
                      }`}>
                        
                        {/* Display Attachment if present */}
                        {msg.attachment && (
                            <div className={`mb-2 p-2 rounded bg-black/10 ${msg.role === 'user' ? 'border border-white/20' : ''}`}>
                                {msg.attachment.preview ? (
                                    <img src={msg.attachment.preview} alt="uploaded" className="max-h-32 rounded object-cover" />
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <Paperclip size={16} />
                                        <span className="truncate text-xs max-w-[150px]">{msg.attachment.name}</span>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="mb-1 whitespace-pre-wrap">{msg.text}</div>
                        
                        {/* Translation Display */}
                        {msg.showTranslation && msg.translation && (
                          <div className={`mt-2 pt-2 border-t text-xs ${msg.role === 'user' ? 'border-blue-500/50 text-blue-100' : 'border-slate-100 text-slate-500'}`}>
                             <div className="font-bold mb-0.5 text-[10px] opacity-70">TRANSLATION</div>
                             {msg.translation}
                          </div>
                        )}

                        {/* Actions Row */}
                         <div className={`flex items-center gap-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity justify-end`}>
                            <button onClick={() => translateMessage(i)} className="p-1 rounded hover:bg-black/10 transition-colors" title="Translate">
                                <Languages size={12} className={msg.role === 'user' ? 'text-blue-100' : 'text-slate-400'} />
                            </button>
                            {msg.role === 'model' && (
                                <button onClick={() => playTTS(msg.translation && msg.showTranslation ? msg.translation : msg.text)} disabled={isPlayingTTS} className="p-1 rounded hover:bg-black/10 transition-colors">
                                    {isPlayingTTS ? <Loader2 size={12} className="animate-spin text-blue-500"/> : <Volume2 size={12} className="text-slate-400" />}
                                </button>
                            )}
                         </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Uploading Indicator */}
                  {isUploading && (
                      <div className="flex justify-end">
                        <div className="bg-blue-600/80 text-white p-3 rounded-2xl rounded-br-none flex items-center gap-2 text-xs">
                            <Loader2 size={14} className="animate-spin" />
                            Uploading media...
                        </div>
                      </div>
                  )}

                  {isThinking && !isUploading && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2">
                        <Loader2 size={16} className="animate-spin text-blue-600" />
                        <span className="text-xs text-slate-400">Thinking...</span>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-3 bg-white border-t border-slate-100 relative">
                  {/* File Preview Bar */}
                  {selectedFile && (
                      <div className="absolute bottom-full left-0 right-0 bg-slate-50 border-t border-slate-200 p-2 flex items-center justify-between animate-in slide-in-from-bottom-2">
                          <div className="flex items-center gap-2 overflow-hidden">
                              {filePreview ? (
                                  <img src={filePreview} alt="preview" className="w-8 h-8 rounded object-cover border border-slate-200" />
                              ) : (
                                  <div className="w-8 h-8 rounded bg-slate-200 flex items-center justify-center text-slate-500">
                                      {getFileTypeIcon(selectedFile.type)}
                                  </div>
                              )}
                              <div className="text-xs truncate max-w-[200px] text-slate-700">
                                  <span className="font-bold block">{selectedFile.name}</span>
                                  <span className="text-slate-400">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>
                              </div>
                          </div>
                          <button onClick={clearFile} className="p-1 hover:bg-slate-200 rounded-full text-slate-500">
                              <X size={16} />
                          </button>
                      </div>
                  )}

                  {/* Input Controls */}
                  <div className="flex gap-2 items-end">
                      <div className="flex-1 bg-slate-100 border-none rounded-xl flex items-center pl-2 pr-4 py-2 relative group">
                          {/* Hidden File Input */}
                          <input 
                            type="file" 
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*,video/*,audio/*,.pdf,.txt"
                            onChange={handleFileSelect}
                          />
                          
                          {/* Upload Trigger Button */}
                          <button 
                            onClick={() => fileInputRef.current?.click()}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-200 rounded-full transition-colors mr-1"
                            title="Upload File"
                          >
                              <Paperclip size={18} />
                          </button>
                          
                          {/* File Info Tooltip */}
                          <div className="absolute bottom-full left-0 mb-2 w-64 bg-slate-800 text-white text-xs p-3 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-10">
                              <strong>Supported Files:</strong> Images, Videos, Audio, PDF, Text.<br/>
                              <strong>Max Size:</strong> {MAX_FILE_SIZE_MB} MB.
                              {/* Arrow */}
                              <div className="absolute left-4 top-full border-4 border-transparent border-t-slate-800"></div>
                          </div>

                          <textarea 
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={(e) => {
                                if(e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSendMessage();
                                }
                            }}
                            placeholder={selectedFile ? "Add a caption..." : "Type a message..."}
                            className="flex-1 bg-transparent border-none focus:outline-none text-sm max-h-24 resize-none py-1"
                            rows={1}
                          />
                      </div>
                      <button 
                        onClick={handleSendMessage}
                        disabled={!inputText.trim() && !selectedFile}
                        className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send size={18} />
                      </button>
                  </div>
                  <div className="text-[10px] text-slate-400 text-center mt-1">
                      Supported: JPG, PNG, MP4, MP3, PDF, TXT (Max 20MB)
                  </div>
                </div>
              </div>
            )}

            {/* Voice Tab */}
            {activeTab === 'voice' && (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-slate-900 to-slate-800 text-white">
                 {/* ... existing voice UI ... */}
                <div className="mb-8 relative">
                  <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isLiveConnected ? 'bg-red-500 shadow-[0_0_50px_rgba(239,68,68,0.4)]' : 'bg-slate-700'
                  }`}>
                    {isConnecting ? <Loader2 size={48} className="animate-spin"/> : <Mic size={48} className={isLiveConnected ? 'animate-pulse' : ''} />}
                  </div>
                  {isLiveConnected && <div className="absolute inset-0 rounded-full border-4 border-red-400/30 animate-ping"></div>}
                </div>
                <h3 className="text-xl font-bold mb-2">{isConnecting ? 'Connecting...' : isLiveConnected ? 'Listening...' : 'Start Conversation'}</h3>
                <p className="text-slate-400 text-sm mb-8 max-w-[200px]">
                    {isLiveConnected ? 'Speak naturally. The AI will respond.' : 'Practice your Japanese pronunciation.'}
                </p>
                {!isLiveConnected && !isConnecting ? (
                  <button onClick={startLiveSession} className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold shadow-lg flex items-center gap-2 transition-all hover:scale-105">
                    <Mic size={20} /> Start Live Session
                  </button>
                ) : (
                  <button onClick={stopLiveSession} className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-full font-bold shadow-lg flex items-center gap-2 transition-all">
                    <StopCircle size={20} /> End Session
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          isOpen ? 'bg-slate-700 rotate-90' : 'bg-blue-600 hover:bg-blue-500'
        }`}
      >
        {isOpen ? <X className="text-white" /> : <MessageSquare className="text-white" />}
      </button>
    </div>
  );
};

export default ChatWidget;
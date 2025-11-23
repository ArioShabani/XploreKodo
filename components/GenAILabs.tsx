import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Video, 
  MapPin, 
  Search, 
  Upload, 
  Loader2, 
  AlertCircle,
  Play,
  Wand2,
  Film,
  FileText
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { ai } from '../lib/ai';
import { fileToBase64 } from '../utils/file';

interface GenAILabsProps {
  onClose: () => void;
}

type Tab = 'analysis' | 'image-edit' | 'video-gen' | 'grounding';
const MAX_SIZE_MB = 20;

const GenAILabs: React.FC<GenAILabsProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<Tab>('analysis');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Inputs
  const [prompt, setPrompt] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  
  // Veo Specific
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [hasApiKey, setHasApiKey] = useState(false);
  
  // Grounding Specific
  const [groundingType, setGroundingType] = useState<'search' | 'maps'>('search');

  useEffect(() => {
    if (activeTab === 'video-gen') {
      checkApiKey();
    }
  }, [activeTab]);

  const checkApiKey = async () => {
    if (window.aistudio && window.aistudio.hasSelectedApiKey) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      setHasApiKey(hasKey);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
          setError(`File too large. Max size is ${MAX_SIZE_MB}MB.`);
          return;
      }
      setSelectedFile(file);
      setError(null);
      
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
         setFilePreview(URL.createObjectURL(file));
      } else {
         setFilePreview(null);
      }
      setResult(null);
    }
  };

  // ... (Methods runAnalysis, runImageEdit, runVideoGen, runGrounding remain largely the same, just adding safeguards) ...
  const runAnalysis = async () => {
    if (!selectedFile) return;
    setIsLoading(true);
    setError(null);
    try {
      const base64Data = await fileToBase64(selectedFile);
      const mimeType = selectedFile.type;
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: {
          parts: [
            { inlineData: { mimeType, data: base64Data } },
            { text: prompt || "Analyze this media in detail." }
          ]
        }
      });
      setResult({ type: 'text', content: response.text });
    } catch (err) {
      console.error(err);
      setError("Analysis failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const runImageEdit = async () => {
    if (!selectedFile || !prompt) return;
    setIsLoading(true);
    setError(null);
    try {
      const base64Data = await fileToBase64(selectedFile);
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { mimeType: selectedFile.type, data: base64Data } },
            { text: prompt }
          ]
        }
      });
      let imageUrl = null;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
           if (part.inlineData) {
             imageUrl = `data:image/png;base64,${part.inlineData.data}`;
             break;
           }
        }
      }
      if (imageUrl) {
        setResult({ type: 'image', content: imageUrl });
      } else {
        setError("No image generated.");
      }
    } catch (err) {
      console.error(err);
      setError("Image generation failed.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const runVideoGen = async () => {
    if (!hasApiKey) {
        await window.aistudio.openSelectKey();
        await checkApiKey();
        const key = await window.aistudio.hasSelectedApiKey();
        if(!key) return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const veoAi = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let operation;
      const config = {
        numberOfVideos: 1,
        resolution: '1080p',
        aspectRatio: aspectRatio
      };
      if (selectedFile) {
        const base64Data = await fileToBase64(selectedFile);
        operation = await veoAi.models.generateVideos({
          model: 'veo-3.1-fast-generate-preview',
          prompt: prompt || "Animate this image",
          image: { imageBytes: base64Data, mimeType: selectedFile.type },
          config
        });
      } else {
        operation = await veoAi.models.generateVideos({
          model: 'veo-3.1-fast-generate-preview',
          prompt: prompt,
          config
        });
      }
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await veoAi.operations.getVideosOperation({ operation });
      }
      const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (videoUri) {
        const vidResponse = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
        const vidBlob = await vidResponse.blob();
        const vidUrl = URL.createObjectURL(vidBlob);
        setResult({ type: 'video', content: vidUrl });
      } else {
        setError("Video generation failed.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Video generation failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const runGrounding = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setError(null);
    try {
        let tools: any[] = [];
        let toolConfig: any = {};
        if (groundingType === 'search') {
            tools = [{ googleSearch: {} }];
        } else {
            tools = [{ googleMaps: {} }];
            try {
                 const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
                    navigator.geolocation.getCurrentPosition(resolve, reject);
                 });
                 toolConfig = {
                    retrievalConfig: {
                        latLng: { latitude: pos.coords.latitude, longitude: pos.coords.longitude }
                    }
                 };
            } catch (e) { console.warn("Location denied"); }
        }
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { tools, toolConfig: Object.keys(toolConfig).length > 0 ? toolConfig : undefined }
        });
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        setResult({ type: 'grounding', content: response.text, chunks: groundingChunks });
    } catch (err) {
        console.error(err);
        setError("Search failed.");
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    setResult(null); setError(null); setIsLoading(false); setSelectedFile(null); setFilePreview(null);
  };

  return (
    <div className="fixed inset-0 z-[110] bg-white flex flex-col animate-in slide-in-from-bottom-5 duration-300">
      {/* Header */}
      <div className="border-b border-slate-200 p-4 flex items-center justify-between bg-slate-900 text-white">
        <div className="flex items-center gap-2">
          <Sparkles className="text-blue-400" />
          <span className="font-bold text-lg">XploreKōdo GenAI Labs</span>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
          <span className="sr-only">Close</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-slate-50 border-r border-slate-200 p-4 flex flex-col gap-2 shrink-0">
          <button onClick={() => { setActiveTab('analysis'); handleReset(); }} className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${activeTab === 'analysis' ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:bg-white'}`}>
            <Search size={20} /> Vision Analysis
          </button>
          <button onClick={() => { setActiveTab('image-edit'); handleReset(); }} className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${activeTab === 'image-edit' ? 'bg-purple-100 text-purple-700' : 'text-slate-600 hover:bg-white'}`}>
            <Wand2 size={20} /> Image Studio
          </button>
          <button onClick={() => { setActiveTab('video-gen'); handleReset(); }} className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${activeTab === 'video-gen' ? 'bg-pink-100 text-pink-700' : 'text-slate-600 hover:bg-white'}`}>
            <Film size={20} /> Video Studio
          </button>
          <button onClick={() => { setActiveTab('grounding'); handleReset(); }} className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${activeTab === 'grounding' ? 'bg-green-100 text-green-700' : 'text-slate-600 hover:bg-white'}`}>
            <MapPin size={20} /> Smart Search
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 overflow-y-auto bg-white">
          <div className="max-w-3xl mx-auto">
            
            {/* ---------------- ANALYSIS TAB ---------------- */}
            {activeTab === 'analysis' && (
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-6">
                  <h2 className="font-bold text-blue-900 mb-1">Vision & Analysis</h2>
                  <p className="text-sm text-blue-700">Upload an image or video to analyze it using Gemini 3 Pro.</p>
                </div>
                
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer relative group">
                    <input 
                        type="file" 
                        accept="image/*,video/*"
                        onChange={handleFileSelect}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {filePreview ? (
                       selectedFile?.type.startsWith('video') ? (
                           <div className="flex flex-col items-center">
                               <Video size={48} className="text-slate-400 mb-2" />
                               <p className="font-medium">{selectedFile.name}</p>
                           </div>
                       ) : (
                           <img src={filePreview} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-md" />
                       )
                    ) : (
                        <div className="flex flex-col items-center gap-2 text-slate-400">
                            <Upload size={40} className="group-hover:scale-110 transition-transform" />
                            <p className="font-medium">Click to upload image or video</p>
                            <div className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded">
                                Supported: JPG, PNG, MP4, MOV (Max {MAX_SIZE_MB}MB)
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex gap-2">
                    <input 
                        type="text" 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="What should I look for?"
                        className="flex-1 p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button 
                        onClick={runAnalysis}
                        disabled={isLoading || !selectedFile}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
                    >
                        {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                        Analyze
                    </button>
                </div>
              </div>
            )}

            {/* ---------------- IMAGE EDIT TAB ---------------- */}
            {activeTab === 'image-edit' && (
              <div className="space-y-6">
                 <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 mb-6">
                  <h2 className="font-bold text-purple-900 mb-1">Nano Banana Image Editor</h2>
                  <p className="text-sm text-purple-700">Upload a photo and use text prompts to edit it.</p>
                </div>

                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center relative">
                    <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {filePreview ? (
                        <img src={filePreview} alt="Original" className="max-h-64 mx-auto rounded-lg" />
                    ) : (
                        <div className="flex flex-col items-center gap-2 text-slate-400">
                            <ImageIcon size={40} />
                            <p>Upload image (JPG/PNG, Max {MAX_SIZE_MB}MB)</p>
                        </div>
                    )}
                </div>

                <div className="flex gap-2">
                    <input 
                        type="text" 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe your edit (e.g., 'Make it snowy')"
                        className="flex-1 p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <button 
                        onClick={runImageEdit}
                        disabled={isLoading || !selectedFile || !prompt}
                        className="bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2"
                    >
                        {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 size={18} />}
                        Generate
                    </button>
                </div>
              </div>
            )}

            {/* ---------------- VIDEO GEN TAB ---------------- */}
            {activeTab === 'video-gen' && (
              <div className="space-y-6">
                <div className="bg-pink-50 p-4 rounded-lg border border-pink-100 mb-6">
                  <h2 className="font-bold text-pink-900 mb-1">Veo Video Studio</h2>
                  <p className="text-sm text-pink-700">Generate videos from text or animate images using Veo 3.1.</p>
                </div>

                {!hasApiKey ? (
                    <div className="text-center py-10">
                        <p className="mb-4 text-slate-600">To use Veo, you must select a paid API key.</p>
                        <button onClick={() => checkApiKey().then(() => { if(!hasApiKey) window.aistudio.openSelectKey() })} className="bg-pink-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-pink-700">
                            Select API Key
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center relative">
                            <input 
                                type="file" 
                                accept="image/*"
                                onChange={handleFileSelect}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                             {filePreview ? (
                                <div className="relative inline-block">
                                    <img src={filePreview} alt="Reference" className="max-h-48 rounded-lg" />
                                    <button onClick={() => { setSelectedFile(null); setFilePreview(null); }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"><span className="sr-only">Remove</span><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center gap-2 text-slate-400">
                                    <Upload size={40} />
                                    <p>Upload optional reference image (Max {MAX_SIZE_MB}MB)</p>
                                </div>
                            )}
                        </div>
                        {/* Controls ... */}
                        <div className="flex gap-4">
                            <select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value as any)} className="p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500">
                                <option value="16:9">Landscape (16:9)</option>
                                <option value="9:16">Portrait (9:16)</option>
                            </select>
                            <input type="text" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe the video..." className="flex-1 p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" />
                        </div>
                        <button onClick={runVideoGen} disabled={isLoading || (!prompt && !selectedFile)} className="w-full bg-pink-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-pink-700 disabled:opacity-50 flex items-center justify-center gap-2">
                            {isLoading ? <Loader2 className="animate-spin" /> : <Play size={18} />}
                            Generate Video
                        </button>
                    </>
                )}
              </div>
            )}

            {/* ---------------- GROUNDING TAB ---------------- */}
            {activeTab === 'grounding' && (
              <div className="space-y-6">
                 <div className="bg-green-50 p-4 rounded-lg border border-green-100 mb-6">
                  <h2 className="font-bold text-green-900 mb-1">Smart Search & Maps</h2>
                  <p className="text-sm text-green-700">Get real-time data from Google Search and Maps.</p>
                </div>
                {/* Controls ... */}
                 <div className="flex gap-4 mb-4">
                    <button onClick={() => setGroundingType('search')} className={`flex-1 py-2 rounded-lg font-medium border ${groundingType === 'search' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-slate-600 border-slate-200'}`}>Google Search</button>
                    <button onClick={() => setGroundingType('maps')} className={`flex-1 py-2 rounded-lg font-medium border ${groundingType === 'maps' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-slate-600 border-slate-200'}`}>Google Maps</button>
                </div>
                <div className="flex gap-2">
                    <input type="text" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={groundingType === 'search' ? "Search query..." : "Find places near me..."} className="flex-1 p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                    <button onClick={runGrounding} disabled={isLoading || !prompt} className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 disabled:opacity-50 flex items-center gap-2">
                        {isLoading ? <Loader2 className="animate-spin" /> : <Search size={18} />}
                        Search
                    </button>
                </div>
              </div>
            )}

            {/* ---------------- RESULTS DISPLAY ---------------- */}
            {error && <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-lg flex items-start gap-2"><AlertCircle className="shrink-0 mt-0.5" size={18} /><span>{error}</span></div>}
            {result && (
                <div className="mt-8 border-t border-slate-200 pt-8 animate-in fade-in">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Sparkles size={18} className="text-yellow-500" /> AI Result</h3>
                    {result.type === 'text' && <div className="prose prose-slate max-w-none p-4 bg-slate-50 rounded-lg">{result.content}</div>}
                    {result.type === 'image' && <div className="rounded-xl overflow-hidden shadow-lg border border-slate-100"><img src={result.content} alt="Generated" className="w-full" /></div>}
                    {result.type === 'video' && <div className="rounded-xl overflow-hidden shadow-lg bg-black"><video src={result.content} controls autoPlay loop className="w-full" /></div>}
                    {result.type === 'grounding' && (
                        <div className="space-y-4">
                            <div className="prose prose-slate max-w-none p-4 bg-slate-50 rounded-lg text-sm">{result.content}</div>
                            {result.chunks && result.chunks.length > 0 && (
                                <div className="grid gap-2">
                                    <p className="font-bold text-xs uppercase tracking-wider text-slate-500">Sources</p>
                                    {result.chunks.map((chunk: any, idx: number) => {
                                        if (chunk.web) {
                                            return <a key={idx} href={chunk.web.uri} target="_blank" rel="noreferrer" className="block p-3 bg-white border border-slate-200 rounded hover:border-blue-500 transition-colors"><div className="font-medium text-blue-600 truncate">{chunk.web.title}</div><div className="text-xs text-slate-400 truncate">{chunk.web.uri}</div></a>;
                                        } else if (chunk.maps) {
                                             return <div key={idx} className="p-3 bg-white border border-slate-200 rounded"><div className="font-medium">{chunk.maps.title}</div><div className="text-xs text-slate-500">{chunk.maps.uri}</div></div>
                                        }
                                        return null;
                                    })}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default GenAILabs;
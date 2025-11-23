import React, { useRef, useEffect, useState } from 'react';
import { X, Camera, CameraOff, Loader2, Sparkles } from 'lucide-react';
import { ai } from '../lib/ai';

interface ARObjectRecognitionProps {
  onClose: () => void;
}

const ARObjectRecognition: React.FC<ARObjectRecognitionProps> = ({ onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [recognizedObjects, setRecognizedObjects] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      // Request camera permission
      const permissionStatus = await navigator.permissions.query({ name: 'camera' as PermissionName });
      if (permissionStatus.state === 'denied') {
        setError('Camera permission is denied. Please enable it in your browser settings.');
        return;
      }
    } catch (e) {
      // Permissions API not supported, continue anyway
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment', // Use back camera if available
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsStreaming(true);
        setError(null);
      }
    } catch (err: any) {
      console.error('Camera error:', err);
      setError(err.message || 'Failed to access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsStreaming(false);
    setRecognizedObjects([]);
  };

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        throw new Error('Could not get canvas context');
      }

      // Set canvas size to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Draw current video frame to canvas
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Convert canvas to base64
      const base64Image = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];

      // Send to AI for object recognition
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          {
            text: 'Identify all objects visible in this image. List them in Japanese with English translations. Format: "Object (Japanese) - Translation". Be concise, list 5-10 main objects.'
          }
        ],
        config: {
          systemInstruction: 'You are an AR object recognition system. Identify objects and provide Japanese vocabulary for language learning.'
        }
      });

      const text = response.text || '';
      const objects = text.split('\n')
        .filter(line => line.trim() && line.includes('-'))
        .map(line => line.trim())
        .slice(0, 10);

      setRecognizedObjects(objects);
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError('Failed to analyze image. Please try again.');
      // Fallback: show dummy data
      setRecognizedObjects([
        '本 (hon) - Book',
        '机 (tsukue) - Desk',
        '椅子 (isu) - Chair',
        '窓 (mado) - Window',
        'ドア (doa) - Door'
      ]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] bg-black flex flex-col">
      {/* Header */}
      <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Camera size={24} />
          <div>
            <h2 className="text-xl font-bold">AR Object Recognition</h2>
            <p className="text-xs text-slate-400">Point camera at objects to learn Japanese vocabulary</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative flex flex-col lg:flex-row">
        {/* Camera View */}
        <div className="flex-1 relative bg-black">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          <canvas ref={canvasRef} className="hidden" />
          
          {/* Overlay Controls */}
          <div className="absolute bottom-4 left-4 right-4 flex gap-3">
            {!isStreaming ? (
              <button
                onClick={startCamera}
                className="flex-1 py-3 px-6 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-500 transition-colors flex items-center justify-center gap-2"
              >
                <Camera size={20} />
                Start Camera
              </button>
            ) : (
              <>
                <button
                  onClick={captureAndAnalyze}
                  disabled={isAnalyzing}
                  className="flex-1 py-3 px-6 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-500 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Recognize Objects
                    </>
                  )}
                </button>
                <button
                  onClick={stopCamera}
                  className="py-3 px-6 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-500 transition-colors flex items-center justify-center gap-2"
                >
                  <CameraOff size={20} />
                  Stop
                </button>
              </>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="absolute top-4 left-4 right-4 bg-red-500 text-white p-3 rounded-lg">
              {error}
            </div>
          )}
        </div>

        {/* Recognition Results Panel */}
        <div className="w-full lg:w-96 bg-slate-900 text-white p-6 overflow-y-auto">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Sparkles size={20} className="text-cyan-400" />
            Recognized Objects
          </h3>
          
          {recognizedObjects.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <Camera size={48} className="mx-auto mb-4 text-slate-600" />
              <p>Start camera and click "Recognize Objects"</p>
              <p className="text-sm mt-2">Point at objects to learn Japanese vocabulary</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recognizedObjects.map((obj, index) => (
                <div
                  key={index}
                  className="bg-slate-800 p-4 rounded-lg border border-slate-700 hover:border-cyan-500 transition-colors"
                >
                  <div className="font-semibold text-lg">{obj.split('-')[0]?.trim()}</div>
                  <div className="text-sm text-slate-400 mt-1">{obj.split('-')[1]?.trim()}</div>
                </div>
              ))}
            </div>
          )}

          {/* Instructions */}
          <div className="mt-6 p-4 bg-slate-800 rounded-lg border border-slate-700">
            <h4 className="font-semibold mb-2 text-sm">💡 How to use:</h4>
            <ol className="text-xs text-slate-400 space-y-1 list-decimal list-inside">
              <li>Click "Start Camera" and allow camera access</li>
              <li>Point camera at objects</li>
              <li>Click "Recognize Objects" to identify them</li>
              <li>Learn Japanese vocabulary for each object</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARObjectRecognition;


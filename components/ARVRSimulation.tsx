import React, { useState, useRef, useEffect } from 'react';
import { X, RotateCcw, Play, Pause } from 'lucide-react';

interface ARVRSimulationProps {
  feature: string;
  onClose: () => void;
}

const ARVRSimulation: React.FC<ARVRSimulationProps> = ({ feature, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Simple 3D simulation using 2D canvas
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw a simple 3D scene based on feature
      if (feature.includes('Language')) {
        drawLanguageScene(ctx, canvas, step);
      } else if (feature.includes('Caregiving')) {
        drawCaregivingScene(ctx, canvas, step);
      } else if (feature.includes('Food Service')) {
        drawFoodServiceScene(ctx, canvas, step);
      } else if (feature.includes('Interview')) {
        drawInterviewScene(ctx, canvas, step);
      }
    };

    draw();
  }, [feature, step]);

  const drawLanguageScene = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, step: number) => {
    // Draw Japanese characters floating
    const chars = ['あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け', 'こ'];
    chars.forEach((char, i) => {
      const x = (canvas.width / chars.length) * i + 50;
      const y = canvas.height / 2 + Math.sin((step + i) * 0.1) * 30;
      ctx.font = '48px serif';
      ctx.fillStyle = `hsl(${(step * 2 + i * 30) % 360}, 70%, 60%)`;
      ctx.fillText(char, x, y);
    });
  };

  const drawCaregivingScene = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, step: number) => {
    // Draw a simple patient care scene
    ctx.fillStyle = '#4a90e2';
    ctx.fillRect(canvas.width / 2 - 50, canvas.height / 2 - 100, 100, 150);
    
    // Draw thermometer
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 + 80, canvas.height / 2 - 50);
    ctx.lineTo(canvas.width / 2 + 80, canvas.height / 2 + 50);
    ctx.stroke();
    
    // Animate
    ctx.fillStyle = `rgba(231, 76, 60, ${0.5 + Math.sin(step * 0.2) * 0.3})`;
    ctx.fillRect(canvas.width / 2 + 75, canvas.height / 2 - 50, 10, 100);
  };

  const drawFoodServiceScene = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, step: number) => {
    // Draw a restaurant scene
    ctx.fillStyle = '#8b4513';
    ctx.fillRect(50, canvas.height / 2, canvas.width - 100, 20);
    
    // Draw plates
    for (let i = 0; i < 3; i++) {
      const x = 100 + i * 150;
      const y = canvas.height / 2 - 30 + Math.sin((step + i) * 0.15) * 10;
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.fillStyle = '#ecf0f1';
      ctx.fill();
      ctx.strokeStyle = '#34495e';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  const drawInterviewScene = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, step: number) => {
    // Draw interview scenario
    ctx.fillStyle = '#34495e';
    ctx.fillRect(50, 50, 150, 200);
    ctx.fillRect(canvas.width - 200, 50, 150, 200);
    
    // Draw speech bubbles
    ctx.fillStyle = '#ecf0f1';
    ctx.beginPath();
    ctx.ellipse(125, 150, 40, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(canvas.width - 125, 150, 40, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Animate
    if (step % 60 < 30) {
      ctx.fillStyle = '#3498db';
      ctx.fillRect(70, 130, 30, 10);
    } else {
      ctx.fillStyle = '#2ecc71';
      ctx.fillRect(canvas.width - 100, 130, 30, 10);
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setStep(prev => prev + 1);
    }, 50);
    
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="fixed inset-0 z-[120] bg-black/90 flex items-center justify-center">
      <div className="bg-slate-900 rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-white">{feature} Simulation</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button
              onClick={() => setStep(0)}
              className="p-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600"
            >
              <RotateCcw size={20} />
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-500"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        
        <div className="flex-1 bg-slate-950 rounded-lg overflow-hidden relative">
          <canvas
            ref={canvasRef}
            width={800}
            height={600}
            className="w-full h-full"
            style={{ imageRendering: 'pixelated' }}
          />
          <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg text-sm">
            Step: {step} | {isPlaying ? 'Playing' : 'Paused'}
          </div>
        </div>
        
        <div className="mt-4 text-slate-400 text-sm">
          <p>This is an interactive simulation. Use the controls to play, pause, or reset the scene.</p>
        </div>
      </div>
    </div>
  );
};

export default ARVRSimulation;


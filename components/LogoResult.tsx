import React from 'react';
import { GeneratedImage } from '../types';

interface LogoResultProps {
  image: GeneratedImage;
  onReset: () => void;
}

export const LogoResult: React.FC<LogoResultProps> = ({ image, onReset }) => {
  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = `data:${image.mimeType};base64,${image.base64}`;
    link.download = `logomotion-design-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 shadow-2xl relative overflow-hidden">
         {/* Background Glow */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />

        <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
            {/* Image Display */}
            <div className="w-full md:w-1/2 relative group perspective-1000">
                <div className="aspect-square w-full rounded-xl overflow-hidden border-2 border-slate-700 bg-slate-950 shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:rotate-y-2">
                    <img
                        src={`data:${image.mimeType};base64,${image.base64}`}
                        alt={image.prompt}
                        className="w-full h-full object-contain p-8"
                    />
                </div>
            </div>

            {/* Controls */}
            <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
                <div>
                    <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-4">
                        Generation Successful
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-3">Your Logo is Ready!</h2>
                    <p className="text-slate-400 text-sm leading-relaxed mb-2">
                       Based on your description:
                    </p>
                    <p className="text-slate-300 italic text-sm border-l-2 border-indigo-500 pl-4 py-1 bg-slate-800/30 rounded-r-lg">
                        "{image.prompt}"
                    </p>
                </div>

                <div className="space-y-4 pt-4">
                    <button
                        onClick={downloadImage}
                        className="w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                        Download High-Res Image
                    </button>

                    <button
                        onClick={onReset}
                        className="w-full py-4 rounded-xl font-semibold text-slate-400 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:text-white transition-all"
                    >
                        Design Another Logo
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
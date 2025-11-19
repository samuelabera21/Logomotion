import React, { useState } from 'react';
import { Spinner } from './ui/Spinner';

interface LogoDesignerProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
}

export const LogoDesigner: React.FC<LogoDesignerProps> = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900 rounded-2xl border border-slate-800 p-6 md:p-8 shadow-xl relative overflow-hidden">
       {/* Decorative background gradient */}
       <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
       
      <div className="relative z-10">
        <h2 className="text-2xl font-bold text-white mb-2">Describe your Brand</h2>
        <p className="text-slate-400 mb-6">
          Tell us about your company, style preferences, and colors. Our AI will design a professional logo for you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
              Logo Description
            </label>
            <textarea
              id="prompt"
              rows={4}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
              placeholder="e.g., A futuristic geometric fox head, minimalist style, orange and dark grey colors, tech startup vibes..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isGenerating}
            />
          </div>

          <button
            type="submit"
            disabled={!prompt.trim() || isGenerating}
            className={`
              w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-300
              ${!prompt.trim() || isGenerating 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] active:scale-[0.99]'}
            `}
          >
            {isGenerating ? (
              <>
                <Spinner size="sm" />
                <span>Designing Logo...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436A6.753 6.753 0 019.75 22.5a.75.75 0 01-.75-.75v-4.131A15.838 15.838 0 016.382 15H2.25a.75.75 0 01-.75-.75 6.75 6.75 0 017.815-6.666zM15 6.75a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" clipRule="evenodd" />
                  <path d="M5.26 17.242a.75.75 0 10-.897-1.203 5.243 5.243 0 00-2.05 5.022.75.75 0 00.625.627 5.243 5.243 0 002.322-4.446z" />
                </svg>
                <span>Generate Logo</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
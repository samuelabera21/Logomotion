import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { LogoDesigner } from './components/LogoDesigner';
import { LogoResult } from './components/LogoResult';
import { AppState, GeneratedImage } from './types';
import { generateLogoImage } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateLogo = useCallback(async (prompt: string) => {
    setAppState(AppState.GENERATING);
    setError(null);
    try {
      const image = await generateLogoImage(prompt);
      setGeneratedImage(image);
      setAppState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate logo. Please try again.");
      setAppState(AppState.IDLE);
    }
  }, []);

  const handleReset = useCallback(() => {
    setAppState(AppState.IDLE);
    setGeneratedImage(null);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col items-center justify-center">
        
        <div className="w-full">
          {error && (
            <div className="w-full max-w-2xl mx-auto mb-8 bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3 text-red-400 animate-fade-in">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <p>{error}</p>
            </div>
          )}

          {/* View Switching */}
          {appState === AppState.SUCCESS && generatedImage ? (
             <LogoResult image={generatedImage} onReset={handleReset} />
          ) : (
            <div className="w-full flex justify-center">
               <LogoDesigner 
                onGenerate={handleGenerateLogo} 
                isGenerating={appState === AppState.GENERATING} 
              />
            </div>
          )}
        </div>
      </main>

      <footer className="w-full py-6 text-center text-slate-600 text-sm border-t border-slate-900">
        <p>&copy; {new Date().getFullYear()} Logomotion. Created with Google Gemini Imagen 4.0.</p>
      </footer>
    </div>
  );
};

export default App;
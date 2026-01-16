
import React from 'react';
import { AppState } from '../types';

interface TranslationDisplayProps {
  status: AppState;
  originalText: string;
  translatedText: string;
}

export const TranslationDisplay: React.FC<TranslationDisplayProps> = ({ status, originalText, translatedText }) => {
  if (status === AppState.IDLE && !originalText) return null;

  return (
    <div className="w-full space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Original Text */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 transition-all">
        <h3 className="text-xs font-bold text-yellow-400/50 uppercase tracking-widest mb-2">Original</h3>
        <p className="text-xl text-white font-medium leading-relaxed">
          {originalText || (status === AppState.LISTENING ? "..." : "Waiting for speech...")}
        </p>
      </div>

      {/* Translation Progress / Result */}
      <div className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 transition-all shadow-xl ${status === AppState.TRANSLATING ? 'animate-pulse' : ''}`}>
        <h3 className="text-xs font-bold text-yellow-400 uppercase tracking-widest mb-2">Translation</h3>
        
        {status === AppState.TRANSLATING ? (
          <div className="w-full">
            <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-400 animate-[loading_2s_infinite] w-1/3"></div>
            </div>
            <p className="text-white/40 mt-4 italic">Gemini is translating...</p>
          </div>
        ) : (
          <p className="text-2xl text-white font-bold leading-tight">
            {translatedText || (originalText ? "..." : "")}
          </p>
        )}
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};

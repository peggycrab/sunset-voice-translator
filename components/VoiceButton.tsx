
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AppState } from '../types';

interface VoiceButtonProps {
  status: AppState;
  onStartListening: () => void;
  onStopListening: () => void;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({ status, onStartListening, onStopListening }) => {
  const [isPressing, setIsPressing] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (status !== AppState.IDLE && status !== AppState.COMPLETED) return;
    
    setIsPressing(true);
    onStartListening();
  }, [status, onStartListening]);

  const handleEnd = useCallback((e: React.MouseEvent | React.TouchEvent | React.FocusEvent) => {
    if (!isPressing) return;
    setIsPressing(false);
    onStopListening();
  }, [isPressing, onStopListening]);

  // Handle global mouse up to ensure we stop if released outside
  useEffect(() => {
    if (isPressing) {
      const handleGlobalMouseUp = () => {
        setIsPressing(false);
        onStopListening();
      };
      window.addEventListener('mouseup', handleGlobalMouseUp);
      window.addEventListener('touchend', handleGlobalMouseUp);
      return () => {
        window.removeEventListener('mouseup', handleGlobalMouseUp);
        window.removeEventListener('touchend', handleGlobalMouseUp);
      };
    }
  }, [isPressing, onStopListening]);

  const getButtonContent = () => {
    switch (status) {
      case AppState.LISTENING:
        return (
          <div className="flex flex-col items-center">
            <svg className="w-12 h-12 mb-2 animate-bounce" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
            </svg>
            <span className="text-xs font-bold uppercase tracking-tighter">Listening...</span>
          </div>
        );
      case AppState.TRANSLATING:
        return (
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-black rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-black rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-black rounded-full animate-bounce"></div>
          </div>
        );
      case AppState.PLAYING:
        return (
          <div className="animate-pulse">
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center">
            <svg className="w-12 h-12 mb-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
            </svg>
            <span className="text-[10px] font-black uppercase">Hold to Speak</span>
          </div>
        );
    }
  };

  const buttonBaseClass = "w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 transform select-none active:scale-95 shadow-2xl";
  const buttonColorClass = status === AppState.LISTENING || status === AppState.PLAYING || status === AppState.TRANSLATING
    ? "bg-yellow-400 text-black animate-pulse-flame"
    : "bg-white/10 backdrop-blur-md text-white border-2 border-white/20 hover:bg-white/20";

  return (
    <div className="mt-12 flex flex-col items-center">
      <button
        onMouseDown={handleStart}
        onTouchStart={handleStart}
        onMouseUp={handleEnd}
        onTouchEnd={handleEnd}
        className={`${buttonBaseClass} ${buttonColorClass}`}
      >
        {getButtonContent()}
      </button>
      <p className="text-white/40 mt-6 text-sm font-medium">
        {status === AppState.IDLE ? "Ready when you are" : ""}
        {status === AppState.LISTENING ? "Release to Translate" : ""}
        {status === AppState.TRANSLATING ? "Thinking..." : ""}
        {status === AppState.PLAYING ? "Speaking..." : ""}
        {status === AppState.COMPLETED ? "All done! Tap again." : ""}
      </p>
    </div>
  );
};


import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-orange-600 via-red-700 to-indigo-950 flex flex-col items-center justify-center p-4 transition-all duration-1000 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-400 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500 blur-[120px] rounded-full"></div>
      </div>
      <div className="w-full max-w-lg z-10 flex flex-col h-full items-center">
        {children}
      </div>
    </div>
  );
};

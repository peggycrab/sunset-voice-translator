
import React from 'react';
import { LANGUAGES, LanguageOption } from '../types';

interface LanguageSelectorProps {
  selectedLanguage: string;
  onChange: (lang: string) => void;
  disabled: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguage, onChange, disabled }) => {
  return (
    <div className="w-full mb-8 flex flex-col items-center">
      <label className="text-yellow-100/70 text-sm font-medium mb-2 uppercase tracking-widest">Target Language</label>
      <div className="relative w-full max-w-xs">
        <select
          value={selectedLanguage}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code} className="bg-indigo-900 text-white">
              {lang.name}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-white/50">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

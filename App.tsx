
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Layout } from './components/Layout';
import { LanguageSelector } from './components/LanguageSelector';
import { VoiceButton } from './components/VoiceButton';
import { TranslationDisplay } from './components/TranslationDisplay';
import { AppState, LANGUAGES } from './types';
import { translateText, generateSpeech, decodeBase64, decodeAudioData } from './services/geminiService';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppState>(AppState.IDLE);
  const [targetLangCode, setTargetLangCode] = useState<string>(LANGUAGES[0].code);
  const [originalText, setOriginalText] = useState<string>('');
  const [translatedText, setTranslatedText] = useState<string>('');
  
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Initialize Web Speech API
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'zh-TW'; // Default source is Mandarin, can be dynamic

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setOriginalText(finalTranscript || interimTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        if (event.error !== 'no-speech') {
          setStatus(AppState.IDLE);
        }
      };
    } else {
      alert("Speech Recognition not supported in this browser. Please use Chrome.");
    }
  }, []);

  const startListening = useCallback(() => {
    if (!recognitionRef.current) return;
    
    setOriginalText('');
    setTranslatedText('');
    setStatus(AppState.LISTENING);
    
    try {
      recognitionRef.current.start();
    } catch (e) {
      console.warn("Recognition already started");
    }
  }, []);

  const stopListening = useCallback(async () => {
    if (!recognitionRef.current) return;
    
    recognitionRef.current.stop();
    
    // Slight delay to ensure final transcript is captured if any
    setTimeout(async () => {
      // If we actually have text, proceed to translate
      if (originalText.trim()) {
        await processTranslation();
      } else {
        setStatus(AppState.IDLE);
      }
    }, 500);
  }, [originalText]);

  const processTranslation = async () => {
    setStatus(AppState.TRANSLATING);
    try {
      const selectedLang = LANGUAGES.find(l => l.code === targetLangCode);
      const translated = await translateText(originalText, selectedLang?.name || "English");
      setTranslatedText(translated);
      
      // Auto trigger TTS
      await processTTS(translated);
    } catch (error) {
      console.error("Translation error", error);
      setStatus(AppState.IDLE);
    }
  };

  const processTTS = async (text: string) => {
    const selectedLang = LANGUAGES.find(l => l.code === targetLangCode);
    if (!selectedLang) return;

    try {
      const base64Audio = await generateSpeech(text, selectedLang.voice);
      
      // Play audio
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      
      const ctx = audioContextRef.current;
      const audioBytes = decodeBase64(base64Audio);
      const audioBuffer = await decodeAudioData(audioBytes, ctx);
      
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      
      source.onended = () => {
        setStatus(AppState.COMPLETED);
      };

      setStatus(AppState.PLAYING);
      source.start();
    } catch (error) {
      console.error("TTS error", error);
      setStatus(AppState.COMPLETED);
    }
  };

  return (
    <Layout>
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-black text-white tracking-tighter mb-2">FLAME<span className="text-yellow-400">VOICE</span></h1>
        <p className="text-white/60 text-sm font-medium uppercase tracking-widest">Sunset Translator</p>
      </header>

      <LanguageSelector 
        selectedLanguage={targetLangCode} 
        onChange={setTargetLangCode} 
        disabled={status !== AppState.IDLE && status !== AppState.COMPLETED}
      />

      <TranslationDisplay 
        status={status} 
        originalText={originalText} 
        translatedText={translatedText} 
      />

      <div className="mt-auto pb-12">
        <VoiceButton 
          status={status} 
          onStartListening={startListening} 
          onStopListening={stopListening} 
        />
      </div>
    </Layout>
  );
};

export default App;

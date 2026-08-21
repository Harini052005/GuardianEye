'use client';

import React, { useState, useEffect } from 'react';
import { SpeechService } from '@/lib/voice/speechService';
import { LanguageCode } from '@/types';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  X,
  Sparkles,
  Languages,
  ArrowRight,
  Bot,
  User,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: LanguageCode;
  onLangChange: (lang: LanguageCode) => void;
  onWorkflowComplete?: (result: any) => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  currentLang,
  onLangChange,
  onWorkflowComplete
}) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      SpeechService.stopListening();
      SpeechService.cancelSpeech();
      setIsListening(false);
      setIsSpeaking(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const quickPrompts = [
    { en: 'I need to see a heart specialist.', ta: 'எனக்கு இதய மருத்துவரை பார்க்க வேண்டும்', hi: 'मुझे दिल के डॉक्टर से मिलना है', te: 'నాకు గుండె వైద్యుడిని చూడాలి' },
    { en: 'Where should I go for my blood test?', ta: 'இரத்த பரிசோதனைக்கு எங்கே செல்ல வேண்டும்?', hi: 'ब्लड टेस्ट के लिए कहां जाना होगा?', te: 'బ్లడ్ టెస్ట్ కోసం ఎక్కడికి వెళ్ళాలి?' },
    { en: 'Simplify my doctor referral note.', ta: 'எனது மருத்துவக் குறிப்பை எளிமைப்படுத்தவும்.', hi: 'मेरे डॉक्टर के नोट को सरल बनाएं।', te: 'నా డాక్టర్ నోట్‌ని సరళీకరించండి.' }
  ];

  const handleStartListening = () => {
    setError(null);
    setTranscript('');
    setAiResponse('');
    setIsListening(true);

    SpeechService.startListening(
      currentLang,
      (text) => {
        setTranscript(text);
        processVoiceInput(text);
      },
      (err) => {
        setError(typeof err === 'string' ? err : 'Could not capture voice. Try quick buttons below.');
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleStopListening = () => {
    SpeechService.stopListening();
    setIsListening(false);
  };

  const processVoiceInput = async (text: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: text,
          language: currentLang,
          accessibilityMode: 'STANDARD'
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setAiResponse(data.spokenResponse);
      if (onWorkflowComplete && data.fullWorkflow) {
        onWorkflowComplete(data.fullWorkflow);
      }

      // Trigger Text-to-Speech
      setIsSpeaking(true);
      SpeechService.speak(data.spokenResponse, currentLang, () => {
        setIsSpeaking(false);
      });
    } catch (err: any) {
      setError(err.message || 'Voice processing failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePromptClick = (text: string) => {
    setTranscript(text);
    processVoiceInput(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-teal-400 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                <Bot className="w-5 h-5 text-teal-400" />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Multilingual Voice Assistant</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Speak naturally in English, Tamil, Hindi, or Telugu</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Selector Bar */}
        <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/60 mb-5">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Languages className="w-4 h-4 text-indigo-500" /> Target Language:
          </span>
          <div className="flex items-center gap-1">
            {[
              { code: 'en', label: 'English' },
              { code: 'ta', label: 'தமிழ்' },
              { code: 'hi', label: 'हिंदी' },
              { code: 'te', label: 'తెలుగు' }
            ].map(l => (
              <button
                key={l.code}
                onClick={() => onLangChange(l.code as LanguageCode)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentLang === l.code
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Center Mic Visualizer & Trigger */}
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <div className="relative mb-4">
            {/* Ripple circles if listening */}
            {isListening && (
              <>
                <div className="absolute inset-0 rounded-full bg-indigo-500/20 animate-ping" />
                <div className="absolute -inset-3 rounded-full bg-teal-500/10 animate-pulse" />
              </>
            )}

            <button
              onClick={isListening ? handleStopListening : handleStartListening}
              className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center shadow-xl transition-all active:scale-95 ${
                isListening
                  ? 'bg-rose-500 text-white ring-4 ring-rose-500/30'
                  : 'bg-gradient-to-tr from-indigo-600 via-indigo-500 to-teal-400 text-white hover:scale-105 shadow-indigo-500/30'
              }`}
            >
              {isListening ? (
                <MicOff className="w-10 h-10 animate-pulse" />
              ) : (
                <Mic className="w-10 h-10" />
              )}
            </button>
          </div>

          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            {isListening ? 'Listening... Speak now' : 'Tap Microphone to Speak'}
          </p>
          {isSpeaking && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 text-xs font-medium border border-teal-500/20 animate-pulse mt-1">
              <Volume2 className="w-3.5 h-3.5" /> Speaking Response...
            </div>
          )}
        </div>

        {/* Live Transcript & AI Output */}
        {(transcript || aiResponse || isLoading || error) && (
          <div className="space-y-3 mb-5 max-h-48 overflow-y-auto pr-1">
            {transcript && (
              <div className="bg-slate-100 dark:bg-slate-800/80 p-3 rounded-2xl flex items-start gap-2.5 text-xs">
                <User className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-500 dark:text-slate-400 block text-[10px]">YOU SAID</span>
                  <p className="text-slate-800 dark:text-slate-200 font-medium">{transcript}</p>
                </div>
              </div>
            )}

            {isLoading && (
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl flex items-center gap-3 text-xs text-indigo-600 dark:text-indigo-300">
                <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <span>Processing natural language & hospital vector RAG...</span>
              </div>
            )}

            {error && (
              <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-2xl flex items-center gap-2 text-xs text-rose-600 dark:text-rose-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {aiResponse && (
              <div className="bg-gradient-to-br from-indigo-500/10 to-teal-500/10 border border-indigo-500/20 p-3.5 rounded-2xl flex items-start gap-3 text-xs">
                <Bot className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-teal-600 dark:text-teal-400 block text-[10px] uppercase tracking-wider mb-0.5">
                    CarePath AI Answer
                  </span>
                  <p className="text-slate-900 dark:text-slate-100 font-medium leading-relaxed">{aiResponse}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quick Sample Prompts */}
        <div>
          <span className="text-[11px] font-semibold text-slate-400 block mb-2 uppercase tracking-wider">
            Quick Sample Voice Prompts
          </span>
          <div className="space-y-1.5">
            {quickPrompts.map((p, idx) => {
              const text = p[currentLang as keyof typeof p] || p.en;
              return (
                <button
                  key={idx}
                  onClick={() => handlePromptClick(text)}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 border border-slate-200/60 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center justify-between group transition-all"
                >
                  <span className="truncate pr-2">"{text}"</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

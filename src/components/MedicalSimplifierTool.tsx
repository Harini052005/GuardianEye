'use client';

import React, { useState } from 'react';
import { SpeechService } from '@/lib/voice/speechService';
import { LanguageCode } from '@/types';
import { SafetyDisclaimerBadge } from '@/components/SafetyDisclaimerBadge';
import {
  Stethoscope,
  Sparkles,
  Volume2,
  Languages,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  FileText
} from 'lucide-react';

interface MedicalSimplifierToolProps {
  currentLang: LanguageCode;
}

export const MedicalSimplifierTool: React.FC<MedicalSimplifierToolProps> = ({ currentLang }) => {
  const [inputText, setInputText] = useState('Hypertension with elevated systolic blood pressure and suspected arrhythmia.');
  const [simplifiedResult, setSimplifiedResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const sampleJargons = [
    'Hypertension with elevated systolic blood pressure.',
    'Follow-up with cardiology for arrhythmia evaluation.',
    'Hyperlipidemia requiring statin therapy and dietary sodium restriction.',
    'Acute dyspnea secondary to bronchospasm.'
  ];

  const handleSimplify = async (textToSimplify?: string) => {
    const text = textToSimplify || inputText;
    if (!text.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/simplify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await res.json();
      setSimplifiedResult(data.simplifiedResponse);
    } catch (e) {
      console.error('Failed to simplify text:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const speakResult = () => {
    if (!simplifiedResult) return;
    const textToSpeak = simplifiedResult.languages[currentLang] || simplifiedResult.simplifiedText;
    setIsSpeaking(true);
    SpeechService.speak(textToSpeak, currentLang, () => setIsSpeaking(false));
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
              AI Medical Language Simplifier
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Stethoscope className="w-6 h-6 text-teal-500" /> Medical Terminology Simplifier
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Transforms complex doctor notes & jargon into plain patient-friendly language
          </p>
        </div>

        <SafetyDisclaimerBadge compact />
      </div>

      {/* Input Box */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
          Paste Complex Medical Note / Physician Jargon:
        </label>
        <textarea
          rows={3}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="e.g. Hypertension with elevated systolic blood pressure..."
          className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-teal-500 transition-all"
        />

        {/* Preset Sample Buttons */}
        <div className="flex flex-wrap gap-1.5 mt-2">
          <span className="text-[11px] font-semibold text-slate-400 self-center mr-1">Samples:</span>
          {sampleJargons.map((jargon, idx) => (
            <button
              key={idx}
              onClick={() => {
                setInputText(jargon);
                handleSimplify(jargon);
              }}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-teal-950 hover:text-teal-600 transition-all border border-slate-200/60 dark:border-slate-700/60"
            >
              "{jargon.slice(0, 30)}..."
            </button>
          ))}
        </div>

        <button
          onClick={() => handleSimplify()}
          disabled={isLoading}
          className="mt-4 w-full py-3 rounded-2xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-700 hover:to-indigo-700 text-white font-bold text-xs shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Sparkles className="w-4 h-4" /> Simplify Clinical Language
            </>
          )}
        </button>
      </div>

      {/* Output Results View */}
      {simplifiedResult && (
        <div className="bg-gradient-to-br from-teal-500/10 via-indigo-500/5 to-slate-900/5 dark:from-teal-950/40 dark:to-indigo-950/40 border border-teal-500/30 rounded-3xl p-5 space-y-5 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-teal-500/20 pb-3">
            <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" /> Patient-Friendly Explanation
            </h4>

            <button
              onClick={speakResult}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                isSpeaking
                  ? 'bg-teal-600 text-white animate-pulse'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              <Volume2 className="w-4 h-4 text-teal-500" />
              <span>{isSpeaking ? 'Reading Aloud...' : 'Read Aloud'}</span>
            </button>
          </div>

          {/* Main Simplified Text */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
              {simplifiedResult.languages[currentLang] || simplifiedResult.simplifiedText}
            </p>
          </div>

          {/* Multilingual Preview Grid */}
          <div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block mb-2 uppercase tracking-wider">
              Multilingual Translations
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                <span className="font-bold text-teal-600 dark:text-teal-400 block mb-1">Tamil (தமிழ்)</span>
                <p className="text-slate-700 dark:text-slate-300 font-medium">{simplifiedResult.languages.ta}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                <span className="font-bold text-indigo-600 dark:text-indigo-400 block mb-1">Hindi (हिंदी)</span>
                <p className="text-slate-700 dark:text-slate-300 font-medium">{simplifiedResult.languages.hi}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                <span className="font-bold text-purple-600 dark:text-purple-400 block mb-1">Telugu (తెలుగు)</span>
                <p className="text-slate-700 dark:text-slate-300 font-medium">{simplifiedResult.languages.te}</p>
              </div>
            </div>
          </div>

          {/* Key Takeaways & Glossary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-500" /> Key Patient Takeaways
              </span>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {simplifiedResult.keyTakeaways.map((t: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200/60 dark:border-slate-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-indigo-500" /> Clinical Glossary
              </span>
              <div className="space-y-1.5 text-xs">
                {simplifiedResult.glossary.map((g: any, idx: number) => (
                  <div key={idx} className="bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200/60 dark:border-slate-800">
                    <strong className="text-indigo-600 dark:text-indigo-400 block">{g.term}:</strong>
                    <span className="text-slate-600 dark:text-slate-300">{g.explanation}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { LangGraphCarePathEngine } from '@/lib/agent/langGraphWorkflow';
import { AgentWorkflowResult, AccessibilityMode, LanguageCode } from '@/types';
import { HospitalMap } from '@/components/HospitalMap';
import { JourneyTimeline } from '@/components/JourneyTimeline';
import { SafetyDisclaimerBadge } from '@/components/SafetyDisclaimerBadge';
import {
  Compass,
  Send,
  Sparkles,
  Volume2,
  Bot,
  User,
  ShieldCheck,
  CheckCircle2,
  FileSearch,
  Building2,
  MapPin,
  Clock
} from 'lucide-react';
import { SpeechService } from '@/lib/voice/speechService';

function PatientNavigationContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get('q') || 'I need to see a heart specialist.';

  const [query, setQuery] = useState(initialQuery);
  const [workflowResult, setWorkflowResult] = useState<AgentWorkflowResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [accessibilityMode, setAccessibilityMode] = useState<AccessibilityMode>('STANDARD');
  const [currentLang, setCurrentLang] = useState<LanguageCode>('en');

  useEffect(() => {
    executeAgent(initialQuery);
  }, []);

  const executeAgent = async (textToProcess: string) => {
    if (!textToProcess.trim()) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToProcess,
          language: currentLang,
          accessibilityMode
        })
      });
      const data = await res.json();
      setWorkflowResult(data);
    } catch (e) {
      console.error('Agent execution error:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeAgent(query);
  };

  const playVoiceResponse = () => {
    if (!workflowResult) return;
    let spokenText = workflowResult.replyText;
    if (currentLang === 'ta' && workflowResult.replyTextTa) spokenText = workflowResult.replyTextTa;
    if (currentLang === 'hi' && workflowResult.replyTextHi) spokenText = workflowResult.replyTextHi;
    if (currentLang === 'te' && workflowResult.replyTextTe) spokenText = workflowResult.replyTextTe;
    SpeechService.speak(spokenText, currentLang);
  };

  const sampleQueries = [
    'I need to see a heart specialist.',
    'Where should I go for my blood test?',
    'My doctor referred me to cardiology.',
    'Where is the brain & neurology clinic?'
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Agentic RAG Engine
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Compass className="w-7 h-7 text-indigo-400" /> AI Patient Navigation Agent
          </h1>
          <p className="text-xs text-slate-400">
            Natural language hospital wayfinding, department routing, & barrier-free accessibility guidance
          </p>
        </div>

        <SafetyDisclaimerBadge compact />
      </div>

      {/* Query Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-lg">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 flex items-center gap-3">
            <Compass className="w-5 h-5 text-indigo-500 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. I need to see a heart specialist..."
              className="bg-transparent text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none w-full font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-700 hover:to-teal-600 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 shrink-0 transition-all active:scale-95"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Send className="w-4 h-4" /> Execute Agent Workflow
              </>
            )}
          </button>
        </form>

        {/* Query Sample Chips */}
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <span className="text-[11px] font-semibold text-slate-400">Sample Queries:</span>
          {sampleQueries.map((sq, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(sq);
                executeAgent(sq);
              }}
              className="px-3 py-1 rounded-xl text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950 hover:text-indigo-600 transition-colors border border-slate-200/60 dark:border-slate-700/60"
            >
              "{sq}"
            </button>
          ))}
        </div>
      </div>

      {/* Agent Workflow Execution Result */}
      {workflowResult && (
        <div className="space-y-8 animate-fadeIn">
          {/* Agent Answer Card */}
          <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-teal-400" />
                <span className="font-bold text-sm text-slate-100">LangGraph Agent Response</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase">
                  Intent: {workflowResult.intent} ({(workflowResult.confidence * 100).toFixed(0)}%)
                </span>
              </div>

              <button
                onClick={playVoiceResponse}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/30 text-xs font-semibold transition-all"
              >
                <Volume2 className="w-4 h-4" /> Listen Audio
              </button>
            </div>

            <p className="text-sm font-medium text-slate-200 leading-relaxed bg-slate-950 p-4 rounded-2xl border border-slate-800">
              {workflowResult.replyText}
            </p>

            {/* RAG Context Attribution */}
            {workflowResult.ragContextUsed && workflowResult.ragContextUsed.length > 0 && (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-slate-500">RAG Sources Used:</span>
                {workflowResult.ragContextUsed.map((src, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[11px]">
                    {src}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Interactive Hospital Wayfinding Map */}
          <HospitalMap
            route={workflowResult.departmentRoute}
            accessibilityMode={accessibilityMode}
            currentLang={currentLang}
          />

          {/* Care Journey Pathway Timeline */}
          <JourneyTimeline pathway={workflowResult.carePathway} />
        </div>
      )}
    </div>
  );
}

export default function PatientNavigationPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400">Loading AI Agent Navigation...</div>}>
      <PatientNavigationContent />
    </Suspense>
  );
}

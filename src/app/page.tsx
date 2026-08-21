'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SafetyDisclaimerBadge } from '@/components/SafetyDisclaimerBadge';
import {
  Compass,
  Mic,
  QrCode,
  GitCommit,
  FileSearch,
  Stethoscope,
  Activity,
  BarChart3,
  Database,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Accessibility,
  Languages
} from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [queryInput, setQueryInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryInput.trim()) return;
    router.push(`/patient?q=${encodeURIComponent(queryInput)}`);
  };

  const moduleCards = [
    {
      title: 'AI Patient Navigation Agent',
      desc: 'Natural language hospital wayfinding with step-by-step room directions, walking time, & barrier-free accessibility routes.',
      href: '/patient',
      icon: Compass,
      badge: 'RAG Powered',
      color: 'from-indigo-500/20 to-teal-500/10 border-indigo-500/30'
    },
    {
      title: 'Multilingual Voice Assistant',
      desc: 'Hands-free voice interaction supporting English, Tamil (தமிழ்), Hindi (हिंदी), and Telugu (తెలుగు) with native Web Speech STT & TTS.',
      href: '/patient',
      icon: Mic,
      badge: '4 Languages',
      color: 'from-teal-500/20 to-emerald-500/10 border-teal-500/30'
    },
    {
      title: 'Smart Care Passport',
      desc: 'Dynamic digital patient journey card displaying completed milestones, next steps, required documents, and FHIR export.',
      href: '/patient/passport',
      icon: QrCode,
      badge: 'FHIR CarePlan',
      color: 'from-purple-500/20 to-indigo-500/10 border-purple-500/30'
    },
    {
      title: 'Referral Intelligence Agent',
      desc: 'Upload doctor referral notes to auto-extract priority, clinical reason, required pre-tests, and auto-schedule appointments.',
      href: '/patient/referrals',
      icon: FileSearch,
      badge: 'Auto Scheduler',
      color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/30'
    },
    {
      title: 'Medical Language Simplifier',
      desc: 'Translates complex medical jargon into clear, plain-language patient explanations while preserving clinical accuracy.',
      href: '/patient/simplifier',
      icon: Stethoscope,
      badge: 'Safety Enforced',
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30'
    },
    {
      title: 'Hospital Operations Dashboard',
      desc: 'Real-time patient queue metrics, department workload analysis, missed visit tracking, and AI risk scoring.',
      href: '/hospital',
      icon: Activity,
      badge: 'Ops Analytics',
      color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30'
    }
  ];

  return (
    <div className="space-y-10 py-4">
      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-8 sm:p-12 border border-indigo-500/30 shadow-2xl overflow-hidden text-center sm:text-left">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30 mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Next-Gen AI Patient Operations Platform
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight mb-3">
            Guiding Every Patient Through Healthcare,{' '}
            <span className="bg-gradient-to-r from-teal-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Intelligently.
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
            CarePath AI combines LangGraph multi-agent workflows, vector RAG retrieval, Web Speech voice interaction, SMART-on-FHIR interoperability, and accessibility modes to simplify patient navigation and reduce hospital administrative friction.
          </p>

          {/* Quick AI Search Input */}
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-2 max-w-2xl bg-white/10 dark:bg-slate-900/90 backdrop-blur-md p-2 rounded-2xl border border-white/20 shadow-xl">
            <div className="flex items-center gap-2 px-3 py-2 w-full">
              <Compass className="w-5 h-5 text-teal-400 shrink-0" />
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder='Ask anything: "I need to see a heart specialist" or "Where is the blood test lab?"'
                className="bg-transparent text-slate-100 placeholder-slate-400 text-xs sm:text-sm outline-none w-full font-medium"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-700 hover:to-teal-600 text-white font-bold text-xs shrink-0 shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>Ask CarePath AI</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <SafetyDisclaimerBadge />

      {/* Core Platform Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-slate-100">Core Platform Modules</h2>
            <p className="text-xs text-slate-400">Integrated suite for patients, caregivers, receptionists, & care coordinators</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {moduleCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Link
                key={idx}
                href={card.href}
                className={`bg-slate-900/80 backdrop-blur-md rounded-3xl p-6 border ${card.color} hover:scale-[1.02] hover:border-indigo-400/50 transition-all duration-300 shadow-xl flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-950 p-2.5 border border-slate-800 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-800 text-indigo-300 border border-slate-700">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-teal-300 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>

                <div className="flex items-center text-xs font-bold text-teal-400 group-hover:translate-x-1 transition-transform">
                  <span>Launch Module</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

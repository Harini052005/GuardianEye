'use client';

import React, { useState } from 'react';
import '@/app/globals.css';
import { AccessibilityBar } from '@/components/AccessibilityBar';
import { Navbar } from '@/components/Navbar';
import { VoiceAssistantModal } from '@/components/VoiceAssistantModal';
import { AccessibilityMode, LanguageCode, Role } from '@/types';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [accessibilityMode, setAccessibilityMode] = useState<AccessibilityMode>('STANDARD');
  const [currentLang, setCurrentLang] = useState<LanguageCode>('en');
  const [currentRole, setCurrentRole] = useState<Role>('PATIENT');
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);

  const getModeClass = () => {
    let cls = '';
    if (accessibilityMode === 'ELDERLY') cls += ' elderly-mode';
    if (accessibilityMode === 'DEAF') cls += ' high-contrast';
    return cls;
  };

  return (
    <html lang={currentLang} className="dark" suppressHydrationWarning>
      <head>
        <title>CarePath AI – Healthcare Operations & Patient Navigation Platform</title>
        <meta name="description" content="Guiding Every Patient Through Healthcare, Intelligently." />
      </head>
      <body className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans transition-all duration-300 ${getModeClass()}`} suppressHydrationWarning>
        <AccessibilityBar
          currentMode={accessibilityMode}
          onModeChange={setAccessibilityMode}
          currentLang={currentLang}
          onLangChange={setCurrentLang}
          currentRole={currentRole}
          onRoleChange={setCurrentRole}
        />

        <Navbar
          onOpenVoice={() => setIsVoiceOpen(true)}
          currentRole={currentRole}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>

        <VoiceAssistantModal
          isOpen={isVoiceOpen}
          onClose={() => setIsVoiceOpen(false)}
          currentLang={currentLang}
          onLangChange={setCurrentLang}
        />

        <footer className="border-t border-slate-800 bg-slate-950 py-6 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <strong className="text-slate-300 font-semibold">CarePath AI Platform</strong> • Built for Hackathon Excellence
            </div>
            <div className="flex items-center gap-4 text-[11px] text-slate-400">
              <span>Next.js 15</span>
              <span>•</span>
              <span>LangGraph Agents</span>
              <span>•</span>
              <span>Vector RAG</span>
              <span>•</span>
              <span>FHIR R4</span>
              <span>•</span>
              <span>Web Speech API</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

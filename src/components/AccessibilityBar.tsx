'use client';

import React, { useState, useEffect } from 'react';
import { AccessibilityMode, LanguageCode, Role } from '@/types';
import {
  Accessibility,
  Eye,
  Volume2,
  VolumeX,
  Sparkles,
  Sun,
  Moon,
  UserCheck,
  Languages,
  Footprints
} from 'lucide-react';

interface AccessibilityBarProps {
  currentMode: AccessibilityMode;
  onModeChange: (mode: AccessibilityMode) => void;
  currentLang: LanguageCode;
  onLangChange: (lang: LanguageCode) => void;
  currentRole: Role;
  onRoleChange: (role: Role) => void;
}

export const AccessibilityBar: React.FC<AccessibilityBarProps> = ({
  currentMode,
  onModeChange,
  currentLang,
  onLangChange,
  currentRole,
  onRoleChange
}) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isDark = document.documentElement.classList.contains('dark');
      setIsDarkMode(isDark);
    }
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    }
  };

  const modes: { id: AccessibilityMode; label: string; icon: any }[] = [
    { id: 'STANDARD', label: 'Standard', icon: Footprints },
    { id: 'WHEELCHAIR', label: 'Wheelchair', icon: Accessibility },
    { id: 'BLIND', label: 'Blind Voice', icon: Volume2 },
    { id: 'DEAF', label: 'Deaf Visual', icon: Eye },
    { id: 'ELDERLY', label: 'Elderly Mode', icon: Sparkles },
  ];

  const languages: { code: LanguageCode; name: string; native: string }[] = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  ];

  const roles: Role[] = ['PATIENT', 'CAREGIVER', 'RECEPTIONIST', 'CARE_COORDINATOR', 'DOCTOR', 'ADMIN'];

  return (
    <div className="bg-slate-900 text-slate-100 text-xs px-4 py-2 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 shadow-sm">
      {/* Left: Accessibility Modes */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-1">
        <span className="font-semibold text-slate-400 mr-1 flex items-center gap-1">
          <Accessibility className="w-3.5 h-3.5 text-indigo-400" /> Mode:
        </span>
        {modes.map(m => {
          const Icon = m.icon;
          const isActive = currentMode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => onModeChange(m.id)}
              suppressHydrationWarning
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-medium transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-400/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right: Language, Role & Dark Mode */}
      <div className="flex items-center gap-3">
        {/* Language Selector */}
        <div className="flex items-center gap-1 bg-slate-800 rounded-lg px-2 py-0.5 border border-slate-700">
          <Languages className="w-3.5 h-3.5 text-teal-400" />
          <select
            value={currentLang}
            onChange={(e) => onLangChange(e.target.value as LanguageCode)}
            suppressHydrationWarning
            className="bg-transparent text-slate-200 outline-none text-xs cursor-pointer font-medium"
          >
            {languages.map(l => (
              <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                {l.native} ({l.name})
              </option>
            ))}
          </select>
        </div>

        {/* Role Selector */}
        <div className="flex items-center gap-1 bg-slate-800 rounded-lg px-2 py-0.5 border border-slate-700">
          <UserCheck className="w-3.5 h-3.5 text-amber-400" />
          <select
            value={currentRole}
            onChange={(e) => onRoleChange(e.target.value as Role)}
            suppressHydrationWarning
            className="bg-transparent text-slate-200 outline-none text-xs cursor-pointer font-medium"
          >
            {roles.map(r => (
              <option key={r} value={r} className="bg-slate-900 text-white">
                Role: {r.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          suppressHydrationWarning
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          title="Toggle Theme"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>
      </div>
    </div>
  );
};

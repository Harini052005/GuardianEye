import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Eye,
  Activity,
  Compass,
  FileText,
  GitBranch,
  Building2,
  Database,
  Globe,
  UserCheck,
  Volume2,
  Accessibility
} from 'lucide-react';
import { setLanguage } from '../../store/chatSlice';
import { switchRole } from '../../store/authSlice';
import { TRANSLATIONS } from '../../lib/translations';

export function Navbar({ activeTab, setActiveTab, onOpenVoiceModal, onToggleAccessibility }) {
  const dispatch = useDispatch();
  const currentLanguage = useSelector((state) => state.chat.language);
  const user = useSelector((state) => state.auth.user);
  const accessibilityMode = useSelector((state) => state.accessibility.mode);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const navItems = [
    { id: 'chat', label: t.nav.patientPortal, icon: Activity },
    { id: 'map', label: t.nav.hospitalMap, icon: Compass },
    { id: 'simplifier', label: t.nav.medicalSimplifier, icon: FileText },
    { id: 'journey', label: t.nav.careJourney, icon: GitBranch },
    { id: 'operations', label: t.nav.hospitalOps, icon: Building2 },
    { id: 'fhir', label: t.nav.fhirExplorer, icon: Database }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-clinical-500 text-white shadow-md shadow-brand-500/20">
            <Eye className="h-6 w-6 animate-pulse" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Guardian<span className="text-brand-600 dark:text-brand-400">Eye</span>
            </span>
            <span className="hidden text-xs font-semibold text-slate-400 sm:inline-block ml-2 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
              Healthcare AI Platform
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 shadow-sm dark:bg-brand-950/60 dark:text-brand-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-brand-600 dark:text-brand-400' : ''}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls: Language, Voice, Role, Accessibility */}
        <div className="flex items-center gap-2">
          {/* Language Selector */}
          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <Globe className="h-4 w-4 text-slate-400 ml-1.5" />
            <select
              value={currentLanguage}
              onChange={(e) => dispatch(setLanguage(e.target.value))}
              className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-200 outline-none pr-2 cursor-pointer"
            >
              <option value="en">EN (English)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="te">తెలుగు (Telugu)</option>
            </select>
          </div>

          {/* Voice Assistant Shortcut */}
          <button
            onClick={onOpenVoiceModal}
            title="Open Voice Assistant (Multilingual)"
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-clinical-600 px-3 py-2 text-xs font-bold text-white shadow-sm hover:opacity-90 active:scale-95 transition-all"
          >
            <Volume2 className="h-4 w-4" />
            <span className="hidden sm:inline">Voice Assistant</span>
          </button>

          {/* Role Switcher */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <UserCheck className="h-3.5 w-3.5 text-brand-600 ml-1" />
            <select
              value={user?.role || 'PATIENT'}
              onChange={(e) => dispatch(switchRole(e.target.value))}
              className="bg-transparent text-xs font-medium text-slate-700 dark:text-slate-300 outline-none pr-1 cursor-pointer"
            >
              <option value="PATIENT">Patient View (Harini)</option>
              <option value="HOSPITAL_ADMIN">Hospital Admin (CMO)</option>
              <option value="CLINIC_STAFF">Clinic Staff (Referrals)</option>
            </select>
          </div>

          {/* Accessibility Mode Trigger */}
          <button
            onClick={onToggleAccessibility}
            title="Accessibility Settings"
            className={`rounded-xl p-2 transition-all ${
              accessibilityMode !== 'STANDARD'
                ? 'bg-amber-100 text-amber-800 ring-2 ring-amber-400 dark:bg-amber-950 dark:text-amber-300'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            <Accessibility className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="flex lg:hidden overflow-x-auto border-t border-slate-200 px-4 py-2 dark:border-slate-800 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}

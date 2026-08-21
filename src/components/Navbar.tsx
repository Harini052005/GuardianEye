'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Compass,
  QrCode,
  GitCommit,
  FileSearch,
  Stethoscope,
  Activity,
  BarChart3,
  Database,
  Mic,
  ShieldAlert
} from 'lucide-react';
import { Role } from '@/types';

interface NavbarProps {
  onOpenVoice: () => void;
  currentRole: Role;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenVoice, currentRole }) => {
  const pathname = usePathname();

  const isHospitalRole = ['RECEPTIONIST', 'CARE_COORDINATOR', 'DOCTOR', 'ADMIN'].includes(currentRole);

  const patientNavLinks = [
    { href: '/patient', label: 'AI Navigation', icon: Compass },
    { href: '/patient/passport', label: 'Care Passport', icon: QrCode },
    { href: '/patient/referrals', label: 'Referral Agent', icon: FileSearch },
    { href: '/patient/simplifier', label: 'Medical Simplifier', icon: Stethoscope },
  ];

  const hospitalNavLinks = [
    { href: '/hospital', label: 'Ops Dashboard', icon: Activity },
    { href: '/hospital/analytics', label: 'Analytics Suite', icon: BarChart3 },
    { href: '/hospital/fhir', label: 'FHIR R4 Data', icon: Database },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-teal-400 p-0.5 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Compass className="w-5 h-5 text-teal-400 group-hover:rotate-45 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-teal-300">
                  CarePath AI
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
                  Hackathon v1.0
                </span>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block -mt-0.5">
                Guiding Every Patient Through Healthcare
              </span>
            </div>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {patientNavLinks.map(link => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-200 dark:border-indigo-800'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-2" />

            {hospitalNavLinks.map(link => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 shadow-sm border border-teal-200 dark:border-teal-800'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Action: Voice Assistant Launcher */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenVoice}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-700 hover:to-teal-600 text-white font-semibold text-xs shadow-md shadow-indigo-500/20 hover:shadow-lg transition-all active:scale-95"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <Mic className="w-4 h-4" />
              <span className="hidden sm:inline">Voice Assistant</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

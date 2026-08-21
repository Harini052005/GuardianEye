'use client';

import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

export const SafetyDisclaimerBadge: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
        <ShieldAlert className="w-3.5 h-3.5" />
        <span>Navigation & Educational Aid Only • No Medical Diagnosis</span>
      </div>
    );
  }

  return (
    <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 flex items-start gap-3 text-xs text-amber-800 dark:text-amber-300">
      <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-sm block mb-0.5">CarePath AI Medical Disclaimer</span>
        CarePath AI provides hospital navigation, workflow automation, and medical jargon simplification. <strong className="underline">It does NOT diagnose diseases, prescribe medical treatments, or replace professional clinical judgment.</strong> For emergency care, contact local emergency services immediately.
      </div>
    </div>
  );
};

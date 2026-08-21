'use client';

import React from 'react';
import { CarePassportCard } from '@/components/CarePassportCard';
import { MOCK_CARE_PASSPORT } from '@/lib/mockData';
import { QrCode, Sparkles } from 'lucide-react';

export default function CarePassportPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20">
              SMART Care Passport
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <QrCode className="w-7 h-7 text-teal-400" /> Digital Smart Care Passport
          </h1>
          <p className="text-xs text-slate-400">
            Real-time patient journey card with completed milestones, next steps, required documents, and FHIR export
          </p>
        </div>
      </div>

      <CarePassportCard passport={MOCK_CARE_PASSPORT} />
    </div>
  );
}

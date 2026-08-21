'use client';

import React from 'react';
import { AnalyticsCharts } from '@/components/AnalyticsCharts';
import { BarChart3 } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
              Healthcare Executive Intelligence
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-purple-400" /> CarePath Analytics Suite
          </h1>
          <p className="text-xs text-slate-400">
            Navigation load trends, multilingual usage distribution, referral volume, & follow-up risk statistics
          </p>
        </div>
      </div>

      <AnalyticsCharts />
    </div>
  );
}

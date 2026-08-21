'use client';

import React from 'react';
import { AnalyticsCharts } from '@/components/AnalyticsCharts';
import { Activity, Clock, Users, FileText, AlertTriangle, ChevronRight, CheckCircle2 } from 'lucide-react';
import { MOCK_PATIENTS } from '@/lib/mockData';

export default function HospitalOpsPage() {
  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Hospital Operations Command Center
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Activity className="w-7 h-7 text-amber-400" /> Patient Queue & Operations Dashboard
          </h1>
          <p className="text-xs text-slate-400">
            Real-time department workload monitoring, referral triaging, follow-up guardian risk scoring, & wayfinding analytics
          </p>
        </div>
      </div>

      {/* Analytics & Risk Charts Component */}
      <AnalyticsCharts />

      {/* Active Hospital Patients Live Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-xl">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center justify-between">
          <span>Today's Active Patient Registry</span>
          <span className="text-xs text-slate-400 font-normal">{MOCK_PATIENTS.length} Patients Checked In</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4 font-bold">Patient Name</th>
                <th className="py-3 px-4 font-bold">MRN</th>
                <th className="py-3 px-4 font-bold">DOB</th>
                <th className="py-3 px-4 font-bold">Preferred Lang</th>
                <th className="py-3 px-4 font-bold">Accessibility Mode</th>
                <th className="py-3 px-4 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
              {MOCK_PATIENTS.map(p => (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">{p.name}</td>
                  <td className="py-3 px-4 font-mono text-indigo-500 dark:text-indigo-400">{p.mrn}</td>
                  <td className="py-3 px-4 text-slate-500 dark:text-slate-400">{p.dob}</td>
                  <td className="py-3 px-4 text-teal-600 dark:text-teal-400 uppercase font-bold">{p.language}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {p.accessibilityNeed}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Checked In
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

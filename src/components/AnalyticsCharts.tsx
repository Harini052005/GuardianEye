'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { MOCK_ANALYTICS_DATA, MOCK_FOLLOW_UP_RISKS } from '@/lib/mockData';
import {
  Activity,
  Users,
  Compass,
  FileText,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Languages,
  Accessibility
} from 'lucide-react';

export const AnalyticsCharts: React.FC = () => {
  const { summary, departmentWorkload, dailyNavigationTrend, languageDistribution, accessibilityDistribution } = MOCK_ANALYTICS_DATA;

  return (
    <div className="space-y-6">
      {/* Top Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-1 font-semibold">
            <span>TOTAL PATIENTS</span>
            <Users className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">{summary.totalPatients}</div>
          <span className="text-[10px] text-teal-600 dark:text-teal-400 font-medium">↑ 12% from last week</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-1 font-semibold">
            <span>NAV REQUESTS TODAY</span>
            <Compass className="w-4 h-4 text-teal-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">{summary.navigationRequestsToday}</div>
          <span className="text-[10px] text-teal-600 dark:text-teal-400 font-medium">32% via Voice Assistant</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-1 font-semibold">
            <span>REFERRALS PROCESSED</span>
            <FileText className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">{summary.referralVolume}</div>
          <span className="text-[10px] text-purple-600 dark:text-purple-400 font-medium">94% auto-scheduled</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-1 font-semibold">
            <span>MISSED FOLLOW-UPS</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">{summary.missedFollowUps}</div>
          <span className="text-[10px] text-rose-500 font-medium">Action recommended</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Workload Bar Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-md">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center justify-between">
            <span>Department Patient Workload & Avg Wait</span>
            <span className="text-xs text-slate-400 font-normal">Live Queue</span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentWorkload}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" stroke="#888888" fontSize={10} />
                <YAxis stroke="#888888" fontSize={10} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="patients" fill="#6366f1" radius={[8, 8, 0, 0]} name="Active Patients" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hourly Navigation Trend Line Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-md">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center justify-between">
            <span>Today's Navigation & Voice Requests</span>
            <span className="text-xs text-slate-400 font-normal">Hourly Trend</span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyNavigationTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="time" stroke="#888888" fontSize={10} />
                <YAxis stroke="#888888" fontSize={10} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="requests" stroke="#14b8a6" strokeWidth={3} name="Total Nav Requests" />
                <Line type="monotone" dataKey="voice" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 5" name="Voice Interactions" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Language & Accessibility Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Language Pie */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-md flex flex-col justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
            <Languages className="w-4 h-4 text-teal-500" /> Patient Language Distribution
          </h3>
          <div className="h-52 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={languageDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {languageDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '10px', color: '#fff', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 text-xs">
            {languageDistribution.map(l => (
              <div key={l.name} className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: l.fill }} />
                <span>{l.name} ({l.value}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Follow-Up Guardian Risk Matrix */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-md">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-500" /> Follow-Up Guardian Risk Matrix
            </span>
            <span className="text-xs font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20">
              AI Risk Scoring
            </span>
          </h3>

          <div className="space-y-3">
            {MOCK_FOLLOW_UP_RISKS.map(risk => (
              <div key={risk.patientId} className="bg-slate-50 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-800 text-xs">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-bold text-slate-800 dark:text-slate-100">
                    {risk.patientName} <span className="text-slate-400 font-normal">({risk.mrn})</span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      risk.riskLevel === 'HIGH'
                        ? 'bg-rose-500/20 text-rose-600 dark:text-rose-300 border border-rose-500/30 animate-pulse'
                        : risk.riskLevel === 'MEDIUM'
                        ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    Risk Score: {risk.riskScore}/100 ({risk.riskLevel})
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1.5">
                  Condition: <strong>{risk.primaryCondition}</strong> • Missed Visits: <strong>{risk.missedAppointmentsCount}</strong>
                </div>
                <p className="text-[11px] text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 p-2 rounded-xl border border-indigo-200 dark:border-indigo-900">
                  ⚡ Suggested AI Action: {risk.suggestedAction}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

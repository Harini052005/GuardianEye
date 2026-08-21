'use client';

import React, { useState } from 'react';
import { ReferralAnalysis } from '@/types';
import {
  FileSearch,
  UploadCloud,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  User,
  Building2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface ReferralParserToolProps {
  onPathwayGenerated?: (analysis: ReferralAnalysis) => void;
}

export const ReferralParserTool: React.FC<ReferralParserToolProps> = ({ onPathwayGenerated }) => {
  const [noteText, setNoteText] = useState(
    'Patient Harini Rajan referred by Dr. S. K. Gupta for cardiology evaluation due to persistent hypertension (155/95 mmHg), tachycardia, and episodic dyspnea. Order 12-lead ECG and lipid blood panel before specialist consult.'
  );
  const [analysis, setAnalysis] = useState<ReferralAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleParseReferral = async () => {
    if (!noteText.trim()) return;

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/referral/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ noteText })
      });
      const data = await res.json();
      setAnalysis(data.analysis);
      if (onPathwayGenerated) {
        onPathwayGenerated(data.analysis);
      }
    } catch (e) {
      console.error('Failed to parse referral:', e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              Referral Intelligence Agent
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <FileSearch className="w-6 h-6 text-indigo-500" /> Referral Note Parser & Auto-Scheduler
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Upload doctor notes or PDF referrals to extract urgency, department, & pre-test requirements
          </p>
        </div>
      </div>

      {/* Upload Drag & Drop Box */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
          Upload PDF / Image / Paste Physician Referral Text:
        </label>

        <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 rounded-2xl p-4 text-center bg-slate-50 dark:bg-slate-800/40 mb-3 transition-colors">
          <UploadCloud className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
            Drag & Drop Doctor Referral Note (PDF / PNG)
          </span>
          <span className="text-[11px] text-slate-400">or edit sample referral text below</span>
        </div>

        <textarea
          rows={4}
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono"
        />

        <button
          onClick={handleParseReferral}
          disabled={isAnalyzing}
          className="mt-3 w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 hover:from-indigo-700 hover:to-teal-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          {isAnalyzing ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Sparkles className="w-4 h-4" /> Extract Referral Intelligence & Auto-Schedule
            </>
          )}
        </button>
      </div>

      {/* Extracted Analysis Display */}
      {analysis && (
        <div className="bg-slate-950 text-slate-100 rounded-3xl p-5 border border-indigo-500/30 space-y-5 animate-fadeIn">
          {/* Top Bar: Target & Priority */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">Target Department</span>
              <h4 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-teal-400" /> {analysis.targetDepartment}
              </h4>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1.5 ${
                  analysis.priority === 'URGENT'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> PRIORITY: {analysis.priority}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                Confidence: {(analysis.confidenceScore * 100).toFixed(0)}%
              </span>
            </div>
          </div>

          {/* Key Extracted Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800">
              <span className="text-slate-400 text-[10px] block font-semibold">PATIENT NAME</span>
              <span className="font-bold text-slate-100">{analysis.patientName}</span>
            </div>
            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800">
              <span className="text-slate-400 text-[10px] block font-semibold">REFERRING PHYSICIAN</span>
              <span className="font-bold text-indigo-300">{analysis.referringDoctor}</span>
            </div>
            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800">
              <span className="text-slate-400 text-[10px] block font-semibold">RECOMMENDED WINDOW</span>
              <span className="font-bold text-teal-300">{analysis.followUpWindow}</span>
            </div>
          </div>

          {/* Extracted Diagnoses & Required Pre-Tests */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-xs font-bold text-indigo-400 block mb-2 uppercase tracking-wider">
                Extracted Clinical Reasons / Diagnoses
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {analysis.extractedDiagnoses.map((d, idx) => (
                  <li key={idx} className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-xs font-bold text-teal-400 block mb-2 uppercase tracking-wider">
                Required Diagnostic Pre-Tests
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {analysis.requiredPreTests.map((t, idx) => (
                  <li key={idx} className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

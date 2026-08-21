'use client';

import React from 'react';
import { CarePathway, CareStep } from '@/types';
import {
  CheckCircle2,
  Clock,
  MapPin,
  ChevronRight,
  GitCommit,
  Sparkles,
  ArrowRight,
  FileCheck
} from 'lucide-react';

interface JourneyTimelineProps {
  pathway?: CarePathway;
}

export const JourneyTimeline: React.FC<JourneyTimelineProps> = ({ pathway }) => {
  const samplePathway: CarePathway = pathway || {
    id: 'cp-default',
    patientId: 'pat-1001',
    title: 'Cardiac Evaluation Pathway',
    createdAt: new Date().toISOString(),
    currentStepIndex: 2,
    steps: [
      {
        id: 's-1',
        stepNumber: 1,
        title: 'Patient Registration & Vitals',
        department: 'Atrium Reception',
        location: 'Floor 1, Desk 2',
        status: 'COMPLETED',
        estimatedDuration: '5 mins',
        notes: 'Check-in, insurance check & digital wristband'
      },
      {
        id: 's-2',
        stepNumber: 2,
        title: 'Cardiology Specialist Consultation',
        department: 'Cardiology Department',
        location: 'Floor 2, Room 214',
        status: 'IN_PROGRESS',
        estimatedDuration: '20 mins',
        notes: 'Clinical evaluation with Dr. Aris Thorne'
      },
      {
        id: 's-3',
        stepNumber: 3,
        title: '12-Lead Resting Electrocardiogram (ECG)',
        department: 'Diagnostic Imaging',
        location: 'Floor 2, Room 218',
        status: 'UPCOMING',
        estimatedDuration: '15 mins',
        notes: 'Resting ECG trace to analyze heart rhythm'
      },
      {
        id: 's-4',
        stepNumber: 4,
        title: 'Phlebotomy / Lipid Profile Blood Test',
        department: 'Central Laboratory',
        location: 'Floor 1, Room 112',
        status: 'UPCOMING',
        estimatedDuration: '10 mins',
        notes: 'Fasting lipid & metabolic panel'
      },
      {
        id: 's-5',
        stepNumber: 5,
        title: 'Care Plan Review & Follow-up Schedule',
        department: 'Cardiology Clinic',
        location: 'Floor 2, Room 214',
        status: 'PENDING',
        estimatedDuration: '10 mins',
        notes: 'Prescription review & follow-up date booking'
      }
    ]
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
              AI Care Journey Generator
            </span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <GitCommit className="w-5 h-5 text-teal-500" /> {samplePathway.title}
          </h3>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400 block font-semibold">STATUS</span>
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Step {samplePathway.currentStepIndex} of {samplePathway.steps.length} Active</span>
        </div>
      </div>

      {/* Vertical Step Timeline */}
      <div className="relative pl-6 space-y-6 before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
        {samplePathway.steps.map((step) => {
          const isDone = step.status === 'COMPLETED';
          const isCurrent = step.status === 'IN_PROGRESS';

          return (
            <div key={step.id} className="relative group">
              {/* Node Icon Circle */}
              <div
                className={`absolute -left-6 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  isDone
                    ? 'bg-teal-500 text-white shadow-md shadow-teal-500/20'
                    : isCurrent
                    ? 'bg-indigo-600 text-white ring-4 ring-indigo-500/30 animate-pulse'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                {isDone ? <CheckCircle2 className="w-4 h-4" /> : step.stepNumber}
              </div>

              {/* Step Card */}
              <div
                className={`p-4 rounded-2xl border transition-all ${
                  isCurrent
                    ? 'bg-gradient-to-r from-indigo-50/90 to-teal-50/50 dark:from-indigo-950/60 dark:to-teal-950/30 border-indigo-300 dark:border-indigo-700 shadow-md'
                    : isDone
                    ? 'bg-slate-50/60 dark:bg-slate-800/30 border-slate-200/60 dark:border-slate-800/60 opacity-85'
                    : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
                    {step.title}
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-indigo-600 text-white animate-pulse">
                        In Progress Now
                      </span>
                    )}
                  </h4>

                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" /> {step.estimatedDuration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 dark:text-teal-400 mb-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{step.department} • {step.location}</span>
                </div>

                {step.notes && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 bg-white/60 dark:bg-slate-950/40 p-2 rounded-xl border border-slate-200/40 dark:border-slate-800 mt-2">
                    {step.notes}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

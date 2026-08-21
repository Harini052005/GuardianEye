'use client';

import React, { useState } from 'react';
import { CarePassport } from '@/types';
import {
  QrCode,
  CheckCircle2,
  Calendar,
  FileText,
  Clock,
  User,
  ShieldCheck,
  Download,
  Languages,
  Accessibility,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { FhirViewerModal } from '@/components/FhirViewerModal';

interface CarePassportCardProps {
  passport: CarePassport;
}

export const CarePassportCard: React.FC<CarePassportCardProps> = ({ passport }) => {
  const [showQrModal, setShowQrModal] = useState(false);
  const [showFhirModal, setShowFhirModal] = useState(false);

  return (
    <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 shadow-2xl border border-indigo-500/30 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Passport Header */}
      <div className="flex items-center justify-between border-b border-indigo-500/20 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-400 to-indigo-500 p-0.5 shadow-lg">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <QrCode className="w-6 h-6 text-teal-300" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-lg text-slate-100">{passport.patientName}</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                Active Journey
              </span>
            </div>
            <p className="text-xs text-indigo-200/70">
              MRN: <strong>{passport.mrn}</strong> • Lang: {passport.languagePreference.toUpperCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFhirModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 border border-indigo-500/30 text-xs font-semibold transition-all"
          >
            <Download className="w-3.5 h-3.5" /> FHIR R4 JSON
          </button>

          <button
            onClick={() => setShowQrModal(!showQrModal)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Scan QR Code"
          >
            <QrCode className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Current Location & Next Action */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-900/80 p-4 rounded-2xl border border-indigo-500/20">
          <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider block mb-1">
            Current Location
          </span>
          <div className="font-bold text-sm text-slate-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping" />
            {passport.currentDepartment}
          </div>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-2xl border border-indigo-500/20">
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            Next Immediate Action
          </span>
          <div className="font-bold text-sm text-indigo-200 flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0" />
            <span className="truncate">{passport.nextStep}</span>
          </div>
        </div>
      </div>

      {/* Progress & Completed Steps */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-slate-400 font-semibold">Completed Steps ({passport.completedSteps.length})</span>
          <span className="text-teal-400 font-bold">2 of 5 Tasks Done (40%)</span>
        </div>
        <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mb-3">
          <div className="h-full bg-gradient-to-r from-teal-400 to-indigo-500 w-[40%] rounded-full transition-all duration-500" />
        </div>
        <div className="flex flex-wrap gap-2">
          {passport.completedSteps.map((step, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-teal-500/10 text-teal-300 border border-teal-500/20"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> {step}
            </span>
          ))}
        </div>
      </div>

      {/* Upcoming Appointments & Required Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-indigo-500/20">
        <div>
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-indigo-400" /> Upcoming Appointments
          </h4>
          <div className="space-y-2">
            {passport.upcomingAppointments.map(apt => (
              <div key={apt.id} className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs">
                <div className="font-semibold text-slate-200">{apt.doctor}</div>
                <div className="text-indigo-300 font-medium text-[11px]">{apt.department} • {apt.room}</div>
                <div className="text-slate-400 text-[10px] mt-0.5">{apt.date} at {apt.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-teal-400" /> Required Documents
          </h4>
          <div className="space-y-2">
            {passport.requiredDocuments.map((doc, idx) => (
              <div key={idx} className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 text-xs flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQrModal && (
        <div className="mt-4 p-4 bg-white text-slate-900 rounded-2xl flex flex-col items-center justify-center text-center animate-fadeIn">
          <div className="w-32 h-32 bg-slate-950 p-2 rounded-xl flex items-center justify-center mb-2">
            <QrCode className="w-24 h-24 text-teal-400" />
          </div>
          <span className="text-xs font-bold text-slate-900">{passport.qrCodeToken}</span>
          <p className="text-[11px] text-slate-500 mt-0.5">Show at reception desks for fast-track check-in</p>
        </div>
      )}

      {/* FHIR Modal */}
      <FhirViewerModal
        isOpen={showFhirModal}
        onClose={() => setShowFhirModal(false)}
        resourceType="CarePlan"
        resourceId="cp-501"
      />
    </div>
  );
};

'use client';

import React, { useState } from 'react';
import { FhirViewerModal } from '@/components/FhirViewerModal';
import { Database, Code2, Download, CheckCircle2 } from 'lucide-react';

export default function FhirPage() {
  const [activeResourceType, setActiveResourceType] = useState('CarePlan');

  const fhirResources = [
    { type: 'Patient', desc: 'Demographics, MRN identifier, preferred languages & contact info' },
    { type: 'CarePlan', desc: 'Step-by-step patient pathway, milestones, locations, & activity statuses' },
    { type: 'ReferralRequest', desc: 'Inter-specialty referral orders, priority tags, and clinical reasons' },
    { type: 'Appointment', desc: 'Scheduled outpatient visits, practitioner reference, and room numbers' },
    { type: 'Encounter', desc: 'Clinical visit instance, check-in timestamps, and attending doctors' },
    { type: 'Observation', desc: 'Vital signs, resting blood pressure, resting heart rate, & ECG traces' },
    { type: 'Practitioner', desc: 'Attending physician profiles, specialty credentials, & department links' },
    { type: 'Bundle', desc: 'Full patient health record export bundle containing linked resources' }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20">
              HL7 FHIR R4 Interoperability
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Database className="w-7 h-7 text-teal-400" /> SMART-on-FHIR Data Explorer
          </h1>
          <p className="text-xs text-slate-400">
            Export and inspect FHIR R4 compliant healthcare JSON resources for electronic health record (EHR) integration
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {fhirResources.map(r => (
          <div
            key={r.type}
            onClick={() => setActiveResourceType(r.type)}
            className={`p-5 rounded-3xl border cursor-pointer transition-all ${
              activeResourceType === r.type
                ? 'bg-indigo-900/60 border-indigo-500 text-white shadow-xl ring-2 ring-indigo-500/30'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs font-bold text-teal-400">{r.type}</span>
              <Code2 className="w-4 h-4 text-indigo-400" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">{r.desc}</p>
            <span className="text-[11px] font-bold text-indigo-300 flex items-center gap-1">
              Inspect JSON <CheckCircle2 className="w-3.5 h-3.5" />
            </span>
          </div>
        ))}
      </div>

      <FhirViewerModal
        isOpen={true}
        onClose={() => {}}
        resourceType={activeResourceType}
        resourceId="sample-101"
      />
    </div>
  );
}

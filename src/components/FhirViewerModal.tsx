'use client';

import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Database, Code2 } from 'lucide-react';
import { FhirService } from '@/lib/fhir/fhirService';

interface FhirViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  resourceType?: string;
  resourceId?: string;
}

export const FhirViewerModal: React.FC<FhirViewerModalProps> = ({
  isOpen,
  onClose,
  resourceType = 'CarePlan',
  resourceId = 'cp-501'
}) => {
  const [jsonText, setJsonText] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState(resourceType);

  useEffect(() => {
    if (isOpen) {
      loadFhirData(activeTab);
    }
  }, [isOpen, activeTab]);

  const loadFhirData = (type: string) => {
    let data;
    if (type === 'Bundle') {
      data = FhirService.generateMockBundle();
    } else if (type === 'Patient') {
      data = FhirService.createPatientResource('pat-1001', 'MRN-884920', 'Harini Rajan', 'female', '1995-05-20', '+91-9876543210', 'ta');
    } else if (type === 'CarePlan') {
      data = FhirService.createCarePlanResource('cp-501', 'pat-1001', 'Harini Rajan', 'Cardiac Evaluation Pathway', [
        { title: 'Patient Registration & Vitals', department: 'Atrium Reception', status: 'COMPLETED' },
        { title: 'Cardiology Specialist Consult', department: 'Cardiology (Floor 2, Rm 214)', status: 'IN_PROGRESS' },
        { title: '12-Lead ECG Scan', department: 'Diagnostic Imaging (Rm 218)', status: 'UPCOMING' },
        { title: 'Lipid Blood Test', department: 'Central Lab (Rm 112)', status: 'UPCOMING' }
      ]);
    } else {
      data = FhirService.createReferralRequestResource('ref-901', 'pat-1001', 'Harini Rajan', 'Dr. S. K. Gupta', 'Cardiology', 'URGENT', 'Hypertension & Arrhythmia evaluation');
    }
    setJsonText(JSON.stringify(data, null, 2));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-6 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-100 text-base">HL7 FHIR R4 Specification</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  SMART-on-FHIR Standard
                </span>
              </div>
              <p className="text-xs text-slate-400">Interoperable healthcare schema viewer</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Resource Selector Tabs */}
        <div className="flex items-center justify-between mb-4 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <div className="flex items-center gap-1">
            {['CarePlan', 'Patient', 'ReferralRequest', 'Bundle'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
            <span>{copied ? 'Copied' : 'Copy JSON'}</span>
          </button>
        </div>

        {/* JSON Code Viewer */}
        <div className="flex-1 overflow-y-auto bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs text-teal-300 leading-relaxed shadow-inner">
          <pre>{jsonText}</pre>
        </div>
      </div>
    </div>
  );
};

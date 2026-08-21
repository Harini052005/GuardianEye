'use client';

import React, { useState } from 'react';
import { NavigationRoute, AccessibilityMode, LanguageCode } from '@/types';
import { SpeechService } from '@/lib/voice/speechService';
import {
  MapPin,
  Clock,
  Compass,
  Volume2,
  Accessibility,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Footprints,
  Info
} from 'lucide-react';

interface HospitalMapProps {
  route?: NavigationRoute;
  accessibilityMode: AccessibilityMode;
  currentLang: LanguageCode;
}

export const HospitalMap: React.FC<HospitalMapProps> = ({
  route,
  accessibilityMode,
  currentLang
}) => {
  const [selectedFloor, setSelectedFloor] = useState<number>(route?.destinationDepartment.floor || 2);
  const [activeStep, setActiveStep] = useState<number>(0);

  const dept = route?.destinationDepartment || {
    id: 'dept-cardio',
    name: 'Cardiology Department',
    code: 'CARD',
    floor: 2,
    roomNumber: '214',
    wing: 'East Wing',
    avgWaitTimeMinutes: 15,
    isWheelchairAccessible: true,
    description: 'Heart care, hypertension check, rest ECG scan',
    headDoctor: 'Dr. Aris Thorne'
  };

  const steps = route?.steps || [
    {
      stepNumber: 1,
      instruction: 'Enter Main Atrium Entrance and pass Reception Desk 1.',
      instructionTa: 'வரவேற்பு மேஜையைக் கடந்து செல்லவும்.',
      landmark: 'Central Fountain',
      distanceMeters: 30,
      isAccessible: true,
      audioPrompt: 'Walk 30 meters past main reception fountain.'
    },
    {
      stepNumber: 2,
      instruction: accessibilityMode === 'WHEELCHAIR' ? 'Turn right for East Wing Ramp. Take Elevator C to Floor 2.' : 'Turn right and take Elevator B to Floor 2.',
      landmark: 'Elevator Bank C (Tactile)',
      distanceMeters: 45,
      isAccessible: true,
      floorChange: 'elevator',
      audioPrompt: 'Take Elevator C to Floor 2.'
    },
    {
      stepNumber: 3,
      instruction: 'Exit elevator on Floor 2, turn left down Corridor E towards Room 214.',
      landmark: 'Cardiology Signage',
      distanceMeters: 45,
      isAccessible: true,
      audioPrompt: 'Turn left down corridor for 45 meters.'
    },
    {
      stepNumber: 4,
      instruction: 'Arrive at Room 214 Cardiology Reception on your right.',
      landmark: 'Room 214 Door',
      distanceMeters: 20,
      isAccessible: true,
      audioPrompt: 'Arrived at Room 214 Cardiology.'
    }
  ];

  const playStepAudio = (step: any) => {
    const text = step[`instruction${currentLang.toUpperCase()}`] || step.instruction;
    SpeechService.speak(text, currentLang);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl">
      {/* Top Details & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              Interactive Navigation Map
            </span>
            {accessibilityMode === 'WHEELCHAIR' && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 flex items-center gap-1">
                <Accessibility className="w-3 h-3" /> Barrier-Free Route
              </span>
            )}
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Compass className="w-6 h-6 text-indigo-500" />
            Destination: {dept.name}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Floor {dept.floor} • Room {dept.roomNumber} • {dept.wing} Wing
          </p>
        </div>

        {/* Quick Route Specs */}
        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-xs">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-500" />
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">EST. TIME</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {route?.estimatedWalkingMinutes || 3} Mins
              </span>
            </div>
          </div>
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />
          <div className="flex items-center gap-2">
            <Footprints className="w-4 h-4 text-teal-500" />
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">DISTANCE</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {route?.totalDistanceMeters || 140} Meters
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floor Picker Tabs */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs font-semibold text-slate-400 mr-2">Select Floor View:</span>
        {[1, 2, 3].map(floorNum => (
          <button
            key={floorNum}
            onClick={() => setSelectedFloor(floorNum)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedFloor === floorNum
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Floor {floorNum} {dept.floor === floorNum ? '(Target)' : ''}
          </button>
        ))}
      </div>

      {/* Interactive SVG Floor Map Graphic */}
      <div className="relative w-full h-80 bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center p-4 mb-6">
        <svg className="w-full h-full" viewBox="0 0 500 300">
          {/* Hospital Outer Perimeter */}
          <rect x="20" y="20" width="460" height="260" rx="16" fill="#0f172a" stroke="#1e293b" strokeWidth="3" />

          {/* Wing Corridors */}
          <rect x="40" y="40" width="130" height="100" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
          <text x="105" y="95" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="bold">WEST WING</text>

          <rect x="330" y="40" width="130" height="100" rx="8" fill={selectedFloor === dept.floor ? '#1e1b4b' : '#1e293b'} stroke={selectedFloor === dept.floor ? '#6366f1' : '#334155'} strokeWidth="2" />
          <text x="395" y="95" textAnchor="middle" fill={selectedFloor === dept.floor ? '#818cf8' : '#64748b'} fontSize="12" fontWeight="bold">
            EAST WING (FLOOR {selectedFloor})
          </text>

          {/* Central Lobby / Atrium */}
          <circle cx="250" cy="150" r="45" fill="#0f766e" fillOpacity="0.2" stroke="#14b8a6" strokeWidth="2" strokeDasharray="4 4" />
          <text x="250" y="155" textAnchor="middle" fill="#2dd4bf" fontSize="11" fontWeight="bold">MAIN ATRIUM</text>

          {/* Elevators */}
          <rect x="235" y="40" width="30" height="25" rx="4" fill="#3b82f6" fillOpacity="0.3" stroke="#60a5fa" strokeWidth="1.5" />
          <text x="250" y="56" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="bold">ELEV C</text>

          {/* Target Room Pin */}
          {selectedFloor === dept.floor && (
            <g transform="translate(410, 65)" className="animate-bounce">
              <rect x="-35" y="-20" width="70" height="25" rx="6" fill="#4f46e5" stroke="#818cf8" strokeWidth="1.5" />
              <text x="0" y="-4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">ROOM {dept.roomNumber}</text>
              <circle cx="0" cy="15" r="5" fill="#ec4899" />
            </g>
          )}

          {/* Animated Wayfinding Path Line */}
          <path
            d="M 250 250 L 250 150 L 250 52 L 410 52 L 410 70"
            fill="none"
            stroke="#14b8a6"
            strokeWidth="4"
            strokeDasharray="8 6"
            className="animate-pulse"
          />

          {/* Entrance Marker */}
          <g transform="translate(250, 260)">
            <rect x="-50" y="-12" width="100" height="22" rx="4" fill="#059669" />
            <text x="0" y="2" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">ENTRANCE</text>
          </g>
        </svg>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md p-2 rounded-xl border border-slate-800 text-[10px] text-slate-300 flex items-center gap-3">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400" /> Wayfinding Line
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Target Room {dept.roomNumber}
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400" /> Elevator C
          </div>
        </div>
      </div>

      {/* Step-by-Step Directions List */}
      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm mb-3 flex items-center justify-between">
        <span>Turn-by-Turn Navigation Steps</span>
        <span className="text-xs text-slate-400 font-normal">{steps.length} Steps Total</span>
      </h3>

      <div className="space-y-2.5">
        {steps.map((s: any, idx: number) => {
          const isCurrent = activeStep === idx;
          const text = s[`instruction${currentLang.toUpperCase()}`] || s.instruction;
          return (
            <div
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                isCurrent
                  ? 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-300 dark:border-indigo-700 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                  isCurrent ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {s.stepNumber}
              </div>

              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{text}</p>
                <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  <span>Landmark: <strong>{s.landmark}</strong></span>
                  <span>•</span>
                  <span>{s.distanceMeters} meters</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playStepAudio(s);
                }}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors shrink-0"
                title="Read Step Aloud"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

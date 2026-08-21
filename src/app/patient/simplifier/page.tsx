'use client';

import React from 'react';
import { MedicalSimplifierTool } from '@/components/MedicalSimplifierTool';

export default function MedicalSimplifierPage() {
  return (
    <div className="space-y-8">
      <MedicalSimplifierTool currentLang="en" />
    </div>
  );
}

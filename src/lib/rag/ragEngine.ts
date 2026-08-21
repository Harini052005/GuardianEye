export interface KnowledgeChunk {
  id: string;
  category: 'DEPARTMENT' | 'DOCTOR' | 'NAVIGATION' | 'SERVICE' | 'INSURANCE' | 'FAQ';
  title: string;
  content: string;
  keywords: string[];
  departmentCode?: string;
  floor?: number;
  room?: string;
}

export const HEALTHCARE_KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: 'kb-cardio-1',
    category: 'DEPARTMENT',
    title: 'Cardiology Department & Heart Care',
    content: 'Cardiology Department handles heart disorders, hypertension, chest pain evaluation, ECG, Echocardiogram, and cardiac referrals. Located on Floor 2, Room 214 in the East Wing. Head of Department: Dr. Aris Thorne. Average wait time is 15 minutes.',
    keywords: ['cardiology', 'heart', 'chest pain', 'blood pressure', 'hypertension', 'ecg', 'echo', 'arrhythmia', 'cardiac', 'pulse'],
    departmentCode: 'CARD',
    floor: 2,
    room: '214'
  },
  {
    id: 'kb-neuro-1',
    category: 'DEPARTMENT',
    title: 'Neurology & Brain Health Center',
    content: 'Neurology Department handles brain disorders, headaches, migraines, stroke follow-up, neuropathy, and seizures. Located on Floor 3, Room 308 in the West Wing. Accessible via Elevator B. Head of Department: Dr. Elena Rostova.',
    keywords: ['neurology', 'brain', 'headache', 'migraine', 'dizziness', 'seizure', 'numbness', 'nerve', 'stroke'],
    departmentCode: 'NEUR',
    floor: 3,
    room: '308'
  },
  {
    id: 'kb-ortho-1',
    category: 'DEPARTMENT',
    title: 'Orthopedics & Joint Clinic',
    content: 'Orthopedics handles bone fractures, joint pain, arthritis, knee/hip replacements, and spine consultations. Located on Floor 1, Room 105 in the North Wing (Wheelchair accessible ground level). Head of Dept: Dr. Marcus Vance.',
    keywords: ['orthopedics', 'bone', 'joint', 'fracture', 'knee', 'spine', 'back pain', 'arthritis', 'cast', 'leg'],
    departmentCode: 'ORTH',
    floor: 1,
    room: '105'
  },
  {
    id: 'kb-lab-1',
    category: 'SERVICE',
    title: 'Phlebotomy & Clinical Laboratory',
    content: 'Central Blood Testing & Diagnostics Lab is located on Floor 1, Room 112 next to Main Reception. Routine blood draws, cholesterol panels, lipid profiles, sugar/glucose tests. No appointment needed for blood work, fasting required for lipid/glucose.',
    keywords: ['blood test', 'lab', 'phlebotomy', 'blood draw', 'cholesterol', 'glucose', 'sample', 'urine', 'panel'],
    departmentCode: 'LAB',
    floor: 1,
    room: '112'
  },
  {
    id: 'kb-radiology-1',
    category: 'SERVICE',
    title: 'Diagnostic Imaging & Radiology',
    content: 'Radiology suite is on Ground Floor Level B1, Room B-04. Provides X-Rays, MRI scans, CT scans, and Ultrasound imaging. Patients must check in at Radiology reception with referral orders.',
    keywords: ['xray', 'x-ray', 'mri', 'ct scan', 'ultrasound', 'imaging', 'radiology', 'scan'],
    departmentCode: 'RAD',
    floor: 0,
    room: 'B-04'
  },
  {
    id: 'kb-nav-wheelchair',
    category: 'NAVIGATION',
    title: 'Wheelchair & Barrier-Free Navigation Guidelines',
    content: 'All main hospital entrances feature automatic sliding doors and gentle slope ramps (1:12 incline). Elevator A (Central lobby) and Elevator C (East wing) are tactile and wide-door wheelchair accessible. Avoid Central Spiral Staircase near Atrium.',
    keywords: ['wheelchair', 'ramp', 'accessible', 'elevator', 'barrier free', 'handicap', 'slope', 'stairs'],
  },
  {
    id: 'kb-nav-blind',
    category: 'NAVIGATION',
    title: 'Visually Impaired Navigation Cues',
    content: 'Tactile paving strips run from Main Gate to Central Reception desk. Braille signage is mounted on the right side of all department doors at 1.4 meters height. Audio chime sounds on floor arrival in Elevators A and B.',
    keywords: ['blind', 'tactile', 'braille', 'audio chime', 'guidance', 'visual impairment'],
  },
  {
    id: 'kb-insurance-1',
    category: 'INSURANCE',
    title: 'Insurance & Billing Assistance',
    content: 'Financial Services & Insurance Desk is located in Atrium Lobby, Desk 4. Accepts Major Health Coverage, Medicare, Medicaid, Ayushman Bharat, and Corporate Insurance policies. Referral authorization pre-check takes 10 minutes.',
    keywords: ['insurance', 'billing', 'coverage', 'claim', 'cashless', 'medicare', 'policy', 'cost', 'payment'],
  },
  {
    id: 'kb-faq-fasting',
    category: 'FAQ',
    title: 'Fasting Guidelines Before Blood Tests',
    content: 'Fasting lipid and fasting blood glucose tests require 8-12 hours of water-only fasting prior to blood collection. Plain water is permitted. Take regular morning medications unless instructed otherwise by physician.',
    keywords: ['fasting', 'empty stomach', 'water', 'breakfast', 'medication', 'blood test prep'],
  }
];

// SimpleTF-IDF & Cosine Similarity vector search helper
export class VectorRAGEngine {
  static search(query: string, topK: number = 3): { chunk: KnowledgeChunk; score: number }[] {
    const tokens = query.toLowerCase().split(/\W+/).filter(t => t.length > 2);
    
    if (tokens.length === 0) {
      return HEALTHCARE_KNOWLEDGE_BASE.slice(0, topK).map(chunk => ({ chunk, score: 0.5 }));
    }

    const scored = HEALTHCARE_KNOWLEDGE_BASE.map(chunk => {
      let score = 0;
      const textToSearch = `${chunk.title} ${chunk.content} ${chunk.keywords.join(' ')}`.toLowerCase();
      
      tokens.forEach(token => {
        // Keyword match bonus
        if (chunk.keywords.some(kw => kw.includes(token) || token.includes(kw))) {
          score += 4.0;
        }
        // Title match bonus
        if (chunk.title.toLowerCase().includes(token)) {
          score += 3.0;
        }
        // General text match
        if (textToSearch.includes(token)) {
          score += 1.5;
        }
      });

      return { chunk, score };
    });

    // Sort descending by score
    scored.sort((a, b) => b.score - a.score);

    return scored.slice(0, topK);
  }

  static getKnowledgeContext(query: string): string {
    const results = this.search(query, 3);
    return results.map(r => `[Resource: ${r.chunk.title}]\n${r.chunk.content}`).join('\n\n');
  }
}

// resources/js/Components/projects/ImpactStats.jsx
// Section « Nos impacts » — 5 statistiques

import * as Icons from 'lucide-react';
import { IMPACTS } from '../../data/site';
import SectionTitle from '../ui/SectionTitle';

function ImpactItem({ impact }) {
  const IconComp = Icons[impact.icon] || Icons.Star;
  return (
    <div className="flex flex-col items-center text-center gap-1 p-3">
      <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-1">
        <IconComp size={22} className="text-orange-500" aria-hidden="true" />
      </div>
      <p className="font-heading font-bold text-navy-700 text-xl leading-tight whitespace-pre-line">
        {impact.valeur}
      </p>
      {impact.label && (
        <p className="text-xs text-av-muted leading-snug whitespace-pre-line">{impact.label}</p>
      )}
    </div>
  );
}

export default function ImpactStats() {
  return (
    <section className="py-8 bg-av-bg" aria-labelledby="impacts-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle id="impacts-title" className="mb-6">Nos impacts</SectionTitle>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {IMPACTS.map((impact, i) => (
            <ImpactItem key={i} impact={impact} />
          ))}
        </div>
      </div>
    </section>
  );
}

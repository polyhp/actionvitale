// resources/js/Components/home/WhyChooseCard.jsx
// Carte « Pourquoi choisir ACTION VITALE ? » — marine avec bordure dorée

import { Check, Trophy } from 'lucide-react';
import { WHY_AV } from '../../data/site';

export default function WhyChooseCard() {
  return (
    <div
      className="bg-navy-700 rounded-card-lg border-2 border-gold-500 p-6 relative overflow-hidden h-full"
      aria-labelledby="why-av-title"
    >
      {/* Icône trophée en filigrane */}
      <Trophy
        size={80}
        className="absolute right-4 bottom-4 text-gold-500 opacity-10 pointer-events-none"
        aria-hidden="true"
      />

      <h3 id="why-av-title" className="font-heading font-bold text-av-white text-lg mb-5 leading-snug">
        Pourquoi choisir<br />
        <span className="text-yellow-500">ACTION VITALE ?</span>
      </h3>

      <ul className="space-y-3 list-none m-0 p-0">
        {WHY_AV.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-0.5 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
              <Check size={12} className="text-av-white" strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="text-sm text-av-white/90 leading-snug">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

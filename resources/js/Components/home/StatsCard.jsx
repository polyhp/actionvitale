// resources/js/Components/home/StatsCard.jsx
// Carte marine « ACTION VITALE en chiffres »

import * as Icons from 'lucide-react';
import { STATS } from '../../data/site';

function StatItem({ stat }) {
  const IconComp = Icons[stat.icon] || Icons.Star;
  return (
    <div className="flex flex-col items-center text-center gap-1 p-3">
      <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center mb-1">
        <IconComp size={20} className="text-orange-500" aria-hidden="true" />
      </div>
      <p className="font-heading font-bold text-av-white text-xl leading-tight whitespace-pre-line">
        {stat.valeur}
      </p>
      {stat.label && (
        <p className="text-xs text-av-white/70 leading-snug">{stat.label}</p>
      )}
    </div>
  );
}

export default function StatsCard() {
  return (
    <div className="bg-navy-700 rounded-card-lg p-5 h-full" aria-labelledby="stats-title">
      <h3 id="stats-title" className="font-heading font-bold text-av-white text-center text-base mb-4">
        <span className="text-yellow-500">ACTION VITALE</span> en chiffres
      </h3>

      <div className="grid grid-cols-2 gap-1">
        {STATS.map((s, i) => (
          <StatItem key={i} stat={s} />
        ))}
      </div>
    </div>
  );
}

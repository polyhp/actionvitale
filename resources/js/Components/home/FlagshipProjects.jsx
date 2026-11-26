// resources/js/Components/home/FlagshipProjects.jsx
// Section « Nos projets phares » — 2 cartes côte à côte

import { Link } from '@inertiajs/react';
import { ArrowRight, Settings } from 'lucide-react';
import { PROJETS_PHARES } from '../../data/site';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';

function ProjectMiniCard({ projet }) {
  return (
    <article className="flex-1 bg-av-white rounded-card shadow-card overflow-hidden flex flex-col">
      {/* Photo */}
      <div className="relative h-32 bg-gradient-to-br from-navy-700 to-blue-500">
        <img
          src={projet.image}
          alt={projet.alt}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        {/* Badge orange */}
        <div className="absolute bottom-2 left-2 bg-orange-500 text-av-white text-xs font-heading font-bold px-2 py-0.5 rounded-full">
          {projet.sousTitre}
        </div>
      </div>

      {/* Contenu */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex items-center gap-2">
          <Settings size={16} className="text-orange-500 flex-shrink-0" aria-hidden="true" />
          <h4 className="font-heading font-bold text-navy-700 text-sm">{projet.nom}</h4>
        </div>
        <p className="text-xs text-av-muted leading-relaxed flex-1">{projet.description}</p>
        <Button as={Link} href={projet.href} variant="yellow" size="sm" className="self-start">
          En savoir plus <ArrowRight size={13} aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}

export default function FlagshipProjects() {
  return (
    <div className="flex flex-col h-full">
      <SectionTitle className="mb-5 text-sm">Nos projets phares</SectionTitle>
      <div className="flex flex-col sm:flex-row gap-4 flex-1">
        {PROJETS_PHARES.map((p) => (
          <ProjectMiniCard key={p.id} projet={p} />
        ))}
      </div>
    </div>
  );
}

// resources/js/Components/projects/ProjectCard.jsx
// Carte projet complète — 3 variantes de bordure (orange, purple, blue)

import { Link } from '@inertiajs/react';
import { ArrowRight, Check } from 'lucide-react';
import Button from '../ui/Button';

const BORDER_CLASSES = {
  orange: 'border-orange-500',
  purple: 'border-purple-500',
  blue: 'border-blue-500',
};

export default function ProjectCard({ projet }) {
  const borderClass = BORDER_CLASSES[projet.couleurBordure] || 'border-orange-500';

  return (
    <article
      className={`bg-av-white rounded-card shadow-card border-2 ${borderClass} overflow-hidden flex flex-col`}
      aria-labelledby={`project-${projet.id}-title`}
    >
      {/* Photo */}
      <div className="relative h-48 bg-gradient-to-br from-navy-700 to-blue-500">
        <img
          src={projet.image}
          alt={projet.alt}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>

      {/* Contenu */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        {/* Badge sous-titre */}
        <div className="inline-block bg-orange-500 text-av-white text-xs font-heading font-bold px-3 py-1 rounded-full self-start">
          {projet.sousTitre}
        </div>

        <h3 id={`project-${projet.id}-title`} className="font-heading font-bold text-navy-700 text-lg">
          {projet.nom}
        </h3>

        <p className="text-sm text-av-muted leading-relaxed">{projet.description}</p>

        {/* Points */}
        {projet.points && (
          <ul className="space-y-2 list-none m-0 p-0">
            {projet.points.map((point, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-0.5 w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                  <Check size={10} className="text-av-white" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-sm text-av-text">{point}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-2">
          <Button as={Link} href={projet.href} variant="yellow" size="md">
            En savoir plus <ArrowRight size={15} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}

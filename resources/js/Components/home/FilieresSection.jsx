// resources/js/Components/home/FilieresSection.jsx
// Section « Nos filières de formation » — 9 cartes avec photo + icône + libellé

import * as Icons from 'lucide-react';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { FILIERES } from '../../data/site';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';

/* Carte filière individuelle */
function FiliereCard({ filiere }) {
  const IconComp = Icons[filiere.icon] || Icons.BookOpen;

  return (
    <div className="flex-shrink-0 w-32 sm:w-36 flex flex-col items-center bg-av-white rounded-card shadow-card overflow-hidden hover:shadow-card-hover transition-shadow">
      {/* Photo placeholder */}
      <div className="w-full h-24 bg-gradient-to-br from-navy-700 to-blue-500 relative overflow-hidden">
        <img
          src={filiere.image}
          alt={filiere.alt}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            /* Placeholder si image absente */
            e.target.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-700/60 to-blue-500/60" aria-hidden="true" />
        <IconComp
          size={28}
          className="absolute inset-0 m-auto text-av-white opacity-60"
          aria-hidden="true"
        />
      </div>

      {/* Icône + libellé */}
      <div className="p-2 flex flex-col items-center gap-1 text-center">
        <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center">
          <IconComp size={16} className="text-orange-500" aria-hidden="true" />
        </div>
        <p className="text-xs font-heading font-semibold text-navy-700 leading-tight whitespace-pre-line">
          {filiere.label}
        </p>
      </div>
    </div>
  );
}

export default function FilieresSection() {
  return (
    <section className="py-10 bg-av-bg" aria-labelledby="filieres-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* En-tête : titre + bouton */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-7">
          <SectionTitle id="filieres-title" className="flex-1">
            Nos filières de formation
          </SectionTitle>
          <Button as={Link} href="/formation/filieres" variant="yellow" size="md" className="flex-shrink-0">
            Voir toutes les filières <ArrowRight size={15} aria-hidden="true" />
          </Button>
        </div>

        {/* Carrousel horizontal (mobile) / grille (desktop) */}
        <div
          className="
            flex gap-3
            overflow-x-auto filiere-scroll
            sm:grid sm:grid-cols-3
            md:grid-cols-5
            lg:grid-cols-9
            sm:overflow-x-visible
            pb-2 sm:pb-0
          "
          role="list"
        >
          {FILIERES.map((f) => (
            <div key={f.id} role="listitem">
              <FiliereCard filiere={f} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

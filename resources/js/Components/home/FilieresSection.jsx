// resources/js/Components/home/FilieresSection.jsx
// Section « Nos filières de formation » — dynamique depuis l'admin (fallback statique)

import * as Icons from 'lucide-react';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { FILIERES } from '../../data/site';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';

/* Carte filière individuelle */
function FiliereCard({ filiere }) {
  const IconComp = Icons[filiere.icon] || GraduationCap;
  const href = filiere.isDynamic ? `/formations/${filiere.id}` : '/formations';

  return (
    <Link
      href={href}
      className="flex-shrink-0 w-36 sm:w-full flex flex-col items-center bg-av-white rounded-card shadow-card overflow-hidden hover:shadow-card-hover transition-shadow"
    >
      {/* Photo */}
      <div className="w-full h-24 bg-gradient-to-br from-navy-700 to-blue-500 relative overflow-hidden">
        {filiere.image ? (
          <img
            src={filiere.image}
            alt={filiere.alt}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-700/40 to-blue-500/40" aria-hidden="true" />
        {!filiere.image && (
          <IconComp
            size={28}
            className="absolute inset-0 m-auto text-av-white opacity-70"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Icône + libellé + prix */}
      <div className="p-2.5 flex flex-col items-center gap-1 text-center flex-1 w-full">
        <div className="w-7 h-7 rounded-full bg-orange-500/10 flex items-center justify-center">
          <IconComp size={14} className="text-orange-500" aria-hidden="true" />
        </div>
        <p className="text-xs font-heading font-semibold text-navy-700 leading-tight whitespace-pre-line line-clamp-2">
          {filiere.label}
        </p>
        {filiere.prix !== undefined && (
          <p className="text-[11px] font-bold text-orange-500 mt-auto">
            {filiere.prix ? `${Number(filiere.prix).toLocaleString('fr-FR')} FCFA` : 'Gratuit'}
          </p>
        )}
      </div>
    </Link>
  );
}

export default function FilieresSection() {
  const { formations = [] } = usePage().props;

  const items = formations.length > 0
    ? formations.map((f) => ({
        id: f.id,
        label: f.titre,
        image: f.image_url,
        alt: f.titre,
        prix: f.prix,
        isDynamic: true,
      }))
    : FILIERES;

  return (
    <section className="py-10 bg-av-bg" aria-labelledby="filieres-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* En-tête : titre + bouton */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-7">
          <SectionTitle id="filieres-title" className="flex-1">
            Nos filières de formation
          </SectionTitle>
          <Button as={Link} href="/formations" variant="yellow" size="md" className="flex-shrink-0">
            Voir toutes les formations <ArrowRight size={15} aria-hidden="true" />
          </Button>
        </div>

        {/* Carrousel horizontal (mobile) / grille (desktop) */}
        <div
          className="
            flex gap-3
            overflow-x-auto filiere-scroll
            sm:grid sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-6
            sm:overflow-x-visible
            pb-2 sm:pb-0
          "
          role="list"
        >
          {items.map((f) => (
            <div key={f.id} role="listitem">
              <FiliereCard filiere={f} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

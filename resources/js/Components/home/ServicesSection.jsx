// resources/js/Components/home/ServicesSection.jsx
// Section « Nos prestations » — dynamique depuis l'admin (fallback statique)

import * as Icons from 'lucide-react';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { PRESTATIONS } from '../../data/site';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';

function ServiceCard({ prestation }) {
  const IconComp = Icons[prestation.icon] || Icons.Star;

  return (
    <div className="flex flex-col items-center gap-2 bg-av-white rounded-card shadow-card overflow-hidden hover:shadow-card-hover transition-shadow">
      <div className="w-full h-20 bg-gradient-to-br from-orange-500 to-orange-400 relative overflow-hidden">
        {prestation.image && (
          <img
            src={prestation.image}
            alt={prestation.alt}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        )}
        <div className="absolute inset-0 bg-navy-900/30" aria-hidden="true" />
      </div>
      <div className="px-2 pb-3 flex flex-col items-center gap-1 text-center">
        <div className="w-8 h-8 -mt-4 rounded-full bg-orange-500 flex items-center justify-center shadow-card z-10">
          <IconComp size={16} className="text-av-white" aria-hidden="true" />
        </div>
        <p className="text-xs font-heading font-semibold text-navy-700 leading-tight whitespace-pre-line mt-1">
          {prestation.label}
        </p>
        {prestation.description && (
          <p className="text-xs text-av-muted line-clamp-2">{prestation.description}</p>
        )}
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const { prestations = [] } = usePage().props;

  const items = prestations.length > 0
    ? prestations.map((p) => ({
        id: p.id,
        label: p.titre,
        description: p.description,
        icon: p.icone || 'Star',
        image: p.image_url,
        alt: p.titre,
      }))
    : PRESTATIONS;

  return (
    <div>
      <SectionTitle className="mb-5">Nos prestations</SectionTitle>
      <div className="grid grid-cols-2 gap-3 mb-5">
        {items.map((p) => (
          <ServiceCard key={p.id} prestation={p} />
        ))}
      </div>
      <Button as={Link} href="/prestations" variant="yellow" size="sm" className="w-full justify-center">
        Découvrir toutes nos prestations <ArrowRight size={13} aria-hidden="true" />
      </Button>
    </div>
  );
}

// resources/js/Components/home/PartnersSection.jsx
// Section « Nos partenaires » — dynamique depuis l'admin (fallback statique)

import { Link, usePage } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { PARTENAIRES } from '../../data/site';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';

function PartnerCard({ partenaire }) {
  return (
    <div className="bg-av-white rounded-card shadow-card flex flex-col items-center justify-center gap-2 p-3 hover:shadow-card-hover transition-shadow aspect-square">
      {partenaire.image ? (
        <img
          src={partenaire.image}
          alt={partenaire.alt}
          className="max-h-10 max-w-full object-contain"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      ) : null}
      <p className="text-xs text-av-muted text-center leading-tight font-heading font-semibold line-clamp-2">
        {partenaire.nom}
      </p>
    </div>
  );
}

export default function PartnersSection() {
  const { partenaires = [] } = usePage().props;

  const items = partenaires.length > 0
    ? partenaires.map((p) => ({
        id: p.id,
        nom: p.nom,
        image: p.logo_url,
        alt: p.nom,
      }))
    : PARTENAIRES;

  return (
    <div>
      <SectionTitle className="mb-5">Nos partenaires</SectionTitle>
      <div className="grid grid-cols-3 gap-2 mb-5">
        {items.map((p) => (
          <PartnerCard key={p.id} partenaire={p} />
        ))}
      </div>
      <Button as={Link} href="/partenaires" variant="yellow" size="sm" className="w-full justify-center">
        Voir tous nos partenaires <ArrowRight size={13} aria-hidden="true" />
      </Button>
    </div>
  );
}

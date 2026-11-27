// resources/js/Components/home/NewsSection.jsx
// Section « Nos dernières actualités » — dynamique depuis l'admin (fallback statique)

import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { ACTUALITES } from '../../data/site';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';

function NewsItem({ actu }) {
  return (
    <article className="flex gap-3 items-start py-3 border-b border-gray-100 last:border-0">
      <div className="w-16 h-14 rounded-lg bg-gradient-to-br from-navy-700 to-blue-500 flex-shrink-0 overflow-hidden">
        {actu.image && (
          <img
            src={actu.image}
            alt={actu.alt}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <Link href={actu.href} className="block font-heading font-semibold text-sm text-navy-700 hover:text-orange-500 transition-colors leading-snug line-clamp-2">
          {actu.titre}
        </Link>
        <div className="flex items-center gap-1 mt-1 text-xs text-av-muted">
          <CalendarDays size={11} aria-hidden="true" />
          <time>{actu.date}</time>
        </div>
      </div>
    </article>
  );
}

export default function NewsSection() {
  const { actualites = [] } = usePage().props;

  const items = actualites.length > 0
    ? actualites.map((a) => ({
        id: a.id,
        titre: a.titre,
        date: a.date,
        image: a.image_url,
        alt: a.titre,
        href: '/actualites',
      }))
    : ACTUALITES;

  return (
    <div>
      <SectionTitle className="mb-4">Nos dernières actualités</SectionTitle>
      <div className="bg-av-white rounded-card shadow-card p-4 mb-4">
        {items.map((a) => (
          <NewsItem key={a.id} actu={a} />
        ))}
      </div>
      <Button as={Link} href="/actualites" variant="orange" size="sm" className="w-full justify-center">
        Toutes les actualités <ArrowRight size={13} aria-hidden="true" />
      </Button>
    </div>
  );
}

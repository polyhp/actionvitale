// resources/js/Components/layout/Footer.jsx
// Pied de page ACTION VITALE

import { Link } from '@inertiajs/react';
import AVLogo from '../ui/AVLogo';
import { CONTACT, NAV_ITEMS } from '../../data/site';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-av-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Colonne 1 : Logo + description */}
          <div>
            <AVLogo className="h-12 w-auto mb-4" />
            <p className="text-sm text-av-muted leading-relaxed mt-3">
              Centre de formation professionnelle et structure de projets, engagé dans le développement
              des compétences et l'autonomisation des jeunes.
            </p>
          </div>

          {/* Colonne 2 : Navigation rapide */}
          <div>
            <h3 className="font-heading font-bold text-yellow-500 mb-4 text-sm uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2 list-none m-0 p-0">
              {NAV_ITEMS.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-av-muted hover:text-yellow-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Projets */}
          <div>
            <h3 className="font-heading font-bold text-yellow-500 mb-4 text-sm uppercase tracking-wider">
              Nos projets
            </h3>
            <ul className="space-y-2 list-none m-0 p-0">
              <li>
                <Link href="/projets/emve-benin" className="text-sm text-av-muted hover:text-yellow-500 transition-colors">
                  EMVE-BENIN
                </Link>
              </li>
              <li>
                <Link href="/projets/cata-afrique" className="text-sm text-av-muted hover:text-yellow-500 transition-colors">
                  CATA-AFRIQUE 2027
                </Link>
              </li>
              <li>
                <Link href="/projets/av-fashion" className="text-sm text-av-muted hover:text-yellow-500 transition-colors">
                  AV FASHION
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Contact */}
          <div>
            <h3 className="font-heading font-bold text-yellow-500 mb-4 text-sm uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3 list-none m-0 p-0">
              <li className="flex gap-2 text-sm text-av-muted">
                <MapPin size={14} className="text-orange-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                {CONTACT.adresse}
              </li>
              <li className="flex gap-2 text-sm text-av-muted">
                <Phone size={14} className="text-orange-500 flex-shrink-0" aria-hidden="true" />
                <span>
                  <a href={`tel:${CONTACT.telephones[0]}`} className="hover:text-yellow-500 transition-colors">
                    {CONTACT.telephones[0]}
                  </a>
                  {' / '}
                  <a href={`tel:${CONTACT.telephones[1]}`} className="hover:text-yellow-500 transition-colors">
                    {CONTACT.telephones[1]}
                  </a>
                </span>
              </li>
              <li className="flex gap-2 text-sm text-av-muted">
                <Mail size={14} className="text-orange-500 flex-shrink-0" aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-yellow-500 transition-colors">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex gap-2 text-sm text-av-muted">
                <Globe size={14} className="text-orange-500 flex-shrink-0" aria-hidden="true" />
                <a href={`https://${CONTACT.site}`} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition-colors">
                  {CONTACT.site}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre de séparation dorée */}
        <div className="border-t border-gold-500/30 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-av-muted">
            © {year} ACTION VITALE — Tous droits réservés.
          </p>
          <p className="text-xs text-av-muted">
            Plateforme CATA-AFRIQUE 2027 — Bénin
          </p>
        </div>
      </div>
    </footer>
  );
}

// resources/js/Components/layout/Topbar.jsx
// Barre supérieure : coordonnées + réseaux sociaux

import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import { CONTACT } from '../../data/site';

/* Icônes SVG réseaux sociaux (lucide-react ne les fournit pas) */
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.75a8.19 8.19 0 0 0 4.79 1.53V6.84a4.85 4.85 0 0 1-1.02-.15z"/>
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#071B4D"/>
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="12" height="12" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="3"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
}

const SOCIALS = [
  { label: 'Facebook', Icon: FacebookIcon, href: 'https://facebook.com' },
  { label: 'TikTok', Icon: TikTokIcon, href: 'https://tiktok.com' },
  { label: 'YouTube', Icon: YoutubeIcon, href: 'https://youtube.com' },
  { label: 'Instagram', Icon: InstagramIcon, href: 'https://instagram.com' },
];

export default function Topbar() {
  return (
    <div className="bg-av-white border-b border-gray-100 py-1.5 hidden md:block" role="complementary" aria-label="Informations de contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">

        {/* Gauche : adresse + téléphones + email + site */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-av-muted">

          {/* Adresse */}
          <span className="flex items-center gap-1">
            <MapPin size={12} className="text-orange-500 flex-shrink-0" aria-hidden="true" />
            <span>{CONTACT.adresse}</span>
          </span>

          {/* Téléphones */}
          <span className="flex items-center gap-1">
            <Phone size={12} className="text-orange-500 flex-shrink-0" aria-hidden="true" />
            <a href={`tel:${CONTACT.telephones[0]}`} className="hover:text-orange-500 transition-colors">
              {CONTACT.telephones[0]}
            </a>
            {' / '}
            <a href={`tel:${CONTACT.telephones[1]}`} className="hover:text-orange-500 transition-colors">
              {CONTACT.telephones[1]}
            </a>
          </span>

          {/* Email */}
          <span className="flex items-center gap-1">
            <Mail size={12} className="text-orange-500 flex-shrink-0" aria-hidden="true" />
            <a href={`mailto:${CONTACT.email}`} className="hover:text-orange-500 transition-colors">
              {CONTACT.email}
            </a>
          </span>

          {/* Site web */}
          <span className="flex items-center gap-1">
            <Globe size={12} className="text-orange-500 flex-shrink-0" aria-hidden="true" />
            <a href={`https://${CONTACT.site}`} target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors">
              {CONTACT.site}
            </a>
          </span>
        </div>

        {/* Droite : icônes réseaux sociaux */}
        <div className="flex items-center gap-1.5" aria-label="Réseaux sociaux">
          {SOCIALS.map(({ label, Icon, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-6 h-6 rounded-full bg-navy-700 flex items-center justify-center hover:bg-orange-500 transition-colors text-av-white"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

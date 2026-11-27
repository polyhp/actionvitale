// resources/js/Components/layout/Footer.jsx
// Pied de page ACTION VITALE — avec Newsletter et bouton Connexion Admin

import { Link, useForm, usePage } from '@inertiajs/react';
import AVLogo from '../ui/AVLogo';
import { InlineSpinner } from '../ui/ActionLoader';
import { CONTACT, NAV_ITEMS } from '../../data/site';
import { MapPin, Phone, Mail, Globe, Send, Lock, CheckCircle } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const { flash } = usePage().props;
  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
  });

  function submitNewsletter(e) {
    e.preventDefault();
    post('/newsletter', {
      preserveScroll: true,
      onSuccess: () => reset('email'),
    });
  }

  return (
    <footer className="bg-navy-900 text-av-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Bandeau Newsletter */}
        <div className="bg-navy-700/70 border border-white/10 rounded-2xl p-6 sm:p-8 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-yellow-400 mb-1">
              Newsletter ACTION VITALE
            </p>
            <h3 className="font-heading font-bold text-xl text-white">
              Restez informé de nos prochaines rentrées & opportunités
            </h3>
            <p className="text-sm text-white/70 mt-1">
              Recevez nos nouvelles formations, dates de sessions et actualités CATA-AFRIQUE 2027.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[380px]">
            <form onSubmit={submitNewsletter} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                required
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
                placeholder="Votre adresse e-mail…"
                aria-label="Adresse e-mail pour la newsletter"
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <button
                type="submit"
                disabled={processing}
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors disabled:opacity-60 flex-shrink-0 cursor-pointer"
              >
                {processing ? <InlineSpinner /> : <Send size={15} />}
                {processing ? 'Envoi…' : "S'abonner"}
              </button>
            </form>
            {errors.email && (
              <p className="text-xs text-red-300 mt-2">{errors.email}</p>
            )}
            {flash?.newsletter_success && (
              <p className="text-xs text-green-300 mt-2 flex items-center gap-1.5">
                <CheckCircle size={14} className="flex-shrink-0" />
                {flash.newsletter_success}
              </p>
            )}
          </div>
        </div>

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

        {/* Barre de séparation dorée + Bouton Connexion Admin */}
        <div className="border-t border-gold-500/30 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-av-muted">
            © {year} ACTION VITALE — Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-av-muted">
              Plateforme CATA-AFRIQUE 2027 — Bénin
            </p>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white bg-white/10 hover:bg-orange-500 border border-white/15 px-3.5 py-1.5 rounded-full transition-colors"
            >
              <Lock size={12} aria-hidden="true" />
              Connexion Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

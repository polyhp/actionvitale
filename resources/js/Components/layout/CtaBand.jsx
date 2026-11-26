// resources/js/Components/layout/CtaBand.jsx
// Bandeau CTA bas : marine avec courbe dorée + 3 boutons

import { GraduationCap, FileText, Handshake } from 'lucide-react';
import { Link } from '@inertiajs/react';
import Button from '../ui/Button';

export default function CtaBand() {
  return (
    <section
      className="relative bg-navy-900 overflow-hidden py-10"
      aria-label="Appel à l'action"
    >
      {/* Courbe dorée décorative */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,80 Q300,0 600,80 T1200,80 L1200,160 L0,160 Z"
          fill="#D4A017"
        />
      </svg>

      {/* Contenu */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Texte */}
        <div className="flex items-center gap-4 text-av-white">
          <div className="bg-yellow-500 p-3 rounded-full flex-shrink-0">
            <GraduationCap size={28} className="text-navy-900" aria-hidden="true" />
          </div>
          <p className="font-heading font-bold text-lg md:text-xl leading-snug">
            Prêt à vous former, à collaborer<br className="hidden md:block" />
            ou à réaliser un projet avec{' '}
            <span className="text-yellow-500">ACTION VITALE</span> ?
          </p>
        </div>

        {/* Boutons */}
        <div className="flex flex-wrap items-center gap-3 justify-center">
          <Button as={Link} href="/formation/inscription" variant="yellow" size="md">
            <GraduationCap size={16} aria-hidden="true" />
            S'inscrire à une formation
          </Button>
          <Button as={Link} href="/contact" variant="outline-white" size="md">
            <FileText size={16} aria-hidden="true" />
            Demander un devis
          </Button>
          <Button as={Link} href="/partenaires" variant="orange" size="md">
            <Handshake size={16} aria-hidden="true" />
            Proposer un partenariat
          </Button>
        </div>
      </div>
    </section>
  );
}

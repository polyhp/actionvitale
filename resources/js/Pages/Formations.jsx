// resources/js/Pages/Formations.jsx
// Page publique — liste des formations dynamiques depuis la DB

import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import Container from '../Components/ui/Container';
import { Clock, Users, ArrowRight, GraduationCap } from 'lucide-react';

function FormationCard({ formation }) {
  const complet = formation.places_restantes === 0;

  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-shadow flex flex-col">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-navy-700 to-blue-500">
        {formation.image_url ? (
          <img src={formation.image_url} alt={formation.titre}
            className="w-full h-full object-cover" />
        ) : (
          <div className="flex items-center justify-center h-full">
            <GraduationCap size={48} className="text-white/40" />
          </div>
        )}
        {/* Badge catégorie */}
        {formation.categorie && (
          <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            {formation.categorie}
          </span>
        )}
        {/* Badge complet */}
        {complet && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Complet
          </span>
        )}
      </div>

      {/* Contenu */}
      <div className="p-5 flex flex-col flex-1">
        <Link href={`/formations/${formation.id}`} className="font-heading font-bold text-navy-700 hover:text-orange-500 text-lg mb-2 leading-snug transition-colors">
          {formation.titre}
        </Link>
        {formation.description && (
          <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
            {formation.description}
          </p>
        )}

        {/* Méta */}
        <div className="mt-auto space-y-2">
          <div className="flex items-center gap-4 text-xs text-gray-500">
            {formation.duree && (
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="text-orange-500" /> {formation.duree}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Users size={13} className="text-orange-500" />
              {formation.places_restantes} place{formation.places_restantes > 1 ? 's' : ''} restante{formation.places_restantes > 1 ? 's' : ''}
            </span>
          </div>

          {/* Prix */}
          <div className="flex items-center justify-between pt-3 border-t">
            <span className="font-black text-xl text-navy-700">
              {formation.prix ? `${Number(formation.prix).toLocaleString('fr-FR')} FCFA` : 'Gratuit'}
            </span>
            {!complet && (
              <Link
                href={`/inscription?formation=${formation.id}`}
                className="inline-flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-4 py-2 rounded-full transition-colors"
              >
                S'inscrire <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Formations({ formations }) {
  return (
    <>
      <Head title="Nos formations — ACTION VITALE" />

      {/* Hero */}
      <section className="bg-[#071B4D] py-16 text-white text-center">
        <Container>
          <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Centre de Formation
          </p>
          <h1 className="text-4xl font-black font-heading mb-4">
            Nos formations professionnelles
          </h1>
          <p className="text-white/70 max-w-xl mx-auto text-lg">
            Des formations pratiques et certifiantes pour construire votre avenir.
          </p>
        </Container>
      </section>

      {/* Grille */}
      <section className="py-12 bg-av-bg">
        <Container>
          {formations.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <GraduationCap size={56} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">Aucune formation disponible pour le moment.</p>
              <p className="text-sm mt-2">Revenez bientôt !</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {formations.map(f => (
                <FormationCard key={f.id} formation={f} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

Formations.layout = page => <AppLayout>{page}</AppLayout>;

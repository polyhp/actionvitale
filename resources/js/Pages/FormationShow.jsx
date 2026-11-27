// resources/js/Pages/FormationShow.jsx
// Page de détails d'une formation (image, affiche, programme, prix, inscription)

import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import Container from '../Components/ui/Container';
import { Clock, Users, ArrowLeft, ArrowRight, GraduationCap, Tag, ShieldCheck } from 'lucide-react';

export default function FormationShow({ formation }) {
  const complet = formation.places_restantes === 0;

  return (
    <>
      <Head title={`${formation.titre} — ACTION VITALE`} />

      {/* En-tête */}
      <section className="bg-[#071B4D] py-12 text-white">
        <Container>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-yellow-400 mb-5 transition-colors"
          >
            <ArrowLeft size={15} /> Retour à l'accueil
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            {formation.categorie && (
              <span className="inline-flex items-center gap-1.5 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                <Tag size={12} /> {formation.categorie}
              </span>
            )}
            {complet && (
              <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                Complet
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-black font-heading">{formation.titre}</h1>
        </Container>
      </section>

      {/* Contenu principal */}
      <section className="py-12 bg-av-bg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Colonne gauche : Description + Affiche */}
            <div className="lg:col-span-2 space-y-6">
              {formation.image_url && (
                <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                  <img
                    src={formation.image_url}
                    alt={formation.titre}
                    className="w-full h-72 sm:h-96 object-cover"
                  />
                </div>
              )}

              <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
                <h2 className="text-xl font-bold text-navy-700 mb-4 flex items-center gap-2">
                  <GraduationCap size={22} className="text-orange-500" />
                  À propos de cette formation
                </h2>
                {formation.description ? (
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {formation.description}
                  </p>
                ) : (
                  <p className="text-gray-500 italic">
                    Formation professionnelle pratique dispensée au centre ACTION VITALE.
                  </p>
                )}
              </div>

              {/* Affiche officielle si présente */}
              {formation.affiche_url && (
                <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
                  <h2 className="text-xl font-bold text-navy-700 mb-4">
                    Affiche officielle de la formation
                  </h2>
                  <img
                    src={formation.affiche_url}
                    alt={`Affiche ${formation.titre}`}
                    className="w-full max-h-[680px] object-contain rounded-xl border border-gray-100 bg-gray-50"
                  />
                </div>
              )}
            </div>

            {/* Colonne droite : Carte récapitulative & Inscription */}
            <aside className="bg-white rounded-2xl shadow-card p-6 space-y-5 sticky top-24 border border-gray-100">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Coût de la formation
                </p>
                <p className="text-3xl font-black text-navy-700 mt-1">
                  {formation.prix ? `${Number(formation.prix).toLocaleString('fr-FR')} FCFA` : 'Gratuit'}
                </p>
              </div>

              <div className="space-y-3 py-4 border-y border-gray-100 text-sm">
                {formation.duree && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 flex items-center gap-2">
                      <Clock size={15} className="text-orange-500" /> Durée
                    </span>
                    <span className="font-semibold text-gray-900">{formation.duree}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-2">
                    <Users size={15} className="text-orange-500" /> Places restantes
                  </span>
                  <span className="font-semibold text-gray-900">
                    {formation.places_restantes} / {formation.places_max}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Frais d'inscription</span>
                  <span className="font-bold text-orange-600">15 000 FCFA</span>
                </div>
              </div>

              {!complet ? (
                <Link
                  href={`/inscription?formation=${formation.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-6 rounded-xl shadow transition-colors"
                >
                  S'inscrire à cette formation <ArrowRight size={16} />
                </Link>
              ) : (
                <div className="text-center bg-red-50 text-red-600 font-semibold text-sm py-3 rounded-xl">
                  Aucune place disponible pour le moment
                </div>
              )}

              <p className="text-xs text-gray-500 flex items-start gap-2">
                <ShieldCheck size={15} className="text-green-600 flex-shrink-0 mt-0.5" />
                Paiement sécurisé en ligne des frais d'inscription (15 000 FCFA) avec reçu officiel ACTION VITALE envoyé par e-mail.
              </p>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

FormationShow.layout = (page) => <AppLayout>{page}</AppLayout>;

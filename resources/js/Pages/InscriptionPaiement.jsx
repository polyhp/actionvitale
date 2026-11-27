// resources/js/Pages/InscriptionPaiement.jsx
import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import Container from '../Components/ui/Container';
import { ActionLoaderOverlay, InlineSpinner } from '../Components/ui/ActionLoader';
import { CreditCard, AlertCircle, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export default function InscriptionPaiement({ inscription }) {
  const { flash } = usePage().props;
  const [loading, setLoading] = useState(false);

  function retry() {
    setLoading(true);
    router.post(`/inscription/${inscription.id}/paiement`, {}, {
      onFinish: () => setLoading(false),
    });
  }

  return (
    <>
      <Head title="Paiement des frais d'inscription — ACTION VITALE" />
      <ActionLoaderOverlay
        show={loading}
        title="Ouverture du guichet de paiement…"
        subtitle="Veuillez patienter pendant la connexion sécurisée."
      />

      <section className="py-16 bg-av-bg min-h-[65vh] flex items-center">
        <Container>
          <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-card p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <CreditCard size={24} className="text-orange-500" />
              </div>
              <div>
                <h1 className="text-xl font-black font-heading text-navy-700">
                  Finaliser votre inscription
                </h1>
                <p className="text-xs text-gray-500">Règlement sécurisé ACTION VITALE</p>
              </div>
            </div>

            {flash?.error && (
              <div className="mb-5 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3.5 text-sm">
                <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                <span>{flash.error}</span>
              </div>
            )}

            <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm mb-6">
              <p><span className="text-gray-500">Apprenant :</span> <strong>{inscription.nom_complet}</strong></p>
              <p><span className="text-gray-500">Formation :</span> <strong>{inscription.formation}</strong></p>
              <p><span className="text-gray-500">Email :</span> {inscription.email}</p>
              <div className="pt-2.5 mt-2 border-t flex items-center justify-between">
                <span className="font-semibold text-gray-700">Frais d'inscription</span>
                <span className="text-xl font-black text-orange-500">
                  {Number(inscription.frais_inscription).toLocaleString('fr-FR')} FCFA
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={retry}
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition-colors disabled:opacity-60 flex items-center justify-center gap-2 shadow-sm"
            >
              {loading ? <InlineSpinner /> : <CreditCard size={18} />}
              {loading ? 'Redirection sécurisée…' : `Payer ${Number(inscription.frais_inscription).toLocaleString('fr-FR')} FCFA`}
            </button>

            <p className="mt-3 text-xs text-center text-gray-500 flex items-center justify-center gap-1.5">
              <ShieldCheck size={14} className="text-green-600" />
              Votre reçu officiel ACTION VITALE vous sera envoyé par e-mail après paiement.
            </p>

            <div className="mt-5 text-center">
              <Link href="/formations" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-navy-700">
                <ArrowLeft size={14} /> Retour aux formations
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

InscriptionPaiement.layout = page => <AppLayout>{page}</AppLayout>;

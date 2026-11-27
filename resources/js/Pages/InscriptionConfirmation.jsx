// resources/js/Pages/InscriptionConfirmation.jsx
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import Container from '../Components/ui/Container';
import { CheckCircle, ArrowRight, MailCheck } from 'lucide-react';

export default function InscriptionConfirmation({ inscription }) {
  return (
    <>
      <Head title="Inscription confirmée — ACTION VITALE" />
      <section className="py-16 bg-av-bg min-h-[65vh] flex items-center">
        <Container>
          <div className="max-w-lg mx-auto text-center bg-white rounded-3xl shadow-card p-8 border border-gray-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-green-600" />
            </div>
            <h1 className="text-3xl font-black font-heading text-navy-700 mb-3">
              Inscription & paiement confirmés !
            </h1>
            <p className="text-gray-600 mb-5 text-sm leading-relaxed">
              Votre paiement des frais d'inscription (15 000 FCFA) a bien été reçu par <strong>ACTION VITALE</strong>. Votre dossier est désormais transmis à notre équipe pour validation finale.
            </p>

            {inscription && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-5 text-left text-sm space-y-2 mb-5">
                <div className="flex items-center justify-between border-b border-green-200 pb-2 mb-2">
                  <span className="text-green-800 font-bold">Reçu officiel ACTION VITALE</span>
                  <span className="font-mono text-xs font-bold bg-white text-green-800 px-2.5 py-1 rounded-full border border-green-200">
                    {inscription.numero_recu}
                  </span>
                </div>
                <p><span className="text-gray-600">Apprenant :</span> <strong>{inscription.nom_complet}</strong></p>
                <p><span className="text-gray-600">Formation :</span> <strong>{inscription.formation}</strong></p>
                <p><span className="text-gray-600">Date :</span> {inscription.paid_at}</p>
                <p><span className="text-gray-600">Montant payé :</span> <strong className="text-orange-600">{Number(inscription.frais_inscription).toLocaleString('fr-FR')} FCFA</strong></p>
              </div>
            )}

            <div className="flex items-center justify-center gap-2 text-xs text-navy-700 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-7">
              <MailCheck size={16} className="text-blue-600 flex-shrink-0" />
              <span>Un reçu officiel <strong>ACTION VITALE</strong> vient d'être envoyé à votre adresse e-mail.</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/formations"
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-full transition-colors">
                Voir d'autres formations <ArrowRight size={16} />
              </Link>
              <Link href="/"
                className="inline-flex items-center justify-center gap-2 border-2 border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white font-bold px-6 py-3 rounded-full transition-colors">
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

InscriptionConfirmation.layout = page => <AppLayout>{page}</AppLayout>;

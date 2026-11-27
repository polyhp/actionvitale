// resources/js/Pages/Admin/InvitationAccept.jsx
import { Head, Link, useForm } from '@inertiajs/react';
import { ActionLoaderOverlay, InlineSpinner } from '../../Components/ui/ActionLoader';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

export default function InvitationAccept({ invitation, invalid }) {
  const { data, setData, post, processing, errors } = useForm({
    prenom: '',
    nom: '',
    password: '',
    password_confirmation: '',
  });

  function submit(e) {
    e.preventDefault();
    post(`/admin/invitation/${invitation.token}`);
  }

  return (
    <>
      <Head title="Configurer votre compte — ACTION VITALE" />
      <ActionLoaderOverlay
        show={processing}
        title="Création de votre compte…"
        subtitle="Finalisation de votre accès administrateur ACTION VITALE."
      />

      <div className="min-h-screen flex items-center justify-center bg-[#071B4D] px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
          {invalid ? (
            <div className="text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                <AlertTriangle size={28} />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Invitation expirée ou invalide</h1>
              <p className="text-sm text-gray-500">
                Ce lien d'invitation n'est plus valide. Demandez à un administrateur ACTION VITALE de vous renvoyer une invitation.
              </p>
              <Link
                href="/"
                className="inline-block bg-orange-500 text-white font-bold text-sm px-5 py-2.5 rounded-xl"
              >
                Retour à l'accueil
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center mx-auto mb-3">
                  <ShieldCheck size={28} />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Configurer votre compte Admin</h1>
                <p className="text-xs text-gray-500 mt-1">{invitation.email}</p>
              </div>

              <form onSubmit={submit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Prénom *</label>
                    <input
                      type="text"
                      required
                      value={data.prenom}
                      onChange={(e) => setData('prenom', e.target.value)}
                      className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                    {errors.prenom && <p className="text-red-500 text-xs mt-1">{errors.prenom}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Nom *</label>
                    <input
                      type="text"
                      required
                      value={data.nom}
                      onChange={(e) => setData('nom', e.target.value)}
                      className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                    {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Mot de passe * (8 caractères min.)</label>
                  <input
                    type="password"
                    required
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Confirmer le mot de passe *</label>
                  <input
                    type="password"
                    required
                    value={data.password_confirmation}
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-60"
                >
                  {processing && <InlineSpinner />}
                  Activer mon compte
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}

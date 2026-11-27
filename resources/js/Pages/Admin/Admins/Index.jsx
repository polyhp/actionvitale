// resources/js/Pages/Admin/Admins/Index.jsx
import { Head, router, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { InlineSpinner } from '../../../Components/ui/ActionLoader';
import { UserPlus, Mail, Trash2, Copy, Check, Shield } from 'lucide-react';
import { useState } from 'react';

export default function AdminsIndex({ admins, invitations }) {
  const { flash } = usePage().props;
  const [copiedId, setCopiedId] = useState(null);

  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    role: 'gestionnaire',
  });

  function invite(e) {
    e.preventDefault();
    post('/admin/admins/invite', {
      onSuccess: () => reset('email'),
    });
  }

  function copyLink(id, url) {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <>
      <Head title="Administrateurs — ACTION VITALE" />

      {flash?.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
          {flash.success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inviter un nouvel admin */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <UserPlus size={18} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Inviter un admin</h2>
              <p className="text-xs text-gray-500">Envoi d'un lien de configuration par e-mail</p>
            </div>
          </div>

          <form onSubmit={invite} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">E-mail *</label>
              <input
                type="email"
                required
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
                placeholder="collegue@actionvitalebenin.com"
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Rôle *</label>
              <select
                value={data.role}
                onChange={(e) => setData('role', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option value="gestionnaire">Gestionnaire</option>
                <option value="super_admin">Super Administrateur</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl text-sm transition-colors disabled:opacity-60"
            >
              {processing ? <InlineSpinner /> : <Mail size={15} />}
              {processing ? 'Envoi…' : "Envoyer l'invitation"}
            </button>
          </form>
        </div>

        {/* Liste admins + invitations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b">
              <h2 className="font-bold text-gray-900">Équipe d'administration ({admins.length})</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {admins.map((a) => (
                <div key={a.id} className="px-6 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#071B4D] text-white font-bold flex items-center justify-center text-sm">
                      {a.name?.[0]?.toUpperCase() ?? 'A'}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{a.name}</p>
                      <p className="text-xs text-gray-500">{a.email}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#071B4D]">
                    <Shield size={12} />
                    {a.role === 'super_admin' ? 'Super Admin' : 'Gestionnaire'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Invitations en attente */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b">
              <h2 className="font-bold text-gray-900">Invitations en attente ({invitations.length})</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {invitations.map((inv) => (
                <div key={inv.id} className="px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{inv.email}</p>
                    <p className="text-xs text-gray-500">
                      Rôle : {inv.role} • Expire le {inv.expires_at}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyLink(inv.id, inv.setup_url)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-orange-600 bg-gray-100 hover:bg-orange-50 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {copiedId === inv.id ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
                      {copiedId === inv.id ? 'Copié' : 'Copier le lien'}
                    </button>
                    <button
                      type="button"
                      onClick={() => router.delete(`/admin/admins/invitations/${inv.id}`)}
                      className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg"
                      title="Annuler l'invitation"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
              {invitations.length === 0 && (
                <p className="px-6 py-8 text-center text-sm text-gray-400">
                  Aucune invitation en attente.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

AdminsIndex.layout = (page) => <AdminLayout title="Administrateurs">{page}</AdminLayout>;

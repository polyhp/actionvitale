// resources/js/Pages/Admin/Formations/Index.jsx
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';

export default function FormationsIndex({ formations, flash }) {
  function destroy(id, titre) {
    if (confirm(`Supprimer "${titre}" ?`)) {
      router.delete(`/admin/formations/${id}`);
    }
  }

  return (
    <>
      <Head title="Formations — Admin" />
      {flash?.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
          {flash.success}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Toutes les formations ({formations.length})</h2>
          <Link
            href="/admin/formations/create"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
          >
            <Plus size={16} /> Nouvelle formation
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-3 text-left">Formation</th>
                <th className="px-6 py-3 text-left">Catégorie</th>
                <th className="px-6 py-3 text-left">Prix</th>
                <th className="px-6 py-3 text-left">Durée</th>
                <th className="px-6 py-3 text-left">Inscrits</th>
                <th className="px-6 py-3 text-left">Statut</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {formations.map(f => (
                <tr key={f.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {f.image_url ? (
                        <img src={f.image_url} alt={f.titre}
                          className="w-12 h-12 rounded-xl object-cover border" />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                          Img
                        </div>
                      )}
                      <span className="font-semibold text-gray-900">{f.titre}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{f.categorie ?? '—'}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {f.prix ? `${Number(f.prix).toLocaleString('fr-FR')} FCFA` : 'Gratuit'}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{f.duree ?? '—'}</td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-orange-600">{f.nb_inscrits}</span>
                    <span className="text-gray-400">/{f.places_max}</span>
                  </td>
                  <td className="px-6 py-4">
                    {f.actif ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                        <Eye size={11} /> Publié
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-500 text-xs font-semibold rounded-full">
                        <EyeOff size={11} /> Masqué
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/formations/${f.id}/edit`}
                        className="p-2 text-gray-500 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                        title="Modifier"
                      >
                        <Edit2 size={15} />
                      </Link>
                      <button
                        onClick={() => destroy(f.id, f.titre)}
                        className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {formations.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                    Aucune formation. <Link href="/admin/formations/create" className="text-orange-500 underline">Créez-en une !</Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

FormationsIndex.layout = page => <AdminLayout title="Formations">{page}</AdminLayout>;

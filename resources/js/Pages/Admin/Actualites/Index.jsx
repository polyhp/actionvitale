// resources/js/Pages/Admin/Actualites/Index.jsx
import { Head, router, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { InlineSpinner } from '../../../Components/ui/ActionLoader';
import { Plus, Trash2, Upload, Eye, EyeOff, Edit2, X } from 'lucide-react';
import { useState } from 'react';

export default function ActualitesIndex({ actualites }) {
  const { flash } = usePage().props;
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState(null);

  const { data, setData, post, processing, errors, reset } = useForm({
    titre: '',
    resume: '',
    contenu: '',
    date_publication: '',
    actif: true,
    image: null,
  });

  function startEdit(a) {
    setEditing(a);
    setData({
      titre: a.titre ?? '',
      resume: a.resume ?? '',
      contenu: a.contenu ?? '',
      date_publication: a.date_publication ?? '',
      actif: a.actif ?? true,
      image: null,
    });
    setPreview(a.image_url ?? null);
  }

  function cancelEdit() {
    setEditing(null);
    reset();
    setPreview(null);
  }

  function submit(e) {
    e.preventDefault();
    const opts = {
      forceFormData: true,
      onSuccess: () => cancelEdit(),
    };
    if (editing) {
      post(`/admin/actualites/${editing.id}?_method=PUT`, opts);
    } else {
      post('/admin/actualites', opts);
    }
  }

  return (
    <>
      <Head title="Actualités — Admin" />
      {flash?.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
          {flash.success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">
              {editing ? 'Modifier l\'actualité' : 'Nouvelle actualité'}
            </h2>
            {editing && (
              <button type="button" onClick={cancelEdit} className="text-xs text-gray-500 hover:text-gray-800 flex items-center gap-1">
                <X size={14} /> Annuler
              </button>
            )}
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Titre *</label>
              <input
                type="text"
                required
                value={data.titre}
                onChange={(e) => setData('titre', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors.titre && <p className="text-red-500 text-xs mt-1">{errors.titre}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Date de publication</label>
              <input
                type="date"
                value={data.date_publication}
                onChange={(e) => setData('date_publication', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Résumé</label>
              <textarea
                rows={2}
                value={data.resume}
                onChange={(e) => setData('resume', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Contenu</label>
              <textarea
                rows={4}
                value={data.contenu}
                onChange={(e) => setData('contenu', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Image</label>
              {preview && (
                <img src={preview} alt="Aperçu" className="w-full h-32 object-cover rounded-xl mb-2 border" />
              )}
              <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-xl py-3 cursor-pointer hover:border-orange-400 text-xs text-gray-500">
                <Upload size={15} /> Choisir une image
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files[0];
                    if (f) {
                      setData('image', f);
                      setPreview(URL.createObjectURL(f));
                    }
                  }}
                />
              </label>
              {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={data.actif} onChange={(e) => setData('actif', e.target.checked)} className="accent-orange-500" />
              Publiée sur le site
            </label>

            <button
              type="submit"
              disabled={processing}
              className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl text-sm transition-colors disabled:opacity-60"
            >
              {processing ? <InlineSpinner /> : <Plus size={15} />}
              {editing ? 'Mettre à jour' : 'Publier l\'actualité'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b">
            <h2 className="font-bold text-gray-900">Actualités ({actualites.length})</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {actualites.map((a) => (
              <div key={a.id} className="px-6 py-4 flex items-center gap-4">
                {a.image_url ? (
                  <img src={a.image_url} alt={a.titre} className="w-16 h-12 rounded-xl object-cover border flex-shrink-0" />
                ) : (
                  <div className="w-16 h-12 rounded-xl bg-gray-100 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-900 truncate">{a.titre}</p>
                  <p className="text-xs text-gray-500">{a.date_label}</p>
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${a.actif ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {a.actif ? <Eye size={11} /> : <EyeOff size={11} />}
                  {a.actif ? 'Publiée' : 'Masquée'}
                </span>
                <button type="button" onClick={() => startEdit(a)} className="p-2 text-gray-500 hover:text-orange-500 rounded-lg">
                  <Edit2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => confirm(`Supprimer "${a.titre}" ?`) && router.delete(`/admin/actualites/${a.id}`)}
                  className="p-2 text-gray-500 hover:text-red-500 rounded-lg"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            {actualites.length === 0 && (
              <p className="px-6 py-10 text-center text-sm text-gray-400">Aucune actualité créée.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

ActualitesIndex.layout = (page) => <AdminLayout title="Actualités">{page}</AdminLayout>;

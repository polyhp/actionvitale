// resources/js/Pages/Admin/Partenaires/Index.jsx
import { Head, router, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { InlineSpinner } from '../../../Components/ui/ActionLoader';
import { Plus, Trash2, Upload, Eye, EyeOff, Edit2, X } from 'lucide-react';
import { useState } from 'react';

export default function PartenairesIndex({ partenaires }) {
  const { flash } = usePage().props;
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState(null);

  const { data, setData, post, processing, errors, reset } = useForm({
    nom: '',
    site_web: '',
    description: '',
    actif: true,
    logo: null,
  });

  function startEdit(p) {
    setEditing(p);
    setData({
      nom: p.nom ?? '',
      site_web: p.site_web ?? '',
      description: p.description ?? '',
      actif: p.actif ?? true,
      logo: null,
    });
    setPreview(p.logo_url ?? null);
  }

  function cancelEdit() {
    setEditing(null);
    reset();
    setPreview(null);
  }

  function submit(e) {
    e.preventDefault();
    const opts = { forceFormData: true, onSuccess: () => cancelEdit() };
    if (editing) {
      post(`/admin/partenaires/${editing.id}?_method=PUT`, opts);
    } else {
      post('/admin/partenaires', opts);
    }
  }

  return (
    <>
      <Head title="Partenaires — Admin" />
      {flash?.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
          {flash.success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">
              {editing ? 'Modifier le partenaire' : 'Nouveau partenaire'}
            </h2>
            {editing && (
              <button type="button" onClick={cancelEdit} className="text-xs text-gray-500 flex items-center gap-1">
                <X size={14} /> Annuler
              </button>
            )}
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Nom du partenaire *</label>
              <input
                type="text"
                required
                value={data.nom}
                onChange={(e) => setData('nom', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Site web (optionnel)</label>
              <input
                type="url"
                value={data.site_web}
                onChange={(e) => setData('site_web', e.target.value)}
                placeholder="https://..."
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors.site_web && <p className="text-red-500 text-xs mt-1">{errors.site_web}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Logo</label>
              {preview && <img src={preview} alt="Aperçu logo" className="h-16 object-contain rounded-lg mb-2 border p-1" />}
              <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-xl py-3 cursor-pointer hover:border-orange-400 text-xs text-gray-500">
                <Upload size={15} /> Choisir un logo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files[0];
                    if (f) {
                      setData('logo', f);
                      setPreview(URL.createObjectURL(f));
                    }
                  }}
                />
              </label>
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={data.actif} onChange={(e) => setData('actif', e.target.checked)} className="accent-orange-500" />
              Visible sur le site
            </label>

            <button
              type="submit"
              disabled={processing}
              className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl text-sm transition-colors disabled:opacity-60"
            >
              {processing ? <InlineSpinner /> : <Plus size={15} />}
              {editing ? 'Mettre à jour' : 'Ajouter le partenaire'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b">
            <h2 className="font-bold text-gray-900">Partenaires ({partenaires.length})</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {partenaires.map((p) => (
              <div key={p.id} className="px-6 py-4 flex items-center gap-4">
                {p.logo_url ? (
                  <img src={p.logo_url} alt={p.nom} className="w-14 h-12 rounded-xl object-contain border p-1 flex-shrink-0" />
                ) : (
                  <div className="w-14 h-12 rounded-xl bg-gray-100 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-900 truncate">{p.nom}</p>
                  {p.site_web && <p className="text-xs text-blue-600 truncate">{p.site_web}</p>}
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${p.actif ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {p.actif ? <Eye size={11} /> : <EyeOff size={11} />}
                  {p.actif ? 'Visible' : 'Masqué'}
                </span>
                <button type="button" onClick={() => startEdit(p)} className="p-2 text-gray-500 hover:text-orange-500 rounded-lg">
                  <Edit2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => confirm(`Supprimer "${p.nom}" ?`) && router.delete(`/admin/partenaires/${p.id}`)}
                  className="p-2 text-gray-500 hover:text-red-500 rounded-lg"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            {partenaires.length === 0 && (
              <p className="px-6 py-10 text-center text-sm text-gray-400">Aucun partenaire ajouté.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

PartenairesIndex.layout = (page) => <AdminLayout title="Partenaires">{page}</AdminLayout>;

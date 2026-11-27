// resources/js/Pages/Admin/Prestations/Index.jsx
import { Head, router, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { InlineSpinner } from '../../../Components/ui/ActionLoader';
import { Plus, Trash2, Upload, Eye, EyeOff, Edit2, X } from 'lucide-react';
import { useState } from 'react';

const ICONES = ['Star', 'Scissors', 'Printer', 'Calendar', 'Signpost', 'Briefcase', 'Sparkles', 'Wrench'];

export default function PrestationsIndex({ prestations }) {
  const { flash } = usePage().props;
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState(null);

  const { data, setData, post, processing, errors, reset } = useForm({
    titre: '',
    description: '',
    icone: 'Star',
    actif: true,
    image: null,
  });

  function startEdit(p) {
    setEditing(p);
    setData({
      titre: p.titre ?? '',
      description: p.description ?? '',
      icone: p.icone ?? 'Star',
      actif: p.actif ?? true,
      image: null,
    });
    setPreview(p.image_url ?? null);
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
      post(`/admin/prestations/${editing.id}?_method=PUT`, opts);
    } else {
      post('/admin/prestations', opts);
    }
  }

  return (
    <>
      <Head title="Prestations — Admin" />
      {flash?.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
          {flash.success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">
              {editing ? 'Modifier la prestation' : 'Nouvelle prestation'}
            </h2>
            {editing && (
              <button type="button" onClick={cancelEdit} className="text-xs text-gray-500 flex items-center gap-1">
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
                placeholder="Ex : Confection & Broderie Textile"
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors.titre && <p className="text-red-500 text-xs mt-1">{errors.titre}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Icône</label>
              <select
                value={data.icone}
                onChange={(e) => setData('icone', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                {ICONES.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
              <textarea
                rows={3}
                value={data.description}
                onChange={(e) => setData('description', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Image</label>
              {preview && <img src={preview} alt="Aperçu" className="w-full h-28 object-cover rounded-xl mb-2 border" />}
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
              {editing ? 'Mettre à jour' : 'Ajouter la prestation'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b">
            <h2 className="font-bold text-gray-900">Prestations ({prestations.length})</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {prestations.map((p) => (
              <div key={p.id} className="px-6 py-4 flex items-center gap-4">
                {p.image_url ? (
                  <img src={p.image_url} alt={p.titre} className="w-14 h-12 rounded-xl object-cover border flex-shrink-0" />
                ) : (
                  <div className="w-14 h-12 rounded-xl bg-orange-50 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-900 truncate">{p.titre}</p>
                  <p className="text-xs text-gray-500 truncate">{p.description}</p>
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${p.actif ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {p.actif ? <Eye size={11} /> : <EyeOff size={11} />}
                  {p.actif ? 'Visible' : 'Masquée'}
                </span>
                <button type="button" onClick={() => startEdit(p)} className="p-2 text-gray-500 hover:text-orange-500 rounded-lg">
                  <Edit2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => confirm(`Supprimer "${p.titre}" ?`) && router.delete(`/admin/prestations/${p.id}`)}
                  className="p-2 text-gray-500 hover:text-red-500 rounded-lg"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            {prestations.length === 0 && (
              <p className="px-6 py-10 text-center text-sm text-gray-400">Aucune prestation ajoutée.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

PrestationsIndex.layout = (page) => <AdminLayout title="Prestations">{page}</AdminLayout>;

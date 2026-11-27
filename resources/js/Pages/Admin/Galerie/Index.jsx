// resources/js/Pages/Admin/Galerie/Index.jsx
import { Head, router, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { InlineSpinner } from '../../../Components/ui/ActionLoader';
import { Plus, Trash2, Upload, Eye, EyeOff, Edit2, X } from 'lucide-react';
import { useState } from 'react';

export default function GalerieIndex({ galerie }) {
  const { flash } = usePage().props;
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState(null);
  const [previews, setPreviews] = useState([]);

  const { data, setData, post, processing, errors, reset } = useForm({
    sous_titre: '',
    categorie: '',
    actif: true,
    image: null,
    images: [],
  });

  function startEdit(g) {
    setEditing(g);
    setPreviews([]);
    setData({
      sous_titre: g.sous_titre ?? '',
      categorie: g.categorie ?? '',
      actif: g.actif ?? true,
      image: null,
      images: [],
    });
    setPreview(g.image_url ?? null);
  }

  function cancelEdit() {
    setEditing(null);
    reset();
    setPreview(null);
    setPreviews([]);
  }

  function handleMultipleFiles(e) {
    const selected = Array.from(e.target.files || []);
    if (!selected.length) return;
    const merged = [...data.images, ...selected];
    setData('images', merged);
    setPreviews((prev) => [
      ...prev,
      ...selected.map((file) => ({
        name: file.name,
        url: URL.createObjectURL(file),
      })),
    ]);
  }

  function removeQueuedImage(index) {
    setData('images', data.images.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  }

  function submit(e) {
    e.preventDefault();
    const opts = { forceFormData: true, onSuccess: () => cancelEdit() };
    if (editing) {
      post(`/admin/galerie/${editing.id}?_method=PUT`, opts);
    } else {
      post('/admin/galerie', opts);
    }
  }

  return (
    <>
      <Head title="Galerie — Admin" />
      {flash?.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
          {flash.success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">
              {editing ? 'Modifier la photo' : 'Ajouter à la galerie'}
            </h2>
            {editing && (
              <button type="button" onClick={cancelEdit} className="text-xs text-gray-500 flex items-center gap-1">
                <X size={14} /> Annuler
              </button>
            )}
          </div>

          <form onSubmit={submit} className="space-y-4">
            {editing ? (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Image (optionnel)
                </label>
                {preview && <img src={preview} alt="Aperçu" className="w-full h-36 object-cover rounded-xl mb-2 border" />}
                <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-xl py-3 cursor-pointer hover:border-orange-400 text-xs text-gray-500">
                  <Upload size={15} /> Remplacer la photo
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
            ) : (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Photos * (sélection multiple possible)
                </label>
                {previews.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    {previews.map((p, idx) => (
                      <div key={idx} className="relative group">
                        <img src={p.url} alt={p.name} className="w-full h-20 object-cover rounded-lg border" />
                        <button
                          type="button"
                          onClick={() => removeQueuedImage(idx)}
                          className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center shadow"
                          title="Retirer"
                        >
                          <X size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <label className="flex flex-col items-center justify-center gap-1 border-2 border-dashed border-gray-300 rounded-xl py-4 cursor-pointer hover:border-orange-400 hover:bg-orange-50/40 text-xs text-gray-500 transition-colors">
                  <Upload size={18} className="text-orange-500" />
                  <span className="font-medium">Choisir une ou plusieurs photos</span>
                  <span className="text-[11px] text-gray-400">JPG, PNG, WebP — max 4Mo par image</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    required={data.images.length === 0}
                    className="hidden"
                    onChange={handleMultipleFiles}
                  />
                </label>
                {(errors.images || errors['images.0']) && (
                  <p className="text-red-500 text-xs mt-1">{errors.images || errors['images.0']}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Sous-titre (optionnel)</label>
              <input
                type="text"
                value={data.sous_titre}
                onChange={(e) => setData('sous_titre', e.target.value)}
                placeholder="Ex : Atelier pratique de stylisme 2026"
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors.sous_titre && <p className="text-red-500 text-xs mt-1">{errors.sous_titre}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Catégorie (optionnel)</label>
              <input
                type="text"
                value={data.categorie}
                onChange={(e) => setData('categorie', e.target.value)}
                placeholder="Ex : Formations, Événements…"
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={data.actif} onChange={(e) => setData('actif', e.target.checked)} className="accent-orange-500" />
              Visible dans la galerie
            </label>

            <button
              type="submit"
              disabled={processing || (!editing && data.images.length === 0)}
              className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl text-sm transition-colors disabled:opacity-60"
            >
              {processing ? <InlineSpinner /> : <Plus size={15} />}
              {editing
                ? 'Mettre à jour'
                : data.images.length > 1
                  ? `Ajouter ${data.images.length} photos`
                  : 'Ajouter à la galerie'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-bold text-gray-900 mb-4">Photos de la galerie ({galerie.length})</h2>
          {galerie.length === 0 ? (
            <p className="py-12 text-center text-sm text-gray-400">Aucune photo dans la galerie.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {galerie.map((g) => (
                <div key={g.id} className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50 flex flex-col">
                  <img src={g.image_url} alt={g.sous_titre ?? 'Galerie'} className="w-full h-36 object-cover" />
                  <div className="p-3 flex-1 flex flex-col gap-2">
                    <p className="text-xs font-semibold text-gray-800 line-clamp-2">
                      {g.sous_titre || <span className="text-gray-400 italic">Sans sous-titre</span>}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-200/70">
                      <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${g.actif ? 'text-green-600' : 'text-gray-400'}`}>
                        {g.actif ? <Eye size={11} /> : <EyeOff size={11} />}
                        {g.actif ? 'Visible' : 'Masquée'}
                      </span>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => startEdit(g)} className="p-1.5 text-gray-500 hover:text-orange-500 rounded-lg">
                          <Edit2 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => confirm('Supprimer cette photo ?') && router.delete(`/admin/galerie/${g.id}`)}
                          className="p-1.5 text-gray-500 hover:text-red-500 rounded-lg"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

GalerieIndex.layout = (page) => <AdminLayout title="Galerie">{page}</AdminLayout>;

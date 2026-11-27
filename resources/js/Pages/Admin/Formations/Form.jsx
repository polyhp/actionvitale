// resources/js/Pages/Admin/Formations/Form.jsx
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { ActionLoaderOverlay, InlineSpinner } from '../../../Components/ui/ActionLoader';
import { Upload, X } from 'lucide-react';
import { useState } from 'react';

const CATEGORIES = [
  'Stylisme & Modélisme', 'Sérigraphie & Graphisme', 'Ébénisterie',
  'Cuisine & Pâtisserie', 'Coiffure & Beauté', 'Informatique',
  'Électricité', 'Plomberie', 'Maçonnerie', 'Autre',
];
const NIVEAUX = ['BEPC', 'BAC', 'Licence', 'Master', 'Sans diplôme exigé'];

export default function FormationForm({ formation }) {
  const isEdit = !!formation;
  const { data, setData, post, processing, errors } = useForm({
    titre:       formation?.titre ?? '',
    description: formation?.description ?? '',
    categorie:   formation?.categorie ?? '',
    duree:       formation?.duree ?? '',
    prix:        formation?.prix ?? '',
    places_max:  formation?.places_max ?? 20,
    actif:       formation?.actif ?? true,
    image:       null,
    affiche:     null,
  });

  const [preview, setPreview] = useState(formation?.image_url ?? null);
  const [affichePreview, setAffichePreview] = useState(formation?.affiche_url ?? null);

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    setData('image', file);
    setPreview(URL.createObjectURL(file));
  }

  function handleAffiche(e) {
    const file = e.target.files[0];
    if (!file) return;
    setData('affiche', file);
    setAffichePreview(URL.createObjectURL(file));
  }

  function submit(e) {
    e.preventDefault();
    const options = { forceFormData: true };
    if (isEdit) {
      post(`/admin/formations/${formation.id}?_method=PUT`, options);
    } else {
      post('/admin/formations', options);
    }
  }

  return (
    <>
      <Head title={isEdit ? 'Modifier la formation' : 'Nouvelle formation'} />
      <ActionLoaderOverlay
        show={processing}
        title={isEdit ? 'Mise à jour de la formation…' : 'Création de la formation…'}
        subtitle="Enregistrement des informations et de l'image en cours."
      />
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b">
            <h2 className="font-bold text-gray-900">
              {isEdit ? `Modifier : ${formation.titre}` : 'Nouvelle formation'}
            </h2>
          </div>

          <form onSubmit={submit} className="p-6 space-y-6">
            {/* Image + Affiche upload */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Image de couverture
                </label>
                <div className="relative">
                  {preview ? (
                    <div className="relative inline-block">
                      <img src={preview} alt="Aperçu" className="w-48 h-32 object-cover rounded-xl border" />
                      <button
                        type="button"
                        onClick={() => { setPreview(null); setData('image', null); }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-orange-400 hover:bg-orange-50 transition-colors">
                      <Upload size={22} className="text-gray-400 mb-1.5" />
                      <span className="text-xs text-gray-500 font-medium">Uploader une image</span>
                      <span className="text-[11px] text-gray-400">JPG, PNG, WebP — max 2Mo</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
                    </label>
                  )}
                  {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Affiche de la formation (optionnelle)
                </label>
                <div className="relative">
                  {affichePreview ? (
                    <div className="relative inline-block">
                      <img src={affichePreview} alt="Aperçu affiche" className="w-48 h-32 object-cover rounded-xl border" />
                      <button
                        type="button"
                        onClick={() => { setAffichePreview(null); setData('affiche', null); }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-orange-400 hover:bg-orange-50 transition-colors">
                      <Upload size={22} className="text-gray-400 mb-1.5" />
                      <span className="text-xs text-gray-500 font-medium">Uploader une affiche</span>
                      <span className="text-[11px] text-gray-400">JPG, PNG, WebP — max 4Mo</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleAffiche} />
                    </label>
                  )}
                  {errors.affiche && <p className="text-red-500 text-xs mt-1">{errors.affiche}</p>}
                </div>
              </div>
            </div>

            {/* Titre */}
            <Field label="Titre de la formation *" error={errors.titre}>
              <input
                type="text"
                value={data.titre}
                onChange={e => setData('titre', e.target.value)}
                className={input(errors.titre)}
                placeholder="Ex : Stylisme & Modélisme — Niveau débutant"
              />
            </Field>

            {/* Description */}
            <Field label="Description" error={errors.description}>
              <textarea
                value={data.description}
                onChange={e => setData('description', e.target.value)}
                rows={4}
                className={input(errors.description)}
                placeholder="Décrivez le contenu, les objectifs, le programme…"
              />
            </Field>

            {/* Catégorie + Durée */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Catégorie" error={errors.categorie}>
                <select
                  value={data.categorie}
                  onChange={e => setData('categorie', e.target.value)}
                  className={input(errors.categorie)}
                >
                  <option value="">— Choisir —</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="Durée" error={errors.duree}>
                <input
                  type="text"
                  value={data.duree}
                  onChange={e => setData('duree', e.target.value)}
                  className={input(errors.duree)}
                  placeholder="Ex : 3 mois, 6 semaines…"
                />
              </Field>
            </div>

            {/* Prix + Places */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Prix (FCFA)" error={errors.prix}>
                <input
                  type="number"
                  value={data.prix}
                  onChange={e => setData('prix', e.target.value)}
                  className={input(errors.prix)}
                  placeholder="0 = gratuit"
                  min="0"
                />
              </Field>
              <Field label="Nombre de places *" error={errors.places_max}>
                <input
                  type="number"
                  value={data.places_max}
                  onChange={e => setData('places_max', e.target.value)}
                  className={input(errors.places_max)}
                  min="1"
                />
              </Field>
            </div>

            {/* Actif */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setData('actif', !data.actif)}
                className={`relative w-11 h-6 rounded-full transition-colors ${data.actif ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${data.actif ? 'left-6' : 'left-1'}`} />
              </button>
              <label className="text-sm font-medium text-gray-700">
                {data.actif ? 'Formation publiée (visible sur le site)' : 'Formation masquée'}
              </label>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={processing}
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-colors disabled:opacity-60"
              >
                {processing && <InlineSpinner />}
                {processing ? 'Enregistrement…' : (isEdit ? 'Mettre à jour' : 'Créer la formation')}
              </button>
              <a href="/admin/formations" className="text-sm text-gray-500 hover:text-gray-700">Annuler</a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

function input(err) {
  return `w-full border ${err ? 'border-red-400' : 'border-gray-300'} rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition`;
}

FormationForm.layout = page => (
  <AdminLayout title={page?.props?.formation ? 'Modifier la formation' : 'Nouvelle formation'}>
    {page}
  </AdminLayout>
);

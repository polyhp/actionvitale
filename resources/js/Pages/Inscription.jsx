// resources/js/Pages/Inscription.jsx
// Formulaire d'inscription multi-étapes — ACTION VITALE

import { Head, useForm } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import Container from '../Components/ui/Container';
import { ActionLoaderOverlay, InlineSpinner } from '../Components/ui/ActionLoader';
import { Upload, X, ChevronRight, ChevronLeft, CheckCircle, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

const NIVEAUX = [
  'Sans diplôme', 'Certificat d\'études primaires', 'BEPC / Brevet',
  'BAC', 'BTS / DUT', 'Licence', 'Master', 'Doctorat',
];

export default function Inscription({ formations, preselect }) {
  const [step, setStep] = useState(1);
  const [piecePreview, setPiecePreview] = useState(null);

  const { data, setData, post, processing, errors } = useForm({
    formation_id:   preselect ?? '',
    nom:            '',
    prenom:         '',
    email:          '',
    telephone:      '',
    niveau_etude:   '',
    message:        '',
    piece_identite: null,
  });

  function handlePiece(e) {
    const file = e.target.files[0];
    if (!file) return;
    setData('piece_identite', file);
    if (file.type.startsWith('image/')) {
      setPiecePreview(URL.createObjectURL(file));
    } else {
      setPiecePreview('pdf');
    }
  }

  function submit(e) {
    e.preventDefault();
    post('/inscription', { forceFormData: true });
  }

  const selectedFormation = formations.find(f => String(f.id) === String(data.formation_id));

  const steps = ['Choisir une formation', 'Vos informations', 'Documents & envoi'];

  return (
    <>
      <Head title="S'inscrire — ACTION VITALE" />
      <ActionLoaderOverlay
        show={processing}
        title="Préparation de votre paiement…"
        subtitle="ACTION VITALE sécurise votre inscription et prépare l'espace de règlement (15 000 FCFA)."
      />

      {/* Hero */}
      <section className="bg-[#071B4D] py-12 text-white text-center">
        <Container>
          <h1 className="text-3xl font-black font-heading mb-2">Formulaire d'inscription</h1>
          <p className="text-white/60">Rejoignez le centre de formation ACTION VITALE</p>
        </Container>
      </section>

      <section className="py-12 bg-av-bg">
        <Container>
          <div className="max-w-2xl mx-auto">
            {/* Étapes */}
            <div className="flex items-center gap-2 mb-8">
              {steps.map((label, i) => {
                const n = i + 1;
                const done = step > n;
                const active = step === n;
                return (
                  <div key={n} className="flex items-center gap-2 flex-1 last:flex-none">
                    <div className={`flex items-center gap-2 ${active ? 'text-orange-500' : done ? 'text-green-600' : 'text-gray-400'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors
                        ${active ? 'border-orange-500 bg-orange-50' : done ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
                        {done ? <CheckCircle size={16} /> : n}
                      </div>
                      <span className="text-xs font-semibold hidden sm:block">{label}</span>
                    </div>
                    {i < steps.length - 1 && <div className="flex-1 h-0.5 bg-gray-200 mx-1" />}
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl shadow-card p-6 md:p-8">
              <form onSubmit={submit}>
                {/* ÉTAPE 1 — Formation */}
                {step === 1 && (
                  <div className="space-y-5">
                    <h2 className="font-bold text-xl text-navy-700">Choisissez une formation</h2>
                    <div className="space-y-3">
                      {formations.map(f => (
                        <label key={f.id}
                          className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all
                            ${String(data.formation_id) === String(f.id)
                              ? 'border-orange-500 bg-orange-50'
                              : 'border-gray-200 hover:border-orange-300'
                            }`}
                        >
                          <input
                            type="radio"
                            name="formation_id"
                            value={f.id}
                            checked={String(data.formation_id) === String(f.id)}
                            onChange={() => setData('formation_id', f.id)}
                            className="accent-orange-500"
                          />
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900">{f.titre}</p>
                            <p className="text-sm text-gray-500">
                              {f.prix ? `${Number(f.prix).toLocaleString('fr-FR')} FCFA` : 'Gratuit'}
                            </p>
                          </div>
                        </label>
                      ))}
                    </div>
                    {errors.formation_id && <p className="text-red-500 text-sm">{errors.formation_id}</p>}

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => data.formation_id && setStep(2)}
                        disabled={!data.formation_id}
                        className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold px-6 py-3 rounded-xl transition-colors"
                      >
                        Suivant <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ÉTAPE 2 — Informations */}
                {step === 2 && (
                  <div className="space-y-5">
                    <h2 className="font-bold text-xl text-navy-700">Vos informations personnelles</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Prénom *" error={errors.prenom}>
                        <input type="text" value={data.prenom}
                          onChange={e => setData('prenom', e.target.value)}
                          className={inp(errors.prenom)} placeholder="Jean" />
                      </Field>
                      <Field label="Nom *" error={errors.nom}>
                        <input type="text" value={data.nom}
                          onChange={e => setData('nom', e.target.value)}
                          className={inp(errors.nom)} placeholder="DUPONT" />
                      </Field>
                    </div>

                    <Field label="Email *" error={errors.email}>
                      <input type="email" value={data.email}
                        onChange={e => setData('email', e.target.value)}
                        className={inp(errors.email)} placeholder="jean.dupont@email.com" />
                    </Field>

                    <Field label="Téléphone *" error={errors.telephone}>
                      <input type="tel" value={data.telephone}
                        onChange={e => setData('telephone', e.target.value)}
                        className={inp(errors.telephone)} placeholder="+229 01 XX XX XX XX" />
                    </Field>

                    <Field label="Niveau d'étude *" error={errors.niveau_etude}>
                      <select value={data.niveau_etude}
                        onChange={e => setData('niveau_etude', e.target.value)}
                        className={inp(errors.niveau_etude)}>
                        <option value="">— Sélectionner —</option>
                        {NIVEAUX.map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </Field>

                    <Field label="Message (optionnel)" error={errors.message}>
                      <textarea value={data.message}
                        onChange={e => setData('message', e.target.value)}
                        rows={3} className={inp(errors.message)}
                        placeholder="Questions, besoins particuliers…" />
                    </Field>

                    <div className="flex justify-between pt-2">
                      <button type="button" onClick={() => setStep(1)}
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-100 transition-colors">
                        <ChevronLeft size={16} /> Retour
                      </button>
                      <button type="button"
                        onClick={() => {
                          if (data.nom && data.prenom && data.email && data.telephone && data.niveau_etude) setStep(3);
                        }}
                        className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-colors">
                        Suivant <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ÉTAPE 3 — Document + envoi */}
                {step === 3 && (
                  <div className="space-y-5">
                    <h2 className="font-bold text-xl text-navy-700">Pièce d'identité & envoi</h2>

                    {/* Récap */}
                    <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-sm space-y-1">
                      <p className="font-semibold text-orange-800 mb-1">Récapitulatif</p>
                      <p><span className="text-gray-600">Formation :</span> <strong>{selectedFormation?.titre}</strong></p>
                      <p><span className="text-gray-600">Apprenant :</span> <strong>{data.prenom} {data.nom}</strong></p>
                      <p><span className="text-gray-600">Email :</span> {data.email}</p>
                      <div className="pt-2 mt-2 border-t border-orange-200 flex items-center justify-between">
                        <span className="font-semibold text-orange-900">Frais d'inscription</span>
                        <span className="text-lg font-black text-orange-600">15 000 FCFA</span>
                      </div>
                      <p className="text-xs text-orange-700 pt-1 flex items-center gap-1.5">
                        <ShieldCheck size={14} className="flex-shrink-0" />
                        Paiement en ligne sécurisé requis avant validation. Un reçu ACTION VITALE vous sera envoyé par e-mail.
                      </p>
                    </div>

                    {/* Upload pièce */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Pièce d'identité (optionnelle) — JPG, PNG ou PDF, max 5Mo
                      </label>
                      {piecePreview ? (
                        <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl">
                          {piecePreview === 'pdf'
                            ? <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600 text-xs font-bold">PDF</div>
                            : <img src={piecePreview} alt="Pièce" className="w-12 h-12 object-cover rounded-lg" />
                          }
                          <span className="flex-1 text-sm text-gray-700">Fichier sélectionné</span>
                          <button type="button"
                            onClick={() => { setPiecePreview(null); setData('piece_identite', null); }}
                            className="text-red-400 hover:text-red-600">
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-orange-400 hover:bg-orange-50 transition-colors">
                          <Upload size={22} className="text-gray-400 mb-1" />
                          <span className="text-sm text-gray-500">Cliquer pour importer</span>
                          <input type="file" accept="image/*,.pdf" className="hidden" onChange={handlePiece} />
                        </label>
                      )}
                      {errors.piece_identite && <p className="text-red-500 text-xs mt-1">{errors.piece_identite}</p>}
                    </div>

                    <div className="flex justify-between pt-2">
                      <button type="button" onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-100 transition-colors">
                        <ChevronLeft size={16} /> Retour
                      </button>
                      <button type="submit" disabled={processing}
                        className="inline-flex items-center gap-2 bg-[#071B4D] hover:bg-navy-700 text-white font-bold px-6 py-3 rounded-xl transition-colors disabled:opacity-60">
                        {processing ? (
                          <>
                            <InlineSpinner /> Redirection sécurisée…
                          </>
                        ) : (
                          'Payer 15 000 FCFA et valider'
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </Container>
      </section>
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

function inp(err) {
  return `w-full border ${err ? 'border-red-400' : 'border-gray-300'} rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition`;
}

Inscription.layout = page => <AppLayout>{page}</AppLayout>;

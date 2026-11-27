// resources/js/Pages/Admin/Inscriptions/Index.jsx
import { Head, Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Search } from 'lucide-react';

const STATUTS = [
  { value: '', label: 'Tous' },
  { value: 'en_attente', label: 'En attente' },
  { value: 'validee', label: 'Validée' },
  { value: 'refusee', label: 'Refusée' },
  { value: 'en_liste_attente', label: 'Liste attente' },
];

const BADGE = {
  en_attente:       'bg-yellow-100 text-yellow-800',
  validee:          'bg-green-100 text-green-800',
  refusee:          'bg-red-100 text-red-800',
  en_liste_attente: 'bg-blue-100 text-blue-800',
};
const LABEL_STATUT = {
  en_attente: 'En attente', validee: 'Validée',
  refusee: 'Refusée', en_liste_attente: "Liste d'attente",
};

const BADGE_PAIEMENT = {
  en_attente: 'bg-gray-100 text-gray-700',
  paye:       'bg-green-100 text-green-800',
  echoue:     'bg-red-100 text-red-800',
};
const LABEL_PAIEMENT = {
  en_attente: 'Non payé',
  paye:       'Payé (15 000 F)',
  echoue:     'Échoué',
};

export default function InscriptionsIndex({ inscriptions, filters, flash }) {
  const { data, setData, get } = useForm({
    statut: filters?.statut ?? '',
    search: filters?.search ?? '',
  });

  function filter(e) {
    e.preventDefault();
    get('/admin/inscriptions', { preserveScroll: true });
  }

  function changeStatut(id, statut) {
    router.patch(`/admin/inscriptions/${id}/statut`, { statut });
  }

  return (
    <>
      <Head title="Inscriptions — Admin" />

      {flash?.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
          {flash.success}
        </div>
      )}
      {flash?.error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
          {flash.error}
        </div>
      )}

      {/* Filtres */}
      <form onSubmit={filter} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-48">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={data.search}
              onChange={e => setData('search', e.target.value)}
              placeholder="Rechercher un apprenant…"
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {STATUTS.map(s => (
              <button
                key={s.value}
                type="button"
                onClick={() => { setData('statut', s.value); }}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors
                  ${data.statut === s.value
                    ? 'bg-[#071B4D] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
            Filtrer
          </button>
        </div>
      </form>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b">
          <h2 className="font-bold text-gray-900">
            Inscriptions ({inscriptions.total ?? inscriptions.data?.length ?? 0})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-3 text-left">Apprenant</th>
                <th className="px-6 py-3 text-left">Formation</th>
                <th className="px-6 py-3 text-left">Niveau</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Pièce</th>
                <th className="px-6 py-3 text-left">Paiement (15 000 F)</th>
                <th className="px-6 py-3 text-left">Statut</th>
                <th className="px-6 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(inscriptions.data ?? inscriptions).map(ins => (
                <tr key={ins.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900">{ins.nom_complet}</p>
                    <p className="text-xs text-gray-500">{ins.email}</p>
                    <p className="text-xs text-gray-500">{ins.telephone}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{ins.formation ?? '—'}</td>
                  <td className="px-6 py-4 text-gray-600">{ins.niveau ?? '—'}</td>
                  <td className="px-6 py-4 text-gray-500 text-xs">{ins.created_at}</td>
                  <td className="px-6 py-4">
                    {ins.piece_url ? (
                      <a href={ins.piece_url} target="_blank" rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-xs">Voir</a>
                    ) : '—'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${BADGE_PAIEMENT[ins.paiement_statut] ?? 'bg-gray-100 text-gray-700'}`}>
                      {LABEL_PAIEMENT[ins.paiement_statut] ?? ins.paiement_statut}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${BADGE[ins.statut]}`}>
                      {LABEL_STATUT[ins.statut]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={ins.statut}
                      onChange={e => changeStatut(ins.id, e.target.value)}
                      className="text-xs border border-gray-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-orange-400"
                    >
                      {STATUTS.filter(s => s.value).map(s => (
                        <option
                          key={s.value}
                          value={s.value}
                          disabled={s.value === 'validee' && ins.paiement_statut !== 'paye'}
                        >
                          {s.label}{s.value === 'validee' && ins.paiement_statut !== 'paye' ? ' (paiement requis)' : ''}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {inscriptions.links && (
          <div className="px-6 py-4 border-t flex gap-1">
            {inscriptions.links.map((link, i) => (
              <Link
                key={i}
                href={link.url ?? '#'}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors
                  ${link.active ? 'bg-orange-500 text-white' : 'text-gray-600 hover:bg-gray-100'}
                  ${!link.url ? 'opacity-40 pointer-events-none' : ''}`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

InscriptionsIndex.layout = page => <AdminLayout title="Inscriptions">{page}</AdminLayout>;

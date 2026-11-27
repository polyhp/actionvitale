// resources/js/Pages/Admin/Dashboard.jsx
import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { GraduationCap, ClipboardList, CheckCircle, Clock } from 'lucide-react';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={22} className="text-white" />
      </div>
      <div>
        <p className="text-2xl font-black text-gray-900">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

const STATUT_BADGE = {
  en_attente:       'bg-yellow-100 text-yellow-800',
  validee:          'bg-green-100 text-green-800',
  refusee:          'bg-red-100 text-red-800',
  en_liste_attente: 'bg-blue-100 text-blue-800',
};
const STATUT_LABEL = {
  en_attente:       'En attente',
  validee:          'Validée',
  refusee:          'Refusée',
  en_liste_attente: 'Liste d\'attente',
};

export default function Dashboard({ stats, dernieres_inscriptions }) {
  return (
    <>
      <Head title="Dashboard Admin" />
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard icon={GraduationCap} label="Formations actives" value={stats.formations_actif} color="bg-[#071B4D]" />
          <StatCard icon={ClipboardList} label="Total inscriptions" value={stats.inscriptions} color="bg-orange-500" />
          <StatCard icon={Clock} label="En attente" value={stats.en_attente} color="bg-yellow-500" />
          <StatCard icon={CheckCircle} label="Validées" value={stats.validees} color="bg-green-500" />
        </div>

        {/* Dernières inscriptions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b">
            <h2 className="font-bold text-gray-900">Dernières inscriptions</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="px-6 py-3 text-left">Apprenant</th>
                  <th className="px-6 py-3 text-left">Formation</th>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {dernieres_inscriptions.map(ins => (
                  <tr key={ins.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{ins.nom}</td>
                    <td className="px-6 py-4 text-gray-600">{ins.formation ?? '—'}</td>
                    <td className="px-6 py-4 text-gray-500">{ins.created_at}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${STATUT_BADGE[ins.statut]}`}>
                        {STATUT_LABEL[ins.statut]}
                      </span>
                    </td>
                  </tr>
                ))}
                {dernieres_inscriptions.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-400">Aucune inscription pour l'instant</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

Dashboard.layout = page => <AdminLayout title="Dashboard">{page}</AdminLayout>;

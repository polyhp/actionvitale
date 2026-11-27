// resources/js/Pages/Admin/Login.jsx
import { useForm, Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { ActionLoaderOverlay, InlineSpinner } from '../../Components/ui/ActionLoader';

export default function AdminLogin() {
  const { data, setData, post, processing, errors } = useForm({
    email: '', password: '', remember: false,
  });

  function submit(e) {
    e.preventDefault();
    post('/admin/login');
  }

  return (
    <>
      <Head title="Connexion Admin — ACTION VITALE" />
      <ActionLoaderOverlay
        show={processing}
        title="Connexion à l'espace admin…"
        subtitle="Vérification de vos identifiants ACTION VITALE."
      />
      <div className="min-h-screen flex items-center justify-center bg-[#071B4D] px-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-2xl mb-4">
              <span className="text-2xl font-black text-white">AV</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Espace Administration</h1>
            <p className="text-white/60 mt-1 text-sm">ACTION VITALE — Accès réservé</p>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <form onSubmit={submit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={data.email}
                  onChange={e => setData('email', e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  placeholder="admin@actionvitale.com"
                  autoComplete="email"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Mot de passe
                </label>
                <input
                  type="password"
                  value={data.password}
                  onChange={e => setData('password', e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  checked={data.remember}
                  onChange={e => setData('remember', e.target.checked)}
                  className="w-4 h-4 accent-orange-500"
                />
                <label htmlFor="remember" className="text-sm text-gray-600">Se souvenir de moi</label>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-60"
              >
                {processing && <InlineSpinner />}
                {processing ? 'Connexion…' : 'Se connecter'}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-gray-100 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-[#071B4D] transition-colors"
              >
                <ArrowLeft size={15} />
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

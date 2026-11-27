// resources/js/Layouts/AdminLayout.jsx
// Layout de l'interface d'administration ACTION VITALE

import { Link, router, usePage } from '@inertiajs/react';
import {
  LayoutDashboard, GraduationCap, ClipboardList,
  Newspaper, Briefcase, Handshake, Image as ImageIcon, Users,
  LogOut, Menu, X, ChevronRight
} from 'lucide-react';
import { useEffect, useState } from 'react';
import AVLogo from '../Components/ui/AVLogo';
import { TopProgressBar } from '../Components/ui/ActionLoader';

const NAV = [
  { label: 'Dashboard',    href: '/admin/dashboard',    icon: LayoutDashboard },
  { label: 'Formations',   href: '/admin/formations',   icon: GraduationCap },
  { label: 'Inscriptions', href: '/admin/inscriptions', icon: ClipboardList },
  { label: 'Actualités',   href: '/admin/actualites',   icon: Newspaper },
  { label: 'Prestations',  href: '/admin/prestations',  icon: Briefcase },
  { label: 'Partenaires',  href: '/admin/partenaires',  icon: Handshake },
  { label: 'Galerie',      href: '/admin/galerie',      icon: ImageIcon },
  { label: 'Admins',       href: '/admin/admins',       icon: Users },
];

export default function AdminLayout({ children, title }) {
  const { auth } = usePage().props;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [navigating, setNavigating] = useState(false);
  const current = typeof window !== 'undefined' ? window.location.pathname : '';

  useEffect(() => {
    const offStart = router.on('start', () => setNavigating(true));
    const offFinish = router.on('finish', () => setNavigating(false));
    return () => {
      offStart();
      offFinish();
    };
  }, []);

  function logout(e) {
    e.preventDefault();
    router.post('/admin/logout');
  }

  const Sidebar = () => (
    <aside className="flex flex-col h-full bg-[#071B4D] text-white">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <AVLogo className="h-10 w-auto" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">Admin</p>
          <p className="text-sm font-bold">ACTION VITALE</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-6 px-3 space-y-1">
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = current.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                ${active
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
            >
              <Icon size={18} />
              {label}
              {active && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* User + logout */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3 px-2">
          <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-xs font-bold">
            {auth?.user?.name?.[0]?.toUpperCase() ?? 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{auth?.user?.name ?? 'Admin'}</p>
            <p className="text-xs text-white/50 truncate">{auth?.user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white/70 hover:bg-red-500/20 hover:text-red-300 transition-colors"
        >
          <LogOut size={16} /> Déconnexion
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen flex bg-gray-50">
      <TopProgressBar active={navigating} />
      {/* Sidebar desktop */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-64 h-full">
            <Sidebar />
            <button
              className="absolute top-4 right-4 text-white/70 hover:text-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="lg:pl-64 flex flex-col flex-1">
        {/* Topbar mobile */}
        <header className="lg:hidden flex items-center gap-4 px-4 h-14 bg-white border-b shadow-sm">
          <button onClick={() => setSidebarOpen(true)} className="text-gray-500">
            <Menu size={22} />
          </button>
          <span className="font-bold text-navy-700">Admin ACTION VITALE</span>
        </header>

        {/* Page header */}
        {title && (
          <div className="bg-white border-b px-6 py-4 hidden lg:block">
            <h1 className="text-xl font-bold text-gray-900">{title}</h1>
          </div>
        )}

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

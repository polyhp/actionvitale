// resources/js/Components/layout/Navbar.jsx
// Barre de navigation sticky avec logo, menu et sous-menus

import { useState, useRef, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { Search, Menu, X, ChevronDown } from 'lucide-react';
import { NAV_ITEMS } from '../../data/site';
import AVLogo from '../ui/AVLogo';

/* Sous-menu déroulant */
function Dropdown({ items, isOpen }) {
  if (!isOpen || !items?.length) return null;
  return (
    <div className="absolute top-full left-0 mt-1 bg-av-white rounded-card shadow-card-hover min-w-48 z-50 py-2 border border-gray-100">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="block px-4 py-2 text-sm text-av-text hover:bg-av-bg hover:text-orange-500 transition-colors"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

/* Élément de menu desktop */
function NavItem({ item, isActive }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Fermer si clic extérieur
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const hasChildren = item.children?.length > 0;
  const activeClass = isActive
    ? 'bg-orange-500 text-av-white px-3 py-1 rounded-btn'
    : 'text-av-text hover:text-orange-500';

  return (
    <li ref={ref} className="relative">
      {hasChildren ? (
        <button
          onClick={() => setOpen((o) => !o)}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          aria-expanded={open}
          aria-haspopup="true"
          className={`flex items-center gap-1 text-sm font-heading font-semibold transition-colors ${activeClass} py-1`}
        >
          {item.label}
          <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      ) : (
        <Link
          href={item.href}
          className={`text-sm font-heading font-semibold transition-colors ${activeClass} py-1`}
        >
          {item.label}
        </Link>
      )}

      {hasChildren && (
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <Dropdown items={item.children} isOpen={open} />
        </div>
      )}
    </li>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="bg-av-white shadow-card sticky top-0 z-40" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0" aria-label="ACTION VITALE — Accueil">
            <AVLogo className="h-10 w-auto" />
            <div className="hidden sm:block">
              <p className="font-heading font-bold text-navy-700 leading-tight text-sm">ACTION VITALE</p>
              <p className="text-xs text-av-muted leading-tight">Établissement de prestations et structure de projets</p>
            </div>
          </Link>

          {/* Navigation desktop */}
          <nav aria-label="Navigation principale" className="hidden xl:block">
            <ul className="flex items-center gap-1 list-none m-0 p-0">
              {NAV_ITEMS.map((item) => (
                <NavItem key={item.href} item={item} isActive={item.active} />
              ))}
            </ul>
          </nav>

          {/* Actions droite */}
          <div className="flex items-center gap-2">
            {/* Recherche */}
            <button
              onClick={() => setSearchOpen((o) => !o)}
              aria-label="Rechercher"
              className="p-2 rounded-full text-av-muted hover:text-orange-500 hover:bg-av-bg transition-colors"
            >
              <Search size={18} aria-hidden="true" />
            </button>

            {/* Burger mobile */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 rounded-full text-av-muted hover:text-orange-500 hover:bg-av-bg transition-colors"
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Barre de recherche inline */}
        {searchOpen && (
          <div className="pb-3">
            <input
              type="search"
              placeholder="Rechercher sur le site…"
              autoFocus
              className="w-full border border-gray-200 rounded-card px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        )}
      </div>

      {/* Menu mobile */}
      {mobileOpen && (
        <nav
          aria-label="Navigation mobile"
          className="xl:hidden bg-av-white border-t border-gray-100 shadow-card-hover"
        >
          <ul className="list-none m-0 p-0 py-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-6 py-3 text-sm font-heading font-semibold transition-colors ${
                    item.active
                      ? 'text-orange-500 bg-av-bg'
                      : 'text-av-text hover:text-orange-500 hover:bg-av-bg'
                  }`}
                >
                  {item.label}
                </Link>
                {/* Sous-items mobiles */}
                {item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-10 py-2 text-xs text-av-muted hover:text-orange-500 hover:bg-av-bg transition-colors"
                  >
                    {child.label}
                  </Link>
                ))}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

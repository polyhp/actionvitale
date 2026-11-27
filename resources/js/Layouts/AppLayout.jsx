// resources/js/Layouts/AppLayout.jsx
// Layout principal : TopProgressBar + Topbar + Navbar + {children} + CtaBand + Footer

import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import Topbar from '../Components/layout/Topbar';
import Navbar from '../Components/layout/Navbar';
import CtaBand from '../Components/layout/CtaBand';
import Footer from '../Components/layout/Footer';
import { TopProgressBar } from '../Components/ui/ActionLoader';

export default function AppLayout({ children }) {
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    const offStart = router.on('start', () => setNavigating(true));
    const offFinish = router.on('finish', () => setNavigating(false));
    return () => {
      offStart();
      offFinish();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-av-bg">
      <TopProgressBar active={navigating} />

      {/* Barre supérieure informations */}
      <Topbar />

      {/* Navigation principale sticky */}
      <Navbar />

      {/* Contenu principal */}
      <main className="flex-1" id="main-content">
        {children}
      </main>

      {/* Bandeau CTA bas */}
      <CtaBand />

      {/* Pied de page */}
      <Footer />
    </div>
  );
}

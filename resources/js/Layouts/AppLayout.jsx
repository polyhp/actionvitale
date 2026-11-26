// resources/js/Layouts/AppLayout.jsx
// Layout principal : Topbar + Navbar + {children} + CtaBand + Footer

import Topbar from '../Components/layout/Topbar';
import Navbar from '../Components/layout/Navbar';
import CtaBand from '../Components/layout/CtaBand';
import Footer from '../Components/layout/Footer';

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-av-bg">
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

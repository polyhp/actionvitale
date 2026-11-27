// resources/js/Pages/Home.jsx
// Page d'accueil ACTION VITALE — toutes sections

import { Head } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import Container from '../Components/ui/Container';
import HeroBanner from '../Components/home/HeroBanner';
import FilieresSection from '../Components/home/FilieresSection';
import WhyChooseCard from '../Components/home/WhyChooseCard';
import FlagshipProjects from '../Components/home/FlagshipProjects';
import StatsCard from '../Components/home/StatsCard';
import ServicesSection from '../Components/home/ServicesSection';
import NewsSection from '../Components/home/NewsSection';
import PartnersSection from '../Components/home/PartnersSection';
import GalerieSection from '../Components/home/GalerieSection';

export default function Home() {
  return (
    <>
      <Head title="CATA-AFRIQUE 2027 | ACTION VITALE" />

      {/* ── BANNIÈRE PRINCIPALE SOUS LE HEADER ────────────────── */}
      <HeroBanner />

      {/* ── SECTION 1 : Filières de formation ─────────────────── */}
      <FilieresSection />

      {/* ── SECTION 2 : Rangée 3 colonnes ─────────────────────── */}
      <section
        className="py-10"
        style={{ backgroundColor: 'var(--av-bg)' }}
        aria-label="Pourquoi nous choisir, projets phares et chiffres"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <WhyChooseCard />
            <FlagshipProjects />
            <StatsCard />
          </div>
        </Container>
      </section>

      {/* ── SECTION 3 : Prestations + Actualités + Partenaires ── */}
      <section
        className="py-10"
        style={{ backgroundColor: '#fff' }}
        aria-label="Prestations, actualités et partenaires"
      >
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServicesSection />
            <NewsSection />
            <PartnersSection />
          </div>
        </Container>
      </section>

      {/* ── SECTION 4 : Galerie ───────────────────────────────── */}
      <GalerieSection />
    </>
  );
}

Home.layout = (page) => <AppLayout>{page}</AppLayout>;

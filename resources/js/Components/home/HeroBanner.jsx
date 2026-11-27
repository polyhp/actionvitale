// resources/js/Components/home/HeroBanner.jsx
import { useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, GraduationCap, ChevronDown } from 'lucide-react';
import Container from '../ui/Container';

/* Chiffres du bandeau : à adapter à vos données réelles */
const STATS = [
  { value: 11, suffix: '', label: 'Filières métiers' },
  { value: 15, suffix: ' j', label: 'De camp et de formation' },
  { value: 4, suffix: '', label: 'Pays pilotes' },
  { value: 6, suffix: '', label: 'Projets primés' },
];

/* Compteur animé, déclenché quand il devient visible */
function Counter({ to, suffix = '', duration = 1600 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return setN(to);

    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); // easeOutCubic
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);

  return <span ref={ref}>{n}{suffix}</span>;
}

export default function HeroBanner() {
  return (
    <section
      className="av-hero relative w-full overflow-hidden bg-[#071B4D] isolate"
      aria-label="Bannière ACTION VITALE"
    >
      {/* Animations (CSS pur) */}
      <style>{`
        @keyframes av-kenburns { from { transform: scale(1) } to { transform: scale(1.12) translate(-1.5%, -1%) } }
        @keyframes av-fade-up { from { opacity: 0; transform: translateY(28px) } to { opacity: 1; transform: none } }
        @keyframes av-fade-in { from { opacity: 0 } to { opacity: 1 } }
        @keyframes av-float { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(30px,-25px) scale(1.08) } }
        @keyframes av-shine { 0% { transform: translateX(-120%) skewX(-20deg) } 60%,100% { transform: translateX(220%) skewX(-20deg) } }
        @keyframes av-bounce { 0%,100% { transform: translateY(0) } 50% { transform: translateY(6px) } }

        .av-bg      { animation: av-kenburns 22s ease-in-out infinite alternate; }
        .av-up      { opacity: 0; animation: av-fade-up .8s cubic-bezier(.22,1,.36,1) forwards; }
        .av-d1 { animation-delay: .15s } .av-d2 { animation-delay: .3s }
        .av-d3 { animation-delay: .45s } .av-d4 { animation-delay: .6s }
        .av-d5 { animation-delay: .85s }
        .av-orb     { animation: av-float 12s ease-in-out infinite; }
        .av-orb-b   { animation: av-float 16s ease-in-out infinite reverse; }
        .av-shine::after {
          content: ''; position: absolute; inset: 0; width: 40%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
          animation: av-shine 3.6s ease-in-out infinite;
        }
        .av-chevron { animation: av-bounce 1.8s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .av-bg, .av-up, .av-orb, .av-orb-b, .av-shine::after, .av-chevron {
            animation: none !important; opacity: 1 !important; transform: none !important;
          }
        }
      `}</style>

      {/* Image de fond avec zoom lent */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/banniere-action-vitale.avif"
          alt="ACTION VITALE — Centre de formation professionnelle et structure de projets"
          className="av-bg w-full h-full object-cover object-center"
        />
      </div>

      {/* Voiles : lisibilité + profondeur */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#071B4D] via-[#071B4D]/75 to-[#071B4D]/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#071B4D]/90 via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* Trame discrète */}
      <div
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_right,black,transparent_70%)]"
        aria-hidden="true"
      />

      {/* Halos lumineux flottants */}
      <div className="av-orb pointer-events-none absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-orange-500/25 blur-3xl" aria-hidden="true" />
      <div className="av-orb-b pointer-events-none absolute bottom-10 right-[12%] h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" aria-hidden="true" />

      {/* Contenu */}
      <div className="relative z-10 flex min-h-[460px] sm:min-h-[520px] lg:min-h-[600px] flex-col justify-center">
        <Container>
          <div className="max-w-2xl text-white py-14 lg:py-20">
            <span className="av-up av-d1 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-orange-300 backdrop-blur-sm">
              <GraduationCap size={14} aria-hidden="true" />
              Bénin · Formation &amp; Projets
            </span>

            <h1 className="av-up av-d2 mt-5 font-heading font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              ACTION{' '}
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                VITALE
              </span>
            </h1>

            <div className="av-up av-d2 mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 to-amber-300" aria-hidden="true" />

            <p className="av-up av-d3 mt-5 max-w-xl text-base lg:text-lg leading-relaxed text-white/85">
              Centre de formation professionnelle et structure de projets. Construisez votre avenir
              avec des formations pratiques et certifiantes.
            </p>

            <div className="av-up av-d4 mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/inscription"
                className="av-shine group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B4D]"
              >
                S'inscrire en ligne
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>

              <Link
                href="/formations"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Découvrir nos formations
              </Link>
            </div>
          </div>
        </Container>

        {/* Bandeau de chiffres */}
        <div className="av-up av-d5 relative border-t border-white/10 bg-[#071B4D]/60 backdrop-blur-md">
          <Container>
            <dl className="grid grid-cols-2 gap-y-4 py-5 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="px-2 text-center sm:border-l sm:border-white/10 first:border-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                    <Counter to={s.value} suffix={s.suffix} />
                  </dd>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wider text-white/60 sm:text-xs" aria-hidden="true">
                    {s.label}
                  </p>
                </div>
              ))}
            </dl>
          </Container>
        </div>

        {/* Indicateur de défilement */}
        <ChevronDown
          size={22}
          className="av-chevron absolute bottom-24 left-1/2 hidden -translate-x-1/2 text-white/50 lg:block"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
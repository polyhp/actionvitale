// resources/js/Components/home/GalerieSection.jsx
// Section « Notre Galerie » — photos dynamiques avec sous-titres et aperçu lightbox

import { useState } from 'react';
import { usePage } from '@inertiajs/react';
import { Image as ImageIcon, X } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';

export default function GalerieSection() {
  const { galerie = [] } = usePage().props;
  const [selected, setSelected] = useState(null);

  if (galerie.length === 0) return null;

  return (
    <section className="py-12 bg-av-bg" aria-labelledby="galerie-title">
      <Container>
        <SectionTitle id="galerie-title" className="mb-7">
          Notre galerie en images
        </SectionTitle>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {galerie.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-all text-left cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-navy-700/10">
                <img
                  src={item.image_url}
                  alt={item.sous_titre ?? 'Photo ACTION VITALE'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              {item.sous_titre && (
                <div className="p-3 bg-white">
                  <p className="text-xs font-semibold text-navy-700 line-clamp-2">
                    {item.sous_titre}
                  </p>
                </div>
              )}
              {!item.sous_titre && (
                <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ImageIcon size={13} />
                </div>
              )}
            </button>
          ))}
        </div>
      </Container>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
              aria-label="Fermer"
            >
              <X size={18} />
            </button>
            <img
              src={selected.image_url}
              alt={selected.sous_titre ?? 'Photo ACTION VITALE'}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            {selected.sous_titre && (
              <div className="p-4 text-center">
                <p className="font-heading font-semibold text-navy-700 text-sm">
                  {selected.sous_titre}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

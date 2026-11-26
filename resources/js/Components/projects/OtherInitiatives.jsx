// resources/js/Components/projects/OtherInitiatives.jsx
// Bloc « Autres initiatives » — carte marine + bouton

import { Link } from '@inertiajs/react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import Button from '../ui/Button';

export default function OtherInitiatives() {
  return (
    <div className="bg-navy-700 rounded-card-lg p-6 flex flex-col gap-4" aria-labelledby="initiatives-title">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center flex-shrink-0">
          <Lightbulb size={20} className="text-navy-900" aria-hidden="true" />
        </div>
        <h3 id="initiatives-title" className="font-heading font-bold text-av-white text-base">
          Autres initiatives
        </h3>
      </div>

      <p className="text-sm text-av-white/80 leading-relaxed">
        Des projets sociaux, éducatifs, entrepreneuriaux et communautaires au service de la jeunesse
        et du développement local.
      </p>

      <Button as={Link} href="/projets/autres" variant="yellow" size="sm" className="self-start">
        Découvrir <ArrowRight size={13} aria-hidden="true" />
      </Button>
    </div>
  );
}

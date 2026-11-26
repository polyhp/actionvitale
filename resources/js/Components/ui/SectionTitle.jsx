// resources/js/Components/ui/SectionTitle.jsx
// Titre de section avec filets orange de chaque côté

/**
 * @param {string} children — texte du titre
 * @param {string} className — classes additionnelles
 * @param {'center'|'left'} align
 */
export default function SectionTitle({ children, className = '', align = 'center' }) {
  return (
    <div className={`section-divider ${align === 'center' ? 'justify-center' : ''} ${className}`}>
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-navy-700 px-3 text-center">
        {children}
      </h2>
    </div>
  );
}

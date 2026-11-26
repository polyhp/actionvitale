// resources/js/Components/ui/Card.jsx
// Carte générique avec variantes de style

/**
 * @param {'white'|'navy'|'navy-gold'} variant
 */
export default function Card({ children, variant = 'white', className = '', ...props }) {
  const variants = {
    white: 'bg-av-white shadow-card rounded-card',
    navy: 'bg-navy-700 text-av-white shadow-card rounded-card',
    'navy-gold': 'bg-navy-700 text-av-white shadow-card rounded-card border-2 border-gold-500',
  };

  return (
    <div className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
}

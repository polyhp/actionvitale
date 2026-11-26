// resources/js/Components/ui/Button.jsx
// Composant bouton réutilisable — variants : orange, yellow, outline-white, navy

/**
 * @param {'orange'|'yellow'|'outline-white'|'navy'} variant
 * @param {'sm'|'md'|'lg'} size
 */
export default function Button({
  children,
  variant = 'orange',
  size = 'md',
  as: Tag = 'button',
  className = '',
  ...props
}) {
  /* Styles de base communs */
  const base =
    'inline-flex items-center gap-2 font-heading font-semibold rounded-btn transition-all duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap';

  /* Tailles */
  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3 text-base',
  };

  /* Variantes de couleur */
  const variants = {
    orange:
      'bg-orange-500 text-av-white hover:bg-orange-400 focus-visible:ring-orange-500 shadow-card',
    yellow:
      'bg-yellow-500 text-navy-900 hover:bg-yellow-400 focus-visible:ring-yellow-500 shadow-card',
    'outline-white':
      'bg-transparent border-2 border-av-white text-av-white hover:bg-av-white hover:text-navy-700 focus-visible:ring-av-white',
    navy:
      'bg-navy-700 text-av-white hover:bg-navy-900 focus-visible:ring-navy-700 shadow-card',
  };

  return (
    <Tag
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
